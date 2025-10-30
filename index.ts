const URL = "http://ipv4.download.thinkbroadband.com/2GB.zip"
const TARGET  = process.cwd() + "2GB.zip"

console.info(`Downloading ${URL}`);
const response = await Bun.fetch(URL, {
    headers: { "User-Agent": "bun-download-test" },
});

if (!response.ok)
    throw new Error(`HTTP ${response.status} ${response.statusText}`);

console.info(`Streaming ${URL} to ${TARGET}`);
await Bun.write(TARGET, response);

console.info(`Downloaded file to ${TARGET}`);