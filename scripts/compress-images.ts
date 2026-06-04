import sharp from "sharp";
import fs from "fs";
import path from "path";

async function main() {
  const dir = path.resolve(import.meta.dirname, "..", "public", "images", "dishes");
  const files = fs.readdirSync(dir).filter((f) => /\.(jpg|jpeg|png)$/i.test(f));

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const fp = path.join(dir, file);
    const before = fs.statSync(fp).size;
    totalBefore += before;

    const temp = fp + ".tmp.jpg";
    await sharp(fp)
      .resize(800, 600, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 70 })
      .toFile(temp);

    fs.renameSync(temp, fp);
    const after = fs.statSync(fp).size;
    totalAfter += after;

    console.log(`${file.padEnd(40)} ${(before / 1024).toFixed(0).padStart(4)}KB → ${(after / 1024).toFixed(0)}KB`);
  }

  const savedPct = ((1 - totalAfter / totalBefore) * 100).toFixed(0);
  console.log(`\n总计: ${(totalBefore / 1024 / 1024).toFixed(1)}MB → ${(totalAfter / 1024 / 1024).toFixed(1)}MB (节省 ${savedPct}%)`);
}

main().catch(console.error);
