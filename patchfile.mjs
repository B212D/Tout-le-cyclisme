import fs from "node:fs";

const file = process.argv[2];
const pairs = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
let src = fs.readFileSync(file, "utf8");
const missing = [];
for (const [find, replace] of pairs) {
  if (src.includes(find)) src = src.split(find).join(replace);
  else missing.push(find.slice(0, 60));
}
fs.writeFileSync(file, src);
console.log("ok:", pairs.length - missing.length, "/", pairs.length);
if (missing.length) console.log("missing:\n- " + missing.join("\n- "));
