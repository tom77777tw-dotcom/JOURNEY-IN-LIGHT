/**
 * 光的旅程｜性格 × 聖經 × 人生 — 輕量靜態網站伺服器（無外部相依套件）
 * Copyright © 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen
 */
"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT_DIR = path.resolve(__dirname);
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? "0.0.0.0" : "127.0.0.1";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2"
};

const BLOCKED_FILES = new Set(["/server.js", "/package.json", "/.gitignore", "/.gcloudignore"]);

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  let pathname = "/";
  try {
    const parsed = new URL(req.url || "/", `http://localhost:${PORT}`);
    pathname = decodeURIComponent(parsed.pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad Request");
    return;
  }

  if (pathname === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("ok");
    return;
  }

  const BASE_PREFIX = "/JOURNEY-IN-LIGHT";
  if (pathname === BASE_PREFIX || pathname === `${BASE_PREFIX}/`) {
    pathname = "/";
  } else if (pathname.startsWith(`${BASE_PREFIX}/`)) {
    pathname = pathname.slice(BASE_PREFIX.length);
  }

  if (pathname.endsWith("/")) pathname += "index.html";
  if (BLOCKED_FILES.has(pathname) || pathname.startsWith("/.")) {
    serve404(req, res);
    return;
  }

  const safePath = path.resolve(ROOT_DIR, "." + pathname);
  if (safePath !== ROOT_DIR && !safePath.startsWith(ROOT_DIR + path.sep)) {
    serve404(req, res);
    return;
  }

  const sendFile = (filePath, stat) => {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const isAsset = pathname.startsWith("/assets/");
    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stat.size,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": isAsset ? "public, max-age=86400" : "no-cache"
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  };

  fs.stat(safePath, (err, stat) => {
    if (err) {
      serve404(req, res);
      return;
    }
    if (stat.isDirectory()) {
      const indexPath = path.resolve(safePath, "index.html");
      if (!indexPath.startsWith(ROOT_DIR + path.sep)) {
        serve404(req, res);
        return;
      }
      fs.stat(indexPath, (idxErr, idxStat) => {
        if (idxErr || !idxStat.isFile()) {
          serve404(req, res);
          return;
        }
        sendFile(indexPath, idxStat);
      });
      return;
    }
    if (!stat.isFile()) {
      serve404(req, res);
      return;
    }
    sendFile(safePath, stat);
  });
});

function serve404(req, res) {
  const notFoundPath = path.join(ROOT_DIR, "404.html");
  fs.readFile(notFoundPath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
    res.writeHead(404, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": data.length,
      "X-Content-Type-Options": "nosniff"
    });
    res.end(req.method === "HEAD" ? undefined : data);
  });
}

server.listen(PORT, HOST, () => {
  console.log(`光的旅程 server listening on http://localhost:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
