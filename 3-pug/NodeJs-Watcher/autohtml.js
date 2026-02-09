const fs = require("fs");
const path = require("path");
const pug = require("pug");

const dir = "./"; 

fs.watch(dir, (eType, fname) => {
    if (!fname) return;
    if (!fname.endsWith(".pug")) return;

    const pugPath = path.join(dir, fname);
    const htmlName = fname.replace(".pug", ".html");
    const htmlPath = path.join(dir, htmlName);

    try {
        const compile = pug.compileFile(pugPath, { pretty: true });
        const html = compile();

        fs.writeFileSync(htmlPath, html, "utf8");
        console.log(`✔ Compilado: ${fname} → ${htmlName}`);
    } catch (err) {
        console.error("❌ Error compilando Pug:", err.message);
    }
});

console.log("👀 Vigilando archivos .pug...");
