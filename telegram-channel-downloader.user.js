// ==UserScript==
// @name         Telegram Channel Downloader
// @namespace    local.telegram.channel-downloader
// @version      1.0.0
// @description  Download selected attachment types from an open Telegram Web K channel.
// @match        https://web.telegram.org/k/*
// @match        https://webk.telegram.org/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const hostId = 'telegram-channel-downloader';
  if (document.getElementById(hostId)) return;

  const categories = {
    images: 'Images', videos: 'Videos', audio: 'Music and audio',
    voice: 'Voice messages', animations: 'GIFs and stickers', files: 'Other files',
  };
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function attachmentOf(message) {
    const media = message.media;
    if (message._ !== 'message' || !media || message.pFlags?.noforwards ||
        message.restriction_reason?.length || media.ttl_seconds) return null;
    if (media._ === 'messageMediaPhoto' && media.photo?._ === 'photo' && media.photo.sizes?.length) {
      return { media: media.photo, category: 'images' };
    }
    const doc = media.document;
    if (media._ !== 'messageMediaDocument' || doc?._ !== 'document') return null;
    const attributes = doc.attributes || [];
    const has = (name) => attributes.some((attribute) => attribute._ === name);
    const mime = doc.mime_type || '';
    const name = doc.file_name || attributes.find((attribute) => attribute._ === 'documentAttributeFilename')?.file_name || '';
    let category = 'files';
    if (['gif', 'sticker'].includes(doc.type) || mime === 'image/gif' ||
        has('documentAttributeAnimated') || has('documentAttributeSticker') || has('documentAttributeCustomEmoji')) {
      category = 'animations';
    } else if (['video', 'round'].includes(doc.type) || mime.startsWith('video/') ||
        has('documentAttributeVideo') || /\.(mp4|webm|mov|mkv|m4v|avi)$/i.test(name)) {
      category = 'videos';
    } else if (doc.type === 'voice' || attributes.some((attribute) =>
      attribute._ === 'documentAttributeAudio' && attribute.pFlags?.voice)) {
      category = 'voice';
    } else if (doc.type === 'audio' || mime.startsWith('audio/') || has('documentAttributeAudio') ||
        /\.(mp3|flac|m4a|ogg|opus|wav|aac|wma|aiff)$/i.test(name)) {
      category = 'audio';
    } else if (mime.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif|avif|tiff?|bmp|svg)$/i.test(name)) {
      category = 'images';
    }
    return { media: doc, category };
  }

  function errorText(error) {
    return String(error?.type || error?.message || error || 'Unknown error');
  }

  function assertActive(run) {
    if (run.stop) throw new Error('Stopped.');
    if (window.appImManager?.chat?.peerId !== run.peerId || window.rootScope?.myId !== run.accountId) {
      throw new Error('Stopped because the open channel or signed-in account changed.');
    }
  }

  async function assertCanSave(run) {
    assertActive(run);
    const protectedChannel = await run.peers.noForwards(run.peerId);
    assertActive(run);
    if (protectedChannel !== false) throw new Error('This channel restricts saving.');
  }

  async function downloadChannel(run, report) {
    const isBroadcast = await run.peers.isBroadcast(run.peerId);
    assertActive(run);
    if (!isBroadcast) throw new Error('Open a Telegram broadcast channel first.');
    if (typeof run.peers.isPeerRestricted === 'function') {
      const restricted = await run.peers.isPeerRestricted(run.peerId);
      assertActive(run);
      if (restricted) throw new Error('This channel is restricted in Telegram Web.');
    }

    let offsetId = 0;
    for (;;) {
      await assertCanSave(run);
      report('Reading channel history.');
      const page = await run.messages.requestHistory({ peerId: run.peerId, limit: 100, offsetId });
      assertActive(run);
      if (!Array.isArray(page?.messages)) throw new Error('Telegram returned an unreadable history page.');
      if (!page.messages.length) break;

      let oldestId = Infinity;
      const pageIds = new Set();
      for (const message of page.messages) {
        const id = Number(message?.id);
        if (!Number.isSafeInteger(id) || id <= 0 || (offsetId && id >= offsetId) || pageIds.has(id)) continue;
        pageIds.add(id);
        oldestId = Math.min(oldestId, id);
        run.scanned++;

        const attachment = attachmentOf(message);
        if (!attachment || !run.selected.has(attachment.category)) continue;

        await assertCanSave(run);
        report(`Downloading ${categories[attachment.category].toLowerCase()} from message ${id}.`);
        try {
          await run.downloader.downloadToDisc({ media: attachment.media });
          run.submitted++;
        } catch (error) {
          run.failed++;
          run.lastFailure = `Message ${id}: ${errorText(error)}`;
          if (/FLOOD_WAIT|FLOOD_PREMIUM_WAIT|PEER_FLOOD/.test(run.lastFailure)) {
            throw new Error('Telegram asked the script to slow down. Try again after the wait reported below.');
          }
        }
        assertActive(run);
        await wait(400);
      }

      if (!Number.isFinite(oldestId)) throw new Error('Telegram returned the same history page again.');
      offsetId = oldestId;
      await wait(300);
    }
  }

  const host = document.createElement('div');
  host.id = hostId;
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = `
    <style>
      :host { all: initial; position: fixed; bottom: 18px; right: 18px; z-index: 2147483647;
        font: 14px/1.45 system-ui, sans-serif; color: #f1f5f9; }
      button { font: inherit; cursor: pointer; color: inherit; background: #253349;
        border: 1px solid #475569; padding: 7px 12px; border-radius: 8px; }
      button:hover:enabled { background: #334766; }
      button:disabled { opacity: .55; cursor: default; }
      button:focus-visible, input:focus-visible { outline: 2px solid #93c5fd; outline-offset: 2px; }
      #toggle, #start { color: #071a2b; background: #7dd3fc; border-color: #7dd3fc; font-weight: 650; }
      #toggle:hover, #start:hover:enabled { background: #bae6fd; }
      #panel { position: absolute; bottom: calc(100% + 8px); right: 0; box-sizing: border-box;
        width: min(340px, calc(100vw - 36px)); max-height: calc(100dvh - 90px); overflow: auto;
        padding: 16px; background: #101c2d; border: 1px solid #475569; border-radius: 12px;
        box-shadow: 0 12px 32px #0006; }
      h2 { margin: 0 0 10px; font-size: 17px; }
      fieldset { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 8px;
        border: 0; margin: 0 0 14px; padding: 0; }
      legend { margin-bottom: 5px; padding: 0; }
      label { display: flex; gap: 5px; align-items: flex-start; }
      input { accent-color: #7dd3fc; }
      .actions { display: flex; gap: 8px; }
      p { margin: 10px 0 0; overflow-wrap: anywhere; }
      #counts { color: #b8cae2; }
      #failure { color: #fda4af; }
    </style>
    <section id="panel" aria-labelledby="heading" hidden>
      <h2 id="heading">Channel downloader</h2>
      <fieldset id="types">
        <legend>Attachment types</legend>
        ${Object.entries(categories).map(([key, label]) =>
          `<label><input type="checkbox" value="${key}" checked> ${label}</label>`).join('')}
      </fieldset>
      <div class="actions">
        <button id="start" type="button">Download history</button>
        <button id="stop" type="button" disabled>Stop</button>
      </div>
      <p id="status" role="status">Open a channel and choose what to download.</p>
      <p id="counts" hidden></p>
      <p id="failure" hidden></p>
    </section>
    <button id="toggle" type="button" aria-controls="panel" aria-expanded="false">Channel downloads</button>
  `;

  const panel = shadow.getElementById('panel');
  const toggle = shadow.getElementById('toggle');
  const types = shadow.getElementById('types');
  const start = shadow.getElementById('start');
  const stop = shadow.getElementById('stop');
  const status = shadow.getElementById('status');
  const counts = shadow.getElementById('counts');
  const failure = shadow.getElementById('failure');
  let activeRun = null;

  function report(run, message) {
    status.textContent = message;
    counts.hidden = false;
    counts.textContent = `${run.scanned} posts checked � ${run.submitted} sent to browser � ${run.failed} failed`;
    failure.hidden = !run.lastFailure;
    failure.textContent = run.lastFailure;
  }

  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
  });

  stop.addEventListener('click', () => {
    if (!activeRun) return;
    activeRun.stop = true;
    stop.disabled = true;
    report(activeRun, 'Stopping after the current Telegram request.');
  });

  start.addEventListener('click', async () => {
    if (activeRun) return;
    counts.hidden = true;
    failure.hidden = true;
    const selected = new Set(Array.from(types.querySelectorAll('input:checked'), (input) => input.value));
    if (!selected.size) {
      status.textContent = 'Choose at least one attachment type.';
      return;
    }

    const peerId = window.appImManager?.chat?.peerId;
    const accountId = window.rootScope?.myId;
    if (!peerId || !accountId) {
      status.textContent = 'Sign in to Telegram Web K and open a channel first.';
      return;
    }
    const managers = window.rootScope.managers;
    const messages = managers?.appMessagesManager;
    const peers = managers?.appPeersManager;
    const downloader = window.appDownloadManager;
    if (typeof messages?.requestHistory !== 'function' || typeof peers?.isBroadcast !== 'function' ||
        typeof peers?.noForwards !== 'function' || typeof downloader?.downloadToDisc !== 'function') {
      status.textContent = 'Telegram Web K's download interface is unavailable. Reload the tab and try again.';
      return;
    }

    const run = { peerId, accountId, messages, peers, downloader, selected,
      scanned: 0, submitted: 0, failed: 0, lastFailure: '', stop: false };
    activeRun = run;
    start.disabled = types.disabled = true;
    stop.disabled = false;
    report(run, 'Checking the open channel.');
    try {
      await downloadChannel(run, (message) => report(run, message));
      const result = run.submitted || run.failed ? 'Finished checking the channel history.' :
        'No downloadable attachments matched your selection.';
      report(run, result);
    } catch (error) {
      report(run, errorText(error));
    } finally {
      activeRun = null;
      stop.disabled = true;
      start.disabled = types.disabled = false;
    }
  });

  document.body.append(host);
})();
