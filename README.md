<img align="right" src="assets/project-logo.png" width="88" alt="Telegram Channel Downloader logo">

# Telegram Channel Downloader

Bulk download photos, videos and other files from a Telegram channel into one ZIP. This userscript runs in **Telegram Web K** in your desktop browser. Choose the attachment types you want and save the archive locally, using your existing Telegram session.

**[Install Telegram Channel Downloader](https://raw.githubusercontent.com/notapples/telegram-channel-downloader/main/telegram-channel-downloader.user.js)** · [Open Telegram Web K](https://web.telegram.org/k/) · [Troubleshooting](#troubleshooting)

## Install

1. Add [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/) to your desktop browser.
2. [Open the userscript](https://raw.githubusercontent.com/notapples/telegram-channel-downloader/main/telegram-channel-downloader.user.js) and choose **Install**. If you see code, copy it into a new script in your manager and save.
3. Sign in to [Telegram Web K](https://web.telegram.org/k/), open a broadcast channel and refresh the tab.

You don’t need a Telegram bot or API key. The script runs in the Web K tab and builds the ZIP in your browser. It doesn’t run in Telegram Desktop or the mobile apps.

## Download

1. Click **Channel downloads** in the bottom-right corner.
2. Choose **Images**, **Videos**, **Music and audio**, **Voice messages**, **GIFs and stickers** or **Other files**. You can combine categories.
3. Click **Download**. Choose a destination if prompted, then keep the channel open while the script scans posts from newest to oldest.

**For photos only**, leave **Images** selected and clear the other boxes. If a photo was uploaded as a document, check the other file types too.

The browser saves a ZIP named after the channel, such as `My Channel.zip`. If you click **Stop**, the script saves a partial ZIP with the files it has collected so far. Repeat the steps in another channel for a separate archive.

### Filenames and dates

| In Telegram | In the ZIP |
| --- | --- |
| Attachment with a filename | The original name with unsupported characters replaced. |
| Photo without a filename | `photo-<post-id>.jpg` |
| Another file with the same name | The same filename under `Duplicates/post-<id>/` |
| Channel post time | The file’s modified date. Embedded capture dates stay unchanged. |

## What the archive includes

Each run saves direct attachments from one broadcast channel where saving is allowed. It skips protected content, link previews, paid media and expiring attachments. The ZIP contains files only. It doesn’t include a chat transcript.

The [script](telegram-channel-downloader.user.js) uses Telegram Web K’s internal download interface and sends no data to third-party services.

## Troubleshooting

| Problem | What to try |
| --- | --- |
| **Channel downloads** is missing | Check that the address contains `/k/`, enable the script and refresh. On Chrome or Edge, check **Allow User Scripts** in Tampermonkey’s extension settings if prompted. |
| No matching files | Check the file types, channel type and saving permissions. |
| The ZIP has a numeric channel name or files have extra ID prefixes | Reinstall the current script and refresh Web K. |
| Telegram’s download interface is unavailable | Reload Web K. A Telegram update may have changed the interface. |
| No save dialog appears | Look in the browser’s downloads folder for the channel name. |

## License

[MIT License](LICENSE)
