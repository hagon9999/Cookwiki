/**
 * Bếp Wiki (Alpha) — Voice Market Expense & Price Tracker
 *
 * Trích xuất thực thể chi tiêu đi chợ từ 1 câu nói tiếng Việt tự nhiên (100% offline, không tốn phí API):
 * - Hỗ trợ cả 2 trật tự nói: "50k thịt ba chỉ" VÀ "thịt ba chỉ 50k"
 * - Hiểu số tiền nói tiếng Việt: "50k", "30 nghìn", "25 ngàn", "35.000đ", "1 trăm 2"
 * - Hiểu khối lượng/số lượng: "nửa ký", "500g", "1kg", "2 bó", "1 chục", "3 trái" -> tự tính đơn giá (đ/kg, đ/bó...)
 * - Phân loại chính xác trên tiếng Việt CÓ DẤU (không nhầm "cà chua"->"cá", "bó rau"->"bò", "trứng gà"->"gà")
 * - Lưu cục bộ `localStorage` (`bep_wiki_expense_log`) & thống kê biến động giá (tăng / giảm / ổn định)
 */
(function (root) {
  "use strict";

  const STORAGE_KEY = "bep_wiki_expense_log";
  const CATEGORIES = ["Thịt", "Cá & Hải sản", "Rau củ", "Trái cây", "Trứng & Khác"];

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s.,]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanItemName(str) {
    let s = String(str || "");
    for (let i = 0; i < 3; i++) {
      s = s.replace(/^\s*(?:hôm qua|hôm nay|sáng nay|chiều nay|tối nay|đi chợ|mua thêm|mua được|lấy được|mua|lấy|được|thêm|với|và|bằng|cùng|có|là|hết|tốn|tiền)\s+/gi, "");
    }
    return s
      .replace(/\s+(?:hết|tốn|là|giá|chỗ đó|đó|nữa|luôn|nhé|nha|ạ)\s*$/gi, "")
      .replace(/^[,.;:\s]+|[,.;:\s]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /**
   * Tự phân loại mặt hàng vào 5 nhóm quầy chợ.
   * So khớp trên chuỗi tiếng Việt có dấu để tránh nhầm "cà chua" ↔ "cá", "bó" ↔ "bò", "trứng gà" ↔ "gà".
   */
  function categorizeItem(name) {
    const raw = ` ${String(name || "").toLowerCase().trim()} `;
    // 1. Ưu tiên "trứng" trước "gà/vịt/cút"
    if (/(^|\s)(trứng|hột gà|hột vịt|sữa|đậu hũ|tàu hũ)(\s|$)/.test(raw)) {
      if (/(đậu hũ|tàu hũ)/.test(raw)) return "Rau củ";
      return "Trứng & Khác";
    }
    // 2. Thịt
    if (/(thịt|heo|lợn|ba chỉ|nạc|sườn|giò heo|giò sống|chả lụa|lạp xưởng|xương|gân|thịt bò|bò\s|\bgà\b|\bvịt\b)/.test(raw) && !/(bó\s|bó$)/.test(raw)) {
      return "Thịt";
    }
    if (/(^|\s)(bò|gà|vịt)(\s|$)/.test(raw)) return "Thịt";
    // 3. Cá & Hải sản (dùng có dấu để không nhầm "cà chua", "cà rốt", "cà tím")
    if (/(^|\s)(cá|tôm|mực|cua|nghêu|sò|ốc|hải sản|tép)(\s|$)/.test(raw)) return "Cá & Hải sản";
    // 4. Trái cây
    if (/(táo|cam|chuối|xoài|bưởi|nho|dưa hấu|ổi|lê|thanh long|bơ|dâu|mít|sầu riêng|mận|nhãn|chôm chôm|trái cây)/.test(raw)) return "Trái cây";
    // 5. Rau củ
    if (/(rau|cải|muống|mồng tơi|cà chua|cà rốt|cà tím|khổ qua|mướp|bầu|bí|su hào|su su|củ cải|nấm|hành|tỏi|gừng|sả|ớt|xà lách|xà lợp|giá đỗ|ngò|hẹ|bắp cải|đậu cô ve|khoai|dưa leo)/.test(raw)) return "Rau củ";
    return "Trứng & Khác";
  }

  /**
   * Chuyển chuỗi tiền tiếng Việt thành số VND.
   */
  function parseMoney(raw) {
    if (!raw) return null;
    const s = norm(raw);

    const trMatch = s.match(/^(\d+(?:[.,]\d+)?)\s*(?:tr|trieu)(?:\s*(\d+))?$/);
    if (trMatch) {
      const base = parseFloat(trMatch[1].replace(",", ".")) * 1000000;
      const extra = trMatch[2] ? parseInt(trMatch[2], 10) * 100000 : 0;
      return Math.round(base + extra);
    }

    const kMatch = s.match(/^(\d+(?:[.,]\d+)?)\s*(?:k|nghin|ngan)$/);
    if (kMatch) {
      return Math.round(parseFloat(kMatch[1].replace(",", ".")) * 1000);
    }

    const tramMatch = s.match(/^(\d+)\s*tram(?:\s*(\d+))?$/);
    if (tramMatch) {
      const base = parseInt(tramMatch[1], 10) * 100000;
      let extra = 0;
      if (tramMatch[2]) {
        extra = tramMatch[2].length === 1 ? parseInt(tramMatch[2], 10) * 10000 : parseInt(tramMatch[2], 10) * 1000;
      }
      return base + extra;
    }

    const numStr = s.replace(/\s*(?:d|dong|vnd)\s*$/, "").replace(/[.,](?=\d{3}\b)/g, "").replace(",", ".");
    if (/^\d+(?:\.\d+)?$/.test(numStr)) {
      const val = parseFloat(numStr);
      if (val >= 1000) return Math.round(val);
    }
    return null;
  }

  /**
   * Trích xuất số lượng & đơn vị (hỗ trợ đầy đủ Unicode tiếng Việt như "bó", "ký", "chục", "trái").
   */
  function extractQuantity(clause) {
    const raw = String(clause || "").toLowerCase();
    const nuaMatch = raw.match(/nửa\s*(?:ký|kg|cân)/i);
    if (nuaMatch) {
      return { amount: 0.5, unit: "kg", rawMatch: nuaMatch[0] };
    }
    const wMatch = raw.match(/(\d+(?:[.,]\d+)?)\s*(kg|ký|cân|g|gr|gram|lạng|bó|chục|trái|quả|củ|con|miếng|hộp|gói|cái|bông|bắp|đĩa|dĩa|mớ|ổ|chai)(?=\s|$|[,.;])/i);
    if (wMatch) {
      let amount = parseFloat(wMatch[1].replace(",", "."));
      let unit = wMatch[2].toLowerCase();
      if (unit === "ký" || unit === "cân") unit = "kg";
      else if (unit === "gr" || unit === "gram") unit = "g";
      else if (unit === "lạng") {
        amount = Math.round((amount / 10) * 100) / 100;
        unit = "kg";
      }
      if (unit === "g" && amount >= 50) {
        return { amount: Math.round((amount / 1000) * 1000) / 1000, unit: "kg", rawMatch: wMatch[0] };
      }
      return { amount, unit, rawMatch: wMatch[0] };
    }
    return null;
  }

  function normalizeSpokenVietnameseNumbers(input) {
    let s = String(input || "");
    const digitWords = {
      "không": 0, "một": 1, "mốt": 1, "hai": 2, "ba": 3, "bốn": 4, "tư": 4,
      "năm": 5, "lăm": 5, "sáu": 6, "bảy": 7, "tám": 8, "chín": 9
    };
    // "nửa ký" / "nữa ký"
    s = s.replace(/\bn[ửữ]a\s*(ký|kg|cân)\b/gi, "0.5 kg");
    // "một ký rưỡi" -> "1.5 kg"
    s = s.replace(/\b(một|hai|ba|bốn|năm)\s*(ký|kg|cân)\s*rưỡi\b/gi, (_, d) => `${digitWords[d.toLowerCase()] + 0.5} kg`);
    // "một trăm rưỡi" -> "150 nghìn"
    s = s.replace(/\b(một|hai|ba|bốn|năm)\s*trăm\s*rưỡi\b/gi, (_, d) => `${digitWords[d.toLowerCase()] * 100 + 50} nghìn`);
    // "một trăm hai (mươi)" -> "120 nghìn"
    s = s.replace(/\b(một|hai|ba|bốn|năm)\s*trăm\s*(một|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín)(?:\s*mươi)?(?=\s*(?:nghìn|ngàn|k|,|$))/gi,
      (_, h, t) => `${digitWords[h.toLowerCase()] * 100 + digitWords[t.toLowerCase()] * 10} nghìn`);
    // "hai chục nghìn" -> "20 nghìn"
    s = s.replace(/\b(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*chục\s*(nghìn|ngàn|k)\b/gi,
      (_, d, u) => `${digitWords[d.toLowerCase()] * 10} ${u}`);
    // "mười lăm nghìn" -> "15 nghìn"
    s = s.replace(/\bmười\s*(một|hai|ba|bốn|tư|lăm|năm|sáu|bảy|tám|chín)\s*(nghìn|ngàn|k)\b/gi,
      (_, o, u) => `${10 + digitWords[o.toLowerCase()]} ${u}`);
    s = s.replace(/\bmười\s*(nghìn|ngàn|k)\b/gi, (_, u) => `10 ${u}`);
    // "sáu (mươi) lăm nghìn" / "hai mươi nghìn" -> "65 nghìn" / "20 nghìn"
    s = s.replace(/\b(hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*(?:mươi\s*)?(mốt|một|hai|ba|bốn|tư|lăm|năm|sáu|bảy|tám|chín)\s*(nghìn|ngàn|k)\b/gi,
      (_, t, o, u) => `${digitWords[t.toLowerCase()] * 10 + digitWords[o.toLowerCase()]} ${u}`);
    s = s.replace(/\b(hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*mươi\s*(nghìn|ngàn|k)\b/gi,
      (_, t, u) => `${digitWords[t.toLowerCase()] * 10} ${u}`);
    // "hai chục" (không có chữ nghìn theo sau, không phải "chục trứng") -> "20 nghìn"
    s = s.replace(/\b(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*chục(?!\s*(?:trứng|hột|quả|trái|cái|nghìn|ngàn|k))(?=\s|$|[,.;])/gi,
      (_, d) => `${digitWords[d.toLowerCase()] * 10} nghìn`);
    // Số chữ trước đơn vị đi chợ: "hai bó", "một cái", "một bông", "ba lạng"
    s = s.replace(/\b(một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)\s*(kg|ký|cân|lạng|bó|chục|trái|quả|củ|con|miếng|hộp|gói|cái|bông|bắp|đĩa|dĩa|mớ|ổ|chai)(?=\s|$|[,.;])/gi,
      (_, d, u) => `${d.toLowerCase() === "mười" ? 10 : digitWords[d.toLowerCase()]} ${u}`);
    // Xử lý "giá 200", "giá 15", "giá 12" (số trần < 1000 không kèm đơn vị tiền)
    s = s.replace(/\bgiá\s+(\d{1,3})(?!\s*(?:k|nghìn|ngàn|triệu|tr|đ|đồng|kg|ký|g|lạng|bó|gói|cái|bông|chục|trái|quả|củ|con))\b/gi,
      "giá $1 nghìn");
    // Xử lý số trần cuối vế sau tên món (vd: "một ký thịt heo 95 và ...")
    s = s.replace(/([a-zA-ZÀ-ỹ])\s+(\d{1,3})(?=\s*(?:$|[,.;]|và\b|với\b|bằng\b|rồi\b))/gi,
      (_, ch, n) => `${ch} ${n} nghìn`);
    // Tách vế khi ASR nghe nhầm "với"/"một" thành "bằng" trước đơn vị đi chợ
    s = s.replace(/\s+bằng\s+(?=(?:\d+\s*)?(?:gói|bó|ký|kg|cái|bông|con|trái|quả|củ|lạng|hộp|mớ|bắp)\b)/gi, ", ");
    return s;
  }

  function parseExpenseTranscript(transcript, dateStr) {
    const date = dateStr || new Date().toISOString().slice(0, 10);
    if (!transcript) {
      return { date, raw: "", statedTotal: null, items: [], computedTotal: 0 };
    }

    const original = String(transcript).trim();
    let working = normalizeSpokenVietnameseNumbers(original)
      .replace(/[.!?;]+/g, ",")
      .replace(/\s+(?:và|với|thêm|cùng|rồi)\s+/gi, ", ")
      .replace(/(\d+(?:[.,]\d+)?\s*(?:k|nghìn|ngàn|triệu|tr|đồng|đ)\b)\s+(?=[a-zA-ZÀ-ỹ0-9])/gi, "$1, ")
      .replace(/,\s*,+/g, ",");

    const rawClauses = working.split(",").map((c) => c.trim()).filter(Boolean);
    const clauses = [];
    for (let i = 0; i < rawClauses.length; i++) {
      const cur = rawClauses[i];
      const isMoneyOnly = /^(\d+(?:[.,]\d+)?\s*(?:k|nghìn|ngàn|triệu|tr|đồng|đ)?|\d{1,3}(?:[.,]\d{3})+)$/i.test(cur);
      if (isMoneyOnly && i + 1 < rawClauses.length && !parseMoney(rawClauses[i + 1])) {
        clauses.push(`${cur} ${rawClauses[i + 1]}`);
        i++;
      } else {
        clauses.push(cur);
      }
    }

    let statedTotal = null;
    const items = [];
    const moneyRegex = /(\d+(?:[.,]\d+)?\s*(?:k|nghìn|ngàn|nghin|ngan|triệu|trieu|tr|đồng|dong|vnd|đ)(?=\s|$|[,.;])|\d{1,3}(?:[.,]\d{3})+(?:\s*(?:đ|đồng|d))?)/i;

    clauses.forEach((clause) => {
      const cNorm = norm(clause);
      const mMatch = clause.match(moneyRegex);
      if (!mMatch) return;
      const price = parseMoney(mMatch[1]);
      if (!price || price < 1000) return;

      if (/\b(tong|tong cong|di cho het|het tat ca|tat ca|ca buoi)\b/.test(cNorm) && !/\b(thit|tom|muc|rau|trung|qua|trai|ga)\b/.test(cNorm)) {
        statedTotal = price;
        return;
      }

      let remainder = clause.replace(mMatch[0], " ").trim();
      const qty = extractQuantity(remainder);
      if (qty) {
        remainder = remainder.replace(qty.rawMatch, " ").trim();
      }

      const name = cleanItemName(remainder);
      if (!name || name.length < 2) {
        if (!statedTotal) statedTotal = price;
        return;
      }

      const unitPrice = qty && qty.amount > 0 ? Math.round(price / qty.amount) : null;
      items.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        date,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        category: categorizeItem(name),
        price,
        amount: qty ? qty.amount : null,
        unit: qty ? qty.unit : null,
        unitPrice,
      });
    });

    const computedTotal = items.reduce((s, it) => s + it.price, 0);
    return { date, raw: original, statedTotal, computedTotal, items };
  }

  function loadExpenseLog() {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      }
    } catch (_) {}
    return [];
  }

  function saveExpenseLog(entries) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries || []));
      }
    } catch (_) {}
  }

  function addExpenseItems(newItems) {
    const log = loadExpenseLog();
    const updated = log.concat(newItems || []);
    saveExpenseLog(updated);
    return updated;
  }

  function getExpenseStats(entries, opts) {
    const options = opts || {};
    const daysBack = options.daysBack || 30;
    const now = options.now ? new Date(options.now) : new Date();
    const cutoff = new Date(now.getTime() - daysBack * 86400000).toISOString().slice(0, 10);

    const filtered = (entries || []).filter((e) => e && e.date >= cutoff);
    const totalSpent = filtered.reduce((s, e) => s + (e.price || 0), 0);

    const byCategory = {};
    CATEGORIES.forEach((c) => (byCategory[c] = 0));
    const byDate = {};

    filtered.forEach((e) => {
      const cat = CATEGORIES.includes(e.category) ? e.category : "Trứng & Khác";
      byCategory[cat] += e.price || 0;
      byDate[e.date] = (byDate[e.date] || 0) + (e.price || 0);
    });

    const activeDays = Object.keys(byDate).length;
    const avgPerShoppingDay = activeDays ? Math.round(totalSpent / activeDays) : 0;

    return {
      daysBack,
      itemCount: filtered.length,
      activeDays,
      totalSpent,
      avgPerShoppingDay,
      byCategory,
      byDate,
    };
  }

  function getItemPriceTrends(entries) {
    const groups = new Map();
    (entries || []).forEach((e) => {
      if (!e || !e.name) return;
      const key = norm(e.name);
      if (!groups.has(key)) {
        groups.set(key, {
          key,
          name: e.name,
          category: e.category || categorizeItem(e.name),
          unit: e.unit || null,
          records: [],
        });
      }
      groups.get(key).records.push(e);
    });

    const trends = [];
    groups.forEach((g) => {
      if (g.records.length < 2) return;
      const sorted = g.records.slice().sort((a, b) => a.date.localeCompare(b.date));
      const useUnit = sorted.every((r) => typeof r.unitPrice === "number" && r.unitPrice > 0);
      const val = (r) => (useUnit ? r.unitPrice : r.price);

      const latest = sorted[sorted.length - 1];
      const prev = sorted[sorted.length - 2];
      const latestPrice = val(latest);
      const prevPrice = val(prev);
      const diff = latestPrice - prevPrice;
      const changePct = prevPrice > 0 ? Math.round((diff / prevPrice) * 100) : 0;
      const avgPrice = Math.round(sorted.reduce((s, r) => s + val(r), 0) / sorted.length);

      trends.push({
        name: g.name,
        category: g.category,
        basis: useUnit && latest.unit ? `đ/${latest.unit}` : "đ/lần mua",
        latestDate: latest.date,
        latestPrice,
        prevPrice,
        avgPrice,
        diff,
        changePct,
        status: changePct >= 5 ? "up" : changePct <= -5 ? "down" : "stable",
        historyCount: sorted.length,
      });
    });

    trends.sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct));
    return trends;
  }

  const api = {
    STORAGE_KEY,
    CATEGORIES,
    categorizeItem,
    parseMoney,
    extractQuantity,
    parseExpenseTranscript,
    loadExpenseLog,
    saveExpenseLog,
    addExpenseItems,
    getExpenseStats,
    getItemPriceTrends,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.VoiceExpenseTracker = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
