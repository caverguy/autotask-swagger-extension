# Autotask Swagger Auto-Fill

Chrome extension that automatically fills in API credentials (ApiIntegrationCode, UserName, Secret) on the Autotask REST API Swagger UI, so you don't have to type them every time you click "Try it out".

## Installation

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked**
5. Select the extension folder

## Usage

1. Click the extension icon in the Chrome toolbar
2. Enter your Autotask API credentials:
   - **ApiIntegrationCode** - Your API integration code
   - **UserName** - Your API username (e.g. `user@company.com`)
   - **Secret** - Your API secret
3. Click **Save**
4. Navigate to your Autotask Swagger UI (e.g. `https://webservices4.autotask.net/atservicesrest/swagger/ui/index`)
5. Click **"Try it out"** on any endpoint — the credentials are filled in automatically

## How it works

- Credentials are stored locally in `chrome.storage.local` (never leaves your browser)
- A `MutationObserver` watches for input fields becoming enabled after clicking "Try it out"
- Fields are matched by their `data-param-name` attribute (`ApiIntegrationCode`, `UserName`, `Secret`)
- Uses native input value setters to ensure Swagger UI detects the changes

## Permissions

- **storage** — Used to persist your credentials locally in the browser

The extension only runs on `https://*.autotask.net/atservicesrest/swagger/*`.

## Security

Credentials are stored in Chrome's local extension storage and are never transmitted anywhere. They are only injected into input fields on the Autotask Swagger UI page.

## License

MIT
