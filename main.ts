// Boost X entry program: copy the declared post list to the output folder.
// The house reads POSTS.json from the repository and scores the posts
// themselves; this program only has to run cleanly and deterministically.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw);
const posts = parsed && Array.isArray(parsed.posts) ? parsed.posts : null;
if (!posts || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(www\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not a post address: ${String(post)}`);
  }
}

if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json lists the same post twice");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`wrote ${posts.length} posts to ${join(outputDir, "POSTS.json")}`);
