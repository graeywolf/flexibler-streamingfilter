// node run.js <main> <ausgabe-prefix> [arg]
const { chromium } = require("playwright"), path = require("path"), es = require("esbuild");
(async () => {
  const [, , entry, out, arg = ""] = process.argv, d = __dirname;
  const r = await es.build({ entryPoints: [path.join(d, entry)], bundle: true, write: false, format: "iife", minify: false });
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2 });
  p.setDefaultTimeout(550000); p.on("pageerror", e => console.log("FEHLER", e.message)); p.on("console", m => { if (!/GPU stall|GL Driver|willReadFrequently/.test(m.text())) console.log(m.text()); });
  await p.setContent(`<!doctype html><body><script>window.ARG=${JSON.stringify(arg)}</script></body>`); await p.addScriptTag({ content: r.outputFiles[0].text });
  await p.waitForFunction(() => window.FERTIG); const n = await p.locator(".blatt").count();
  for (let i = 0; i < n; i++) { const l = p.locator(".blatt").nth(i), k = await l.getAttribute("data-n"); await l.screenshot({ omitBackground: true, path: `${out}${k}.png` }); console.log(k); }
  await b.close();
})();
