// Quick site check: run `node tools/check-site.cjs` from the project folder.
const fs = require("node:fs");
const pages = ["index.html", "cyberpatriot.html", "packet-tracer-iot.html"];
let bad = 0;
const fail = m => { bad++; console.log("FAIL " + m); };
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  for (const [, t] of html.matchAll(/href="#([^"]+)"/g))
    if (!html.includes('id="' + t + '"')) fail(page + ": missing anchor #" + t);
  for (const [, file, hash] of html.matchAll(/href="([\w-]+\.html)(?:#([^"]+))?"/g)) {
    if (!fs.existsSync(file)) { fail(page + ": missing page " + file); continue; }
    if (hash && !fs.readFileSync(file, "utf8").includes('id="' + hash + '"')) fail(page + ": missing " + file + "#" + hash);
  }
  for (const word of ["teacher/", "semester-final-hub", "final-exam-hub", "answer key"])
    if (html.toLowerCase().includes(word)) fail(page + ": mentions " + word);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  for (const id of new Set(ids)) if (ids.filter(x => x === id).length > 1) fail(page + ": duplicate id " + id);
}
console.log(bad ? bad + " problem(s)" : "OK: " + pages.length + " pages, links and anchors check out");
process.exit(bad ? 1 : 0);
