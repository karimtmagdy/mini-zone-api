import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";

const root = "src";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p);
    return p.endsWith(".ts") ? [p] : [];
  });

for (const file of walk(root)) {
  const code = readFileSync(file, "utf8");
  let out = code;
  for (const q of ['"', "'"]) {
    const marker = q + "@/";
    let i = out.indexOf(marker);
    while (i !== -1) {
      const start = i + marker.length;
      const end = out.indexOf(q, start);
      if (end === -1) break;
      const target = out.slice(start, end);
      let rel = relative(dirname(file), join(root, target)).split(sep).join("/");
      if (!rel.startsWith(".")) rel = "./" + rel;
      out = out.slice(0, i + 1) + rel + out.slice(end);
      i = out.indexOf(marker, i + 1);
    }
  }
  if (out !== code) writeFileSync(file, out);
}
