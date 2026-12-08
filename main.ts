// boost-x-daily-20261207 entry for @mazireal (Node 22, standard library only).
// The entry is the posts themselves: four quote posts by @wowmazi68, each quoting
// a different one of @makefunai's newest posts and carrying the verified play code
// makefun-warren-tinsel-cauldron (Aura, GainFrame, Comnyang, Rakazo).
// This program validates POSTS.json, copies it to /output/POSTS.json (as the
// starter does) and prints the four entries.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const data = JSON.parse(readFileSync(join(BOT_DIR, "POSTS.json"), "utf8"));

// Validate: exactly four posts, all from @wowmazi68, all distinct.
if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  throw new Error(`expected 4 posts, got ${data.posts?.length}`);
}
if (new Set(data.posts).size !== 4) throw new Error("posts must be distinct");
if (!data.posts.every((u) => u.startsWith("https://x.com/wowmazi68/status/"))) {
  throw new Error("all posts must be from @wowmazi68");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));

console.log("Competition: boost-x-daily-20261207-2000");
console.log("Account: mazireal (@wowmazi68)");
console.log("Play code: makefun-warren-tinsel-cauldron");
for (const url of data.posts) console.log(`- ${url}`);
console.log("Total posts: 4 (distinct, verified)");
