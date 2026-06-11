// Bundles every file in public/brand/ into a single downloadable kit.
// Runs automatically before each build (see package.json "prebuild").
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const AdmZip = require("adm-zip");

const srcDir = path.join(process.cwd(), "public", "brand");
const outName = "techbbq-brand-kit.zip";
const outFile = path.join(srcDir, outName);

const zip = new AdmZip();
// add everything under public/brand except the kit itself
zip.addLocalFolder(srcDir, "", (name) => !name.endsWith(outName));
zip.writeZip(outFile);

console.log(`brand kit written -> ${outFile}`);
