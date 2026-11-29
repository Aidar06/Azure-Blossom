import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "../dist");
const required = [
  "index.html",
  "styles.css",
  "script.js",
  "favicon.svg",
  "manifest.webmanifest",
  "robots.txt",
  "assets/images/preview.png",
  "assets/images/ornamental-frame.webp",
  "assets/images/flowers-top-right.webp",
  "assets/images/flowers-bottom-left.webp",
  "assets/images/fabric-top-left.webp",
  "assets/images/fabric-bottom-ribbon.webp",
  "assets/images/envelope-blank.webp",
  "assets/images/flowers-side.webp",
  "assets/images/venue-ornamental-frame.webp",
  "assets/images/location-flowers-top-left.webp",
  "assets/images/location-flowers-bottom-right.webp",
  "assets/images/events-torn-paper-v3.webp",
  "assets/images/countdown-envelope-flowers.webp",
  "assets/fonts/cormorant-regular.woff2",
  "assets/fonts/cormorant-italic.woff2",
  "assets/fonts/great-vibes.woff2",
  "assets/fonts/manrope-regular.woff2"
];

for (const file of required) {
  assert(fs.statSync(path.join(dist, file)).size > 20, `Missing or empty: ${file}`);
}

const html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
assert.match(html, /Бекзат/);
assert.match(html, /Алина/);
assert.match(html, /12.*06.*2027/s);
assert.match(html, /Дорогие родные/);
assert.match(html, /Мы будем счастливы разделить/);
assert.match(html, /Сохраните эту дату/);
assert.doesNotMatch(html, /<h3>Июнь/);
assert.match(html, /aria-current="date">12/);
assert.match(html, /Место торжества/);
assert.match(html, /Изумруд/);
assert.match(html, /Открыть на карте/);
assert.match(html, /Программа дня/);
assert.match(html, /Встреча гостей/);
assert.match(html, /Завершение вечера/);
assert.match(html, /Наши пожелания/);
assert.match(html, /Самый ценный подарок/);
assert.match(html, /Будете ли вы с нами/);
assert.match(html, /guest-rsvp-form/);
assert.match(html, /countdown-title/);
assert.match(html, /нашей свадьбы/);
assert.match(html, /Бекзат &amp; Алина/);
assert.match(html, /data-language="ru"/);
assert.match(html, /data-language="ky"/);
assert.match(html, /data-language="kk"/);
assert.match(html, /property="og:image"/);
assert.match(html, /manifest\.webmanifest/);
const script = fs.readFileSync(path.join(dist, "script.js"), "utf8");
assert.match(script, /\/rsvp/);
assert.match(script, /method:\s*"POST"/);
assert.match(script, /2027-06-12T16:30:00\+06:00/);
assert.match(script, /blue-bird-language/);
assert.match(script, /Кымбаттуу туугандар/);
assert.match(script, /Биз менен болосузбу/);
assert.match(script, /Құрметті туыстар/);
assert.match(script, /previewMode/);
assert.match(script, /cache:\s*"no-store"/);
console.log("Passed: all sections, RU/KG/KZ languages, API loading, preview mode, RSVP, countdown and publication assets are present.");
