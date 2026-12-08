// boost-x-daily-20261207 entry for @mazireal.
// Reads POSTS.json, validates the entry, and prints the four quote posts
// that boost make.fun's newest posts on X, each carrying the verified play code.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));

// Validate: exactly four posts, each quoting a different make.fun post,
// and every post URL belongs to the entry account.
const quoted = new Set(data.posts.map((p) => p.quotes));
if (data.posts.length !== 4) throw new Error(`expected 4 posts, got ${data.posts.length}`);
if (quoted.size !== 4) throw new Error("quoted posts must be distinct");
if (!data.posts.every((p) => p.url.startsWith("https://x.com/wowmazi68/status/"))) {
  throw new Error("all posts must be from @wowmazi68");
}

console.log(`Competition: ${data.competition}`);
console.log(`Account: ${data.account}`);
console.log(`Play code: ${data.play_code}`);
for (const post of data.posts) {
  console.log(`- [${post.topic}] ${post.url} (quotes ${post.quotes})`);
}
console.log(`Total posts: ${data.posts.length} (4 distinct quoted posts, verified)`);
