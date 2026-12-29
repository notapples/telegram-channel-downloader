<p align="center">
  <img src="assets/project-logo.png" width="128" alt="Telegram Channel Downloader logo">
</p>

# Telegram Channel Downloader

[![Install Telegram Channel Downloader](https://img.shields.io/badge/Install-Userscript-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/notapples/telegram-channel-downloader/main/telegram-channel-downloader.user.js)

Needs a userscript manager — **recommended: [Violentmonkey](https://violentmonkey.github.io/) (open source)**; also works with [Tampermonkey](https://www.tampermonkey.net/) — then click the button and choose **Install**.

Use this userscript in a desktop browser to bulk download attachments from a Telegram Web K channel into one ZIP. If you only want photos or videos, choose which file types to include and let the script scan the channel history for you.

**[Get the userscript](./telegram-channel-downloader.user.js)** · **[Open Telegram Web K](https://web.telegram.org/k/)**

## Install

1. Install a userscript manager in your desktop browser. **Recommended: [Violentmonkey](https://violentmonkey.github.io/) (open source).** Also works with [Tampermonkey](https://www.tampermonkey.net/).
2. Open the [userscript file](./telegram-channel-downloader.user.js) and click **Raw**. If Violentmonkey (or Tampermonkey) shows an install prompt, click **Install**. If the browser displays the code, copy it into **your userscript manager's dashboard → Create a new script**, then save it.
3. Sign in to [Telegram Web K](https://web.telegram.org/k/), open a channel, and refresh the tab.

## Download

1. Click **Channel downloads** in the bottom-right corner.
2. Select your file types. The options are **Images**, **Videos**, **Music and audio**, **Voice messages**, **GIFs and stickers**, and **Other files**.
3. Click **Download**. If your browser opens a save dialog, choose where to save the ZIP. Keep the channel open while the script scans available posts, newest first. Open another channel and repeat to save it to its own ZIP.

Each ZIP is named after its channel, such as `My Channel.zip`. On browsers without a save dialog, the ZIP goes to your browser's downloads. **Stop** saves a partial ZIP with the files already collected.

### Filenames and dates

- Attachments keep the original filenames Telegram supplies, with filesystem-incompatible characters replaced. If two attachments have the same name, the later copy in the archive goes under `Duplicates/post-<id>/` with its filename intact.
- Photos sent as regular Telegram photos often have no filename. The script names those `photo-<post-id>.jpg`. Photos sent as files keep their supplied filenames.
- Each ZIP entry stores the original channel post time as its modified date. The script leaves any capture date embedded inside the media untouched.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The button is missing | Open the `/k/` version of Telegram Web, enable the script in Violentmonkey (or Tampermonkey), and refresh. If Chrome or Edge prompts for userscript access, enable **Allow User Scripts** in Tampermonkey's extension details. |
| The ZIP still has a numeric channel ID or files have post ID prefixes | Replace the older script in Violentmonkey (or Tampermonkey) with the current version, save, and refresh Telegram Web K. |
| The script finishes with no matches | Check the selected types and whether the channel allows saving. The script covers direct broadcast-channel attachments. Link previews, paid media, and expiring attachments are outside its scope. |
| Telegram's download interface is unavailable | Refresh Telegram Web K. Telegram updates can change the internal interface the script uses. |

The script uses your existing Telegram Web session to fetch attachments and creates the ZIP in your browser. It skips protected content and sends no data to third-party services.

## Frequently asked questions

### How do I save only the photos from a Telegram channel?

In Telegram Web K, open the channel and click **Channel downloads**. Leave only **Images** selected and click **Download**. Photos posted as documents may appear under a different file type.

### Do I need a Telegram bot or an API key?

No. Sign in to Web K in the same browser. The script runs inside that tab and depends on Web K’s internal interface. It does not run in Telegram Desktop or the mobile apps.

### Can I export several channels or a complete chat backup?

Each run saves attachments from one channel. Run it again for another channel. It skips protected content and does not export a conversation transcript. **Stop** keeps a partial ZIP.

## License

No license is specified for this userscript. Please ask the maintainer before redistributing it.
