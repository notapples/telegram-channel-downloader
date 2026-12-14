# Telegram Channel Downloader

Bulk-download attachments from a channel in Telegram Web K. Choose which file types to save and let the script scan the channel history for you.

**[Get the userscript](./telegram-channel-downloader.user.js)** � **[Open Telegram Web K](https://web.telegram.org/k/)**

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your desktop browser.
2. Open the [userscript file](./telegram-channel-downloader.user.js) and click **Raw**. If Tampermonkey shows an install prompt, click **Install**. If the browser displays the code, copy it into **Tampermonkey Dashboard  Create a new script**, then save it.
3. Sign in to [Telegram Web K](https://web.telegram.org/k/), open a channel, and refresh the tab.

## Download

1. Click **Channel downloads** in the bottom-right corner.
2. Select your file types. The options are **Images**, **Videos**, **Music and audio**, **Voice messages**, **GIFs and stickers**, and **Other files**.
3. Click **Download history**. Keep the channel open while the script works through the available posts, newest first. If the browser asks to allow multiple downloads, choose **Allow**.

Files go to your browser's download location. **Stop** ends the batch after the current Telegram request. Check your browser's downloads list for completed files.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The button is missing | Open the `/k/` version of Telegram Web, enable the script in Tampermonkey, and refresh. If Chrome or Edge prompts for userscript access, enable **Allow User Scripts** in Tampermonkey's extension details. |
| Only the first file downloads | Allow automatic downloads for Telegram Web in your browser's site settings. |
| The script finishes with no matches | Check the selected types and whether the channel allows saving. The script covers direct broadcast-channel attachments. Link previews, paid media, and expiring attachments are outside its scope. |
| Telegram's download interface is unavailable | Refresh Telegram Web K. Telegram updates can change the internal interface the script uses. |

The script uses your existing Telegram Web session and Telegram's built-in download handler. It skips protected content and sends no data to third-party services.
