// Bếp Wiki - Script tự động rà soát lỗi công thức, nguyên liệu & trùng lặp
// Chạy tại thư mục C:\Users\ADMIN\Desktop\Cookwiki bằng lệnh: node audit-cookwiki.mjs
import fs from "fs";
import path from "path";

const root = process.cwd();
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");

// Đọc recipes-extra.js và patch nếu có
const globalWindow = { DETAILED_RECIPES: {}, REGIONAL_RECIPES: [] };
function loadJsIntoWindow(filePath) {
  if (!fs.existsSync(filePath)) return;
  const code = fs.readFileSync(filePath, "utf8");
  const fn = new Function("window", code);
  fn(globalWindow);
}

loadJsIntoWindow(path.join(root, "recipes-extra.js"));
loadJsIntoWindow(path.join(root, "recipes-patch-v2.4.0.js"));

const dataDir = path.join(root, "data");
if (fs.existsSync(dataDir)) {
  const batchFiles = fs.readdirSync(dataDir).filter(f => /^batch-\d+\.js$/.test(f)).sort();
  batchFiles.forEach(f => loadJsIntoWindow(path.join(dataDir, f)));
}

// Trích xuất RAW_RECIPES từ index.html
const rawMatch = indexHtml.match(/const RAW_RECIPES = \[([\s\S]*?)\];/);
const wikiMatch = indexHtml.match(/const WIKI_DATA = \{([\s\S]*?)\};/);
const RAW_RECIPES = rawMatch ? new Function(`return [${rawMatch[1]}];`)() : [];
const WIKI_DATA = wikiMatch ? new Function(`return {${wikiMatch[1]}};`)() : {};

// Quy tắc kiểm tra từ khóa tên món -> từ khóa bắt buộc trong nguyên liệu
const KEYWORD_RULES = [
  { title: /khổ qua|mướp đắng/i, ing: /khổ qua|mướp đắng/i, label: "khổ qua/mướp đắng" },
  { title: /thịt bằm|thịt xay|thịt viên/i, ing: /bằm|xay|viên/i, label: "thịt bằm/xay" },
  { title: /cua đồng/i, ing: /cua đồng/i, label: "cua đồng" },
  { title: /\bcua\b/i, ing: /cua/i, label: "cua" },
  { title: /\bmực\b/i, ing: /mực/i, label: "mực" },
  { title: /\bsườn\b/i, ing: /sườn/i, label: "sườn" },
  { title: /\bnấm\b/i, ing: /nấm/i, label: "nấm" },
  { title: /\bbún\b/i, ing: /bún/i, label: "bún" },
  { title: /\bhủ tiếu\b/i, ing: /hủ tiếu/i, label: "hủ tiếu" },
  { title: /\bmiến\b/i, ing: /miến/i, label: "miến" },
  { title: /\bmì quảng\b/i, ing: /mì quảng/i, label: "mì Quảng" },
  { title: /\bgỏi cuốn\b|\bchả giò\b|\bnem rán\b|\bbò bía\b/i, ing: /bánh tráng|bánh đa nem|vỏ/i, label: "bánh tráng/vỏ cuốn" },
  { title: /kim chi/i, ing: /kim chi/i, label: "kim chi" },
  { title: /sương sáo/i, ing: /sương sáo/i, label: "bột sương sáo" },
  { title: /cao linh quy/i, ing: /cao linh quy/i, label: "bột cao linh quy" },
  { title: /trôi nước/i, ing: /bột nếp/i, label: "bột nếp" },
  { title: /nếp cẩm/i, ing: /nếp cẩm/i, label: "nếp cẩm" }
];

const seen = new Map();
const mismatches = [];
const duplicates = [];

function checkDish(source, title, ingredients) {
  const norm = title.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (seen.has(norm)) {
    duplicates.push(`TRÙNG: "${title}" (${source}) <-> "${seen.get(norm)}"`);
  } else {
    seen.set(norm, `${title} (${source})`);
  }
  const ingText = (ingredients || []).map(i => i.name || "").join(" | ");
  for (const rule of KEYWORD_RULES) {
    if (rule.title.test(title) && !rule.ing.test(ingText)) {
      mismatches.push(`[${source}] "${title}" thiếu nguyên liệu "${rule.label}" (hiện có: ${ingText})`);
    }
  }
}

for (const [title, , , , , mainWikiId] of RAW_RECIPES) {
  const detail = globalWindow.DETAILED_RECIPES[title];
  if (detail) {
    checkDish("RAW+DETAILED", title, detail.ingredients);
  } else {
    const wiki = WIKI_DATA[mainWikiId];
    checkDish("RAW+FALLBACK", title, [{ name: wiki ? wiki.name : `MISSING:${mainWikiId}` }]);
  }
}

for (const r of globalWindow.REGIONAL_RECIPES) {
  checkDish(r.region || "BATCH", r.title, r.ingredients);
}

console.log(`=== KẾT QUẢ RÀ SOÁT BẾP WIKI ===`);
console.log(`RAW_RECIPES: ${RAW_RECIPES.length} | DETAILED_RECIPES: ${Object.keys(globalWindow.DETAILED_RECIPES).length} | REGIONAL_RECIPES: ${globalWindow.REGIONAL_RECIPES.length}`);
console.log(`Lỗi lệch nguyên liệu: ${mismatches.length}`);
mismatches.forEach(m => console.log("  - " + m));
console.log(`Cảnh báo trùng tên: ${duplicates.length}`);
duplicates.forEach(d => console.log("  - " + d));
