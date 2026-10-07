const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const dirs = ["./public/images/Toppics"];
async function run() {
  for (const dir of dirs) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (![".jpg",".jpeg"].includes(ext)) continue;
      const fp = path.join(dir, file);
      const mb = fs.statSync(fp).size / 1048576;
      if (mb < 3) { console.log("SKIP: " + file + " (" + mb.toFixed(2) + " MB)"); continue; }
      console.log("Compressing: " + file + " (" + mb.toFixed(2) + " MB)");
      const tmp = fp + ".tmp";
      try {
        await sharp(fp).resize(2400,1600,{fit:"inside",withoutEnlargement:true}).jpeg({quality:85,progressive:true}).toFile(tmp);
        const newMb = fs.statSync(tmp).size / 1048576;
        fs.unlinkSync(fp); fs.renameSync(tmp, fp);
        console.log("  -> " + newMb.toFixed(2) + " MB");
      } catch(e) { console.error("  ERR: " + e.message); if(fs.existsSync(tmp)) fs.unlinkSync(tmp); }
    }
  }
  console.log("Done");
}
run();

