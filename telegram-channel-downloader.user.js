// ==UserScript==
// @name         Telegram Channel Downloader
// @namespace    local.telegram.channel-downloader
// @version      1.2.1
// @icon         data:image/png;base64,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
// @description  Download selected attachments from a Telegram Web K channel into one ZIP.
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
  const encoder = new TextEncoder();
  const uint16Max = 0xffff;
  const uint32Max = 0xffffffff;
  const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
    for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
    return value;
  });

  async function crc32(blob) {
    let crc = uint32Max;
    const reader = blob.stream().getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return (crc ^ uint32Max) >>> 0;
        for (const byte of value) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 0xff];
      }
    } finally {
      reader.releaseLock();
    }
  }

  function zip64Extra(values) {
    if (!values.length) return new Uint8Array(0);
    const extra = new Uint8Array(4 + values.length * 8);
    const view = new DataView(extra.buffer);
    view.setUint16(0, 1, true); // ZIP64 extra field ID.
    view.setUint16(2, values.length * 8, true);
    values.forEach((value, index) => view.setBigUint64(4 + index * 8, BigInt(value), true));
    return extra;
  }

  function zipTimestampExtra(timestamp) {
    if (timestamp === undefined || timestamp > 0x7fffffff) return new Uint8Array(0);
    const extra = new Uint8Array(9);
    const view = new DataView(extra.buffer);
    view.setUint16(0, 0x5455, true); // Info-ZIP extended timestamp, in UTC seconds.
    view.setUint16(2, 5, true);
    view.setUint8(4, 1); // Modification time only.
    view.setUint32(5, timestamp, true);
    return extra;
  }

  function zipEntryHeader(entry, central) {
    const { name, size, offset, crc, date, time, timestamp } = entry;
    const largeSize = size >= uint32Max;
    const largeOffset = central && offset >= uint32Max;
    const extraValues = largeSize ? [size, size] : [];
    if (largeOffset) extraValues.push(offset);
    const zip64 = zip64Extra(extraValues);
    const modified = zipTimestampExtra(timestamp);
    const extraLength = zip64.length + modified.length;
    const fixedLength = central ? 46 : 30;
    const header = new Uint8Array(fixedLength + name.length + extraLength);
    const view = new DataView(header.buffer);
    const version = zip64.length ? 45 : 20;
    const fields = central ? 6 : 4;
    view.setUint32(0, central ? 0x02014b50 : 0x04034b50, true);
    if (central) view.setUint16(4, version, true);
    view.setUint16(fields, version, true);
    view.setUint16(fields + 2, 0x0800, true); // UTF-8 names, stored entries (method 0).
    view.setUint16(fields + 6, time, true);
    view.setUint16(fields + 8, date, true);
    view.setUint32(fields + 10, crc, true);
    view.setUint32(fields + 14, Math.min(size, uint32Max), true);
    view.setUint32(fields + 18, Math.min(size, uint32Max), true);
    view.setUint16(fields + 22, name.length, true);
    view.setUint16(fields + 24, extraLength, true);
    if (central) view.setUint32(42, Math.min(offset, uint32Max), true);
    header.set(name, fixedLength);
    header.set(zip64, fixedLength + name.length);
    header.set(modified, fixedLength + name.length + zip64.length);
    return header;
  }

  function zipEndRecords(count, start, size) {
    const hasZip64 = count >= uint16Max || start >= uint32Max || size >= uint32Max;
    const end = new Uint8Array(hasZip64 ? 98 : 22);
    const view = new DataView(end.buffer);
    if (hasZip64) {
      view.setUint32(0, 0x06064b50, true);
      view.setBigUint64(4, 44n, true);
      view.setUint16(12, 45, true);
      view.setUint16(14, 45, true);
      view.setBigUint64(24, BigInt(count), true);
      view.setBigUint64(32, BigInt(count), true);
      view.setBigUint64(40, BigInt(size), true);
      view.setBigUint64(48, BigInt(start), true);
      view.setUint32(56, 0x07064b50, true);
      view.setBigUint64(64, BigInt(start + size), true);
      view.setUint32(72, 1, true);
    }
    const offset = end.length - 22;
    view.setUint32(offset, 0x06054b50, true);
    view.setUint16(offset + 8, Math.min(count, uint16Max), true);
    view.setUint16(offset + 10, Math.min(count, uint16Max), true);
    view.setUint32(offset + 12, Math.min(size, uint32Max), true);
    view.setUint32(offset + 16, Math.min(start, uint32Max), true);
    return end;
  }

  class ChannelZip {
    constructor(handle) {
      this.handle = handle;
      this.stream = null;
      this.parts = [];
      this.entries = [];
      this.offset = 0;
    }

    async write(part) {
      if (this.handle) {
        this.stream ||= await this.handle.createWritable();
        await this.stream.write(part);
      } else {
        this.parts.push(part);
      }
      this.offset += part.byteLength ?? part.size;
    }

    async add(name, blob, timestamp) {
      const date = timestamp === undefined ? new Date(1980, 0, 1) : new Date(timestamp * 1000);
      const year = Math.min(2107, Math.max(1980, date.getFullYear()));
      const entry = {
        name: encoder.encode(name), size: blob.size, offset: this.offset, crc: await crc32(blob), timestamp,
        date: ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
        time: (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1),
      };
      await this.write(zipEntryHeader(entry, false));
      await this.write(blob);
      this.entries.push(entry);
    }

    async save(name) {
      const start = this.offset;
      for (const entry of this.entries) await this.write(zipEntryHeader(entry, true));
      await this.write(zipEndRecords(this.entries.length, start, this.offset - start));
      if (this.stream) {
        await this.stream.close();
      } else {
        const url = URL.createObjectURL(new Blob(this.parts, { type: 'application/zip' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        link.hidden = true;
        document.body.append(link);
        try {
          link.click();
        } finally {
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 60_000);
        }
      }
      this.parts.length = 0;
    }

    async abort() {
      this.parts.length = 0;
      if (this.stream) await this.stream.abort().catch(() => {});
    }
  }

  const extensions = {
    'image/jpeg': 'jpg', 'image/svg+xml': 'svg', 'video/quicktime': 'mov',
    'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'application/x-tgsticker': 'tgs',
    'application/octet-stream': 'bin',
  };

  function safeFileComponent(value) {
    const name = value.replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g, '_').replace(/[. ]+$/, '');
    return /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³]) *(?:\.|$)/i.test(name) ? `_${name}` : name;
  }

  function fitFileComponent(name, maxBytes, suffix = '') {
    if (encoder.encode(name).length <= maxBytes) return name;
    const stem = suffix ? name.slice(0, -suffix.length) : name;
    let shortened = '';
    let remaining = maxBytes - encoder.encode(suffix).length;
    for (const character of stem) {
      remaining -= encoder.encode(character).length;
      if (remaining < 0) break;
      shortened += character;
    }
    return shortened.replace(/[. ]+$/, '') + suffix;
  }

  function entryName(media, id, blob, usedNames) {
    const original = media.attributes?.find((item) => item._ === 'documentAttributeFilename')?.file_name || media.file_name;
    let name = typeof original === 'string' ? safeFileComponent(original) : '';
    if (name) {
      const suffix = name.match(/\.[a-z0-9]{1,15}$/i)?.[0];
      name = fitFileComponent(name, 240, suffix);
    } else {
      const photo = media._ === 'photo';
      const mime = photo ? 'image/jpeg' : (media.mime_type || blob.type);
      const mimeExtension = mime.match(/^(?:image|audio|video|application)\/([a-z0-9]{1,12})$/i)?.[1];
      name = `${photo ? 'photo' : 'attachment'}-${id}.${extensions[mime] || mimeExtension || 'bin'}`;
    }
    const key = name.normalize('NFC').toLowerCase();
    if (usedNames.has(key)) return `Duplicates/post-${id}/${name}`;
    usedNames.add(key);
    return name;
  }

  function attachmentTimestamp(message, media) {
    return [message.date, media.date].find((value) =>
      Number.isSafeInteger(value) && value > 0 && value <= 4354819199);
  }

  function downloadablePhotoSize(photo) {
    return photo.sizes.reduce((largest, size) => {
      if (!['photoSize', 'photoSizeProgressive'].includes(size._)) return largest;
      return !largest || size.w * size.h >= largest.w * largest.h ? size : largest;
    }, undefined);
  }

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
      report('Reading channel history…');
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
        report(`Downloading ${categories[attachment.category].toLowerCase()} from message ${id}…`);
        const { media } = attachment;
        let blob;
        try {
          const thumb = media._ === 'photo' ? downloadablePhotoSize(media) : undefined;
          if (media._ === 'photo' && !thumb) throw new Error('No downloadable photo size.');
          blob = await run.downloader.downloadMedia({ media, thumb }, 'blob');
          if (!(blob instanceof Blob)) throw new Error('Telegram did not return a file.');
        } catch (error) {
          run.failed++;
          run.lastFailure = `Message ${id}: ${errorText(error)}`;
          if (/FLOOD_WAIT|FLOOD_PREMIUM_WAIT|PEER_FLOOD/.test(run.lastFailure)) {
            throw new Error('Telegram asked the script to slow down. Try again after the wait reported below.');
          }
        }
        assertActive(run);
        if (blob) {
          try {
            const name = entryName(media, id, blob, run.usedNames);
            await run.archive.add(name, blob, attachmentTimestamp(message, media));
            run.added++;
          } catch (error) {
            run.archiveBroken = true;
            throw error;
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
        <button id="start" type="button">Download</button>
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
  let resolvedChannel = null;

  function report(run, message) {
    status.textContent = message;
    counts.hidden = false;
    counts.textContent = `${run.scanned} posts checked · ${run.added} added to ZIP · ${run.failed} failed`;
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
    report(activeRun, 'Stopping and saving the files collected so far…');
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

    const chat = window.appImManager?.chat;
    const peerId = chat?.peerId;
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
        typeof peers?.noForwards !== 'function' || typeof downloader?.downloadMedia !== 'function') {
      status.textContent = 'Telegram Web K’s download interface is unavailable. Reload the tab and try again.';
      return;
    }

    const run = { peerId, accountId, messages, peers, downloader, selected, usedNames: new Set(['duplicates']),
      scanned: 0, added: 0, failed: 0, lastFailure: '', stop: false, archiveBroken: false };
    activeRun = run;
    start.disabled = types.disabled = true;
    try {
      const chatPeer = typeof chat.peer === 'function' ? chat.peer() : chat.peer;
      const mirroredPeer = window.apiManagerProxy?.getPeer?.(peerId) || window.mtprotoMessagePort?.getPeer?.(peerId);
      const cachedTitle = resolvedChannel?.peerId === peerId && resolvedChannel.accountId === accountId && resolvedChannel.title;
      let title = mirroredPeer?.title || chatPeer?.title || cachedTitle;
      const hasSaveDialog = typeof window.showSaveFilePicker === 'function';
      if (!title) {
        report(run, 'Reading the channel name…');
        title = (await peers.getPeer?.(peerId))?.title;
        assertActive(run);
        if (!title) throw new Error('Open a Telegram broadcast channel with a visible title first.');
        resolvedChannel = { peerId, accountId, title };
        if (hasSaveDialog) {
          // The picker requires a fresh click after the asynchronous lookup.
          report(run, 'Channel name ready. Click Download to choose where to save the ZIP.');
          return;
        }
      }
      const archiveTitle = safeFileComponent(title.trim()) || `Telegram channel ${String(peerId).replace(/^-/, '')}`;
      const zipName = `${fitFileComponent(archiveTitle, 235)}.zip`;
      let handle;
      if (hasSaveDialog) {
        report(run, 'Choose where to save the ZIP.');
        try {
          handle = await window.showSaveFilePicker({
            suggestedName: zipName, types: [{ description: 'ZIP archive', accept: { 'application/zip': ['.zip'] } }],
          });
        } catch (error) {
          if (error?.name === 'AbortError') {
            report(run, 'ZIP download canceled.');
            return;
          }
          throw error;
        }
      }
      run.archive = new ChannelZip(handle);
      stop.disabled = false;
      report(run, 'Checking the open channel…');
      let interruption = '';
      try {
        await downloadChannel(run, (message) => report(run, message));
      } catch (error) {
        if (run.archiveBroken) throw error;
        interruption = errorText(error);
      }
      stop.disabled = true;
      if (!run.added) {
        report(run, interruption || (run.failed ? 'No files could be added to the ZIP.' :
          'No downloadable attachments matched your selection.'));
        return;
      }
      report(run, 'Finishing the ZIP…');
      await run.archive.save(zipName);
      const delivery = handle ? 'saved.' : 'sent to your browser’s downloads.';
      report(run, interruption ? `${interruption} Partial ZIP ${delivery}` : `ZIP ${delivery}`);
    } catch (error) {
      await run.archive?.abort();
      report(run, `Could not save the ZIP. ${errorText(error)}`);
    } finally {
      activeRun = null;
      stop.disabled = true;
      start.disabled = types.disabled = false;
    }
  });

  document.body.append(host);
})();
