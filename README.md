# FriendControle

**Express REST API for Automated Friend Management**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4-000000.svg)](https://expressjs.com/)

FriendControle is a lightweight Node.js and Express API that handles varint encoding, AES payload encryption, and JWT retrieval to dispatch friend add/remove requests.

> **Security Note:** Avoid committing live account credentials in `data/account.json`. Use environment variables or ignored local config files before deploying publicly.
>
> **Disclaimer:** Provided for educational and research purposes only.

---

## Features

- **Varint & Crypto Utilities**: Custom varint encoding (`utils/encoder.js`), encryption (`utils/crypto.js`), and JWT fetching (`utils/jwt.js`).
- **Simple REST Routes**: Dedicated `/add` and `/remove` endpoints (`routes/friendRoutes.js`).
- **Vercel Deployment Ready**: Includes `vercel.json`.

---

## Requirements

- Node.js 18+
- npm 9+

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/lokeshpkz/FriendControle.git
   cd FriendControle
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure account data**
   Update `data/account.json` locally (keep sensitive credentials out of public commits).

4. **Start the server**
   ```bash
   node app.js
   ```
   The server runs on `http://localhost:1882`.

---

## API Endpoints

### Send Friend Request
`GET /add?id=<target_uid>`

### Remove Friend
`GET /remove?id=<target_uid>`

| Parameter | Required | Description |
| --- | --- | --- |
| `id` | Yes | Target numeric account ID |

---

## Contributing & Security

- Please check [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Report security issues privately via [SECURITY.md](SECURITY.md).

## License

Licensed under the [MIT License](LICENSE).
