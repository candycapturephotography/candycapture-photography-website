const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const maternityDir = "./public/images/maternity";
async function run() {
  const files = fs.readdirSync(maternityDir);
  let count = 0, totalSaved = 0;
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (![".jpg",".jpeg"].includes(ext)) continue;
    if (/^maternity-\d+\.jpg$/.test(file)) { console.log("SKIP: " + file); continue; }
    const fp = path.join(maternityDir, file);
    const mb = fs.statSync(fp).size / 1048576;
    if (mb < 3) { console.log("SKIP (small): " + file); continue; }
    console.log("Compressing: " + file + " (" + mb.toFixed(2) + " MB)");
    const tmp = fp + ".tmp";
    try {
      await sharp(fp).resize(2400,1600,{fit:"inside",withoutEnlargement:true}).jpeg({quality:82,progressive:true}).toFile(tmp);
      const newMb = fs.statSync(tmp).size / 1048576;
      fs.unlinkSync(fp); fs.renameSync(tmp, fp);
      totalSaved += mb - newMb; count++;
      console.log("  -> " + newMb.toFixed(2) + " MB (saved " + (mb-newMb).toFixed(2) + " MB)");
    } catch(e) { console.error("  ERR: " + e.message); if(fs.existsSync(tmp)) fs.unlinkSync(tmp); }
  }
  console.log("Done: " + count + " files compressed, " + totalSaved.toFixed(2) + " MB saved");
}
run();

