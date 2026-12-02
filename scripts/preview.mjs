import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import sirv from "sirv";

const directory = new URL("../out/", import.meta.url);
const missingPage = await readFile(new URL("404.html", directory));
const serve = sirv(fileURLToPath(directory), {
  etag: true,
  onNoMatch(request, response) {
    response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    response.end(request.method === "HEAD" ? undefined : missingPage);
  },
});

const port = Number(process.env.PORTFOLIO_PREVIEW_PORT ?? 4173);
createServer(serve).listen(port, "127.0.0.1", () => {
  console.log(`Static portfolio preview at http://127.0.0.1:${port}`);
});
