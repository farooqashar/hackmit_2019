// The algod token comes from config.js (copy config.example.js); it is never committed.
const token = window.ALGOD_TOKEN || "";
const server = "http://hacathon.algodev.network";
const port = 9100;
const client = new algosdk.Algod(token, server, port);

(async () => {
    console.log(await client.status());
})().catch(e => {
    console.log(e);
});
