# HackMIT 2019 Project


This project is bringing the power back to people. The solution enables the public to express its opinion in the language that is used in Capitol Hill.
This is a platform to raise capital and direct that capital in a transparent, accountable manner such that the efforts can lead to positive policy outcomes.
This platform combines political crowdfunding with Blockchain technology. 

## Running it

The 2019 hackathon algod servers that this code points to no longer run, so you'll need your own algod and kmd endpoints to try it.

- **Browser pages** (`main.html`, `test.js`, `payment.js`): copy `config.example.js` to `config.js` and set `window.ALGOD_TOKEN` to your algod API token. `config.js` is gitignored.
- **Node script** (`try.js`): set `KMD_TOKEN` to the token in your kmd directory's `kmd.token` file, for example `KMD_TOKEN=... node try.js`.

The endpoints themselves are constants in the code, so change them to point at your own servers:

- `test.js`: `aserver` and `aport` (algod)
- `payment.js`: `server` and `port` (algod)
- `try.js`: `kmdserver` and `kmdport` (kmd)
