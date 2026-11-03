import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../dist", import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = {
  html: "text/html; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  mjs: "text/javascript; charset=utf-8",
  css: "text/css; charset=utf-8",
  svg: "image/svg+xml",
};
http
  .createServer((request, response) => {
    // Local edits must appear after reload, including imported modules.
    response.setHeader("Cache-Control", "no-store");
    let target;
    try {
      const url = new URL(request.url, "http://localhost");
      target = path.resolve(
        root,
        "." +
          decodeURIComponent(
            url.pathname.endsWith("/")
              ? url.pathname + "index.html"
              : url.pathname,
          ),
      );
    } catch {
      response.writeHead(400);
      response.end("Invalid request");
      return;
    }
    if (!target.startsWith(root + path.sep)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }
    fs.readFile(target, (error, body) => {
      if (error) {
        response.writeHead(404);
        response.end("Not found");
        return;
      }
      response.setHeader(
        "Content-Type",
        types[target.split(".").pop()] || "application/octet-stream",
      );
      response.end(body);
    });
  })
  .listen(port, "127.0.0.1", () =>
    console.log(`Local: http://127.0.0.1:${port}`),
  );
