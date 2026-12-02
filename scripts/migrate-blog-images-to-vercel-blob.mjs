#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const BLOG_DIR = path.join(process.cwd(), "blog");
const ENV_LOCAL_PATH = path.join(process.cwd(), ".env.local");
const HASHNODE_CDN_URL_REGEX = /https:\/\/cdn\.hashnode\.com\/[^\s"')>]+/g;
const BLOB_API_URL = "https://blob.vercel-storage.com";
const BLOB_API_VERSION = "7";

function loadToken() {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return process.env.BLOB_READ_WRITE_TOKEN.trim();
  }

  if (fs.existsSync(ENV_LOCAL_PATH)) {
    const envContent = fs.readFileSync(ENV_LOCAL_PATH, "utf8");
    for (const line of envContent.split(/\r?\n/)) {
      const match = line.match(/^\s*BLOB_READ_WRITE_TOKEN\s*=\s*(.+?)\s*$/);
      if (match?.[1]) {
        return match[1].replace(/^["']|["']$/g, "");
      }
    }
  }

  throw new Error("Missing BLOB_READ_WRITE_TOKEN in environment or .env.local");
}

function extensionFromContentType(contentType, url) {
  const mime = (contentType || "").split(";")[0].trim().toLowerCase();
  const mimeMap = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/avif": "avif",
    "image/svg+xml": "svg",
  };
  if (mimeMap[mime]) {
    return mimeMap[mime];
  }

  try {
    const parsed = new URL(url);
    const ext = path.extname(parsed.pathname).replace(/^\./, "").toLowerCase();
    if (["jpg", "jpeg", "png", "webp", "gif", "avif", "svg"].includes(ext)) {
      return ext === "jpeg" ? "jpg" : ext;
    }
  } catch {
    // ignore
  }

  return "png";
}

function contentTypeFromExtension(ext) {
  const map = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
    avif: "image/avif",
    svg: "image/svg+xml",
  };
  return map[ext] || "application/octet-stream";
}

async function fetchWithRetry(url, attempts = 3) {
  let lastError;
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "dpkreativ-blog-migrator/1.0",
        },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }
      const arrayBuffer = await res.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      if (buffer.length === 0) {
        throw new Error("Empty image response");
      }
      return {
        buffer,
        contentType: res.headers.get("content-type") || "",
      };
    } catch (err) {
      lastError = err;
      if (i < attempts) {
        await new Promise((resolve) => setTimeout(resolve, 600 * i));
      }
    }
  }
  throw lastError;
}

async function uploadToVercelBlob(pathname, buffer, contentType, token) {
  const endpoint = `${BLOB_API_URL}/${pathname.split("/").map(encodeURIComponent).join("/")}`;
  const res = await fetch(endpoint, {
    method: "PUT",
    headers: {
      authorization: `Bearer ${token}`,
      "x-api-version": BLOB_API_VERSION,
      "x-content-type": contentType,
      "x-add-random-suffix": "0",
      "x-allow-overwrite": "1",
      "x-cache-control-max-age": "31536000",
    },
    body: buffer,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Vercel Blob PUT failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  if (!data?.url || !data.url.startsWith("https://")) {
    throw new Error(`Unexpected Vercel Blob response: ${JSON.stringify(data)}`);
  }

  return data.url;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const dryRun = args.has("--dry-run");
  const token = dryRun ? null : loadToken();

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
    .sort();

  const urlToBlobUrl = new Map();
  let totalUrlsFound = 0;
  let uploadedCount = 0;
  let rewrittenFiles = 0;
  const failures = [];

  for (const file of files) {
    const filePath = path.join(BLOG_DIR, file);
    const slug = file.replace(/\.(md|mdx)$/, "");
    const raw = fs.readFileSync(filePath, "utf8");

    const matches = raw.match(HASHNODE_CDN_URL_REGEX);
    if (!matches || matches.length === 0) {
      continue;
    }

    // Identify coverImage URL if present in frontmatter
    const coverMatch = raw.match(/^coverImage\s*:\s*["']?(https:\/\/cdn\.hashnode\.com\/[^\s"']+)["']?/m);
    const coverUrl = coverMatch?.[1] ?? null;

    const uniqueUrls = Array.from(new Set(matches));
    totalUrlsFound += uniqueUrls.length;

    let inlineIndex = 0;
    let updatedContent = raw;

    for (const oldUrl of uniqueUrls) {
      if (urlToBlobUrl.has(oldUrl)) {
        updatedContent = updatedContent.split(oldUrl).join(urlToBlobUrl.get(oldUrl));
        continue;
      }

      const isCover = oldUrl === coverUrl;
      if (!isCover) {
        inlineIndex += 1;
      }

      if (dryRun) {
        const label = isCover ? "cover" : `image-${String(inlineIndex).padStart(2, "0")}`;
        console.log(`[dry-run] ${slug}/${label} <- ${oldUrl}`);
        continue;
      }

      try {
        const { buffer, contentType: rawContentType } = await fetchWithRetry(oldUrl);
        const ext = extensionFromContentType(rawContentType, oldUrl);
        const contentType = rawContentType.split(";")[0].trim() || contentTypeFromExtension(ext);
        const filename = isCover
          ? `cover.${ext}`
          : `image-${String(inlineIndex).padStart(2, "0")}.${ext}`;
        const blobPathname = `blog/${slug}/${filename}`;

        const newUrl = await uploadToVercelBlob(blobPathname, buffer, contentType, token);
        urlToBlobUrl.set(oldUrl, newUrl);
        updatedContent = updatedContent.split(oldUrl).join(newUrl);
        uploadedCount += 1;
        console.log(`[ok ${uploadedCount}] ${blobPathname} -> ${newUrl}`);
      } catch (err) {
        failures.push({ file, oldUrl, error: err instanceof Error ? err.message : String(err) });
        console.error(`[fail] ${file}: ${oldUrl} -> ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    if (!dryRun && updatedContent !== raw) {
      fs.writeFileSync(filePath, updatedContent, "utf8");
      rewrittenFiles += 1;
    }
  }

  console.log("\n--- Migration Summary ---");
  console.log(`Files scanned: ${files.length}`);
  console.log(`Hashnode CDN URLs found: ${totalUrlsFound}`);
  console.log(`Uploaded to Vercel Blob: ${uploadedCount}`);
  console.log(`Markdown files rewritten: ${rewrittenFiles}`);
  console.log(`Failures: ${failures.length}`);

  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
