import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, process.env.SCREENSHOT_NAME || "hero-mobile.png");
const profile = path.join(root, ".chrome-qa");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const url = process.env.SITE_URL || pathToFileURL(path.join(root, "dist", "index.html")).href;
const port = 9444;

fs.rmSync(profile, { recursive: true, force: true });
const processHandle = spawn(chrome, [
  "--headless=new",
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  "--allow-file-access-from-files",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--window-size=390,844",
  "--force-device-scale-factor=1",
  url
], { stdio: "ignore" });

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let tab;
for (let attempt = 0; attempt < 80; attempt += 1) {
  try {
    const tabs = await fetch(`http://127.0.0.1:${port}/json`).then((response) => response.json());
    tab = tabs.find((item) => item.type === "page" && item.url.startsWith(url));
    if (tab) break;
  } catch {}
  await wait(150);
}

if (!tab) {
  processHandle.kill();
  throw new Error("Local preview tab did not open");
}

const socket = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let nextId = 0;
const pending = new Map();
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  const task = pending.get(message.id);
  if (!task) return;
  pending.delete(message.id);
  if (message.error) task.reject(new Error(message.error.message));
  else task.resolve(message.result);
});

const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++nextId;
  pending.set(id, { resolve, reject });
  socket.send(JSON.stringify({ id, method, params }));
});

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
  screenWidth: 390,
  screenHeight: 844
});
await wait(Number(process.env.INITIAL_WAIT_MS || 2200));
if (process.env.TEST_LANGUAGE) {
  await send("Runtime.evaluate", {
    expression: `document.querySelector('[data-language="${String(process.env.TEST_LANGUAGE).replaceAll('"', '')}"]')?.click()`
  });
  await wait(500);
}
const scrollY = Number(process.env.SCROLL_Y || 0);
const scrollSelector = process.env.SCROLL_SELECTOR;
if (scrollSelector) {
  await send("Runtime.evaluate", {
    expression: `document.querySelector(${JSON.stringify(scrollSelector)})?.scrollIntoView({ block: "start" })`
  });
  await wait(700);
  const scrollOffset = Number(process.env.SCROLL_OFFSET || 0);
  if (scrollOffset) {
    await send("Runtime.evaluate", { expression: `scrollBy(0, ${scrollOffset})` });
    await wait(180);
  }
} else if (scrollY > 0) {
  await send("Runtime.evaluate", { expression: `scrollTo(0, ${scrollY})` });
  await wait(700);
}
if (process.env.RESET_SCROLL_BEFORE_CAPTURE === "1") {
  await send("Runtime.evaluate", { expression: "scrollTo(0, 0)" });
  await wait(150);
}
if (process.env.FORCE_EVENTS === "1") {
  await send("Runtime.evaluate", {
    expression: `(() => {
      const line = document.querySelector('.events-line');
      const path = document.querySelector('.events-line-progress');
      if (line) line.style.setProperty('--line-opacity', '1');
      if (path) path.style.strokeDashoffset = '0';
      document.querySelectorAll('.event-item').forEach((item) => {
        item.style.setProperty('--event-opacity', '1');
        item.style.setProperty('--event-shift', '0px');
      });
    })()`
  });
  await wait(150);
}

let captureOptions = { format: "png", fromSurface: true };
if (process.env.CAPTURE_SELECTOR) {
  const bounds = await send("Runtime.evaluate", {
    expression: `(() => {
      const rect = document.querySelector(${JSON.stringify(process.env.CAPTURE_SELECTOR)})?.getBoundingClientRect();
      return rect ? { x: rect.left + scrollX, y: rect.top + scrollY, width: rect.width, height: rect.height } : null;
    })()`,
    returnByValue: true
  });
  if (bounds.result.value) {
    captureOptions = {
      ...captureOptions,
      captureBeyondViewport: true,
      clip: { ...bounds.result.value, scale: 1 }
    };
  }
}

const screenshot = await send("Page.captureScreenshot", captureOptions);
fs.writeFileSync(output, Buffer.from(screenshot.data, "base64"));
socket.close();
processHandle.kill();
console.log(output);
