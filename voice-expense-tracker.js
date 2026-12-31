/**
 * Bếp Wiki (Alpha) — Voice Market Expense & Price Tracker (v2.12.2)
 *
 * Trích xuất thực thể chi tiêu đi chợ từ 1 câu nói tiếng Việt tự nhiên (100% offline):
 * - Đã vá toàn bộ lỗi Unicode word-boundary (`\b` với chữ có dấu tiếng Việt như `và`, `ký`, `nửa`).
 * - Hỗ trợ số trần ("giá 200", "thịt heo 95"), "hai chục", "một trăm rưỡi", "một trăm hai".
 * - Hỗ trợ đơn vị đi chợ: kg, ký, cân, g, lạng, bó, chục, trái, quả, củ, con, miếng, hộp, gói, cái, bông, bắp, nải, vỉ, bịch, túi, đĩa, dĩa, mớ, ổ, chai.
 * - `getExpenseStats(entries, { allTime: true })` không cắt 30 ngày khi lọc theo tháng cũ.
 */
(function (root) {
  "use strict";

  const STORAGE_KEY = "bep_wiki_expense_log";
  const CATEGORIES = ["Thịt", "Cá & Hải sản", "Rau củ", "Trái cây", "Trứng & Khác"];
  const UNIT_PATTERN = "kg|ký|cân|g|gr|gram|lạng|bó|chục|trái|quả|củ|con|miếng|hộp|gói|cái|bông|bắp|nải|vỉ|bịch|túi|đĩa|dĩa|mớ|ổ|chai";
  const BARE_UNIT_PREFIX = /^(?:gói|bó|nải|vỉ|bịch|túi|cái|bông|bắp|đĩa|dĩa|mớ|con|trái|quả|củ|miếng|hộp|ổ|chai|kg|ký|cân|lạng)\s+/i;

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
    for (let i = 0; i < 4; i++) {
      s = s.replace(/^\s*(?:hôm qua|hôm nay|sáng nay|chiều nay|tối nay|đi chợ|mua thêm|mua được|lấy được|mua|lấy|được|thêm|với|và|bằng|cùng|có|là|hết|tốn|tiền)\s+/gi, "");
    }
    s = s.replace(BARE_UNIT_PREFIX, "");
    return s
      .replace(/\s+(?:hết|tốn|là|giá|chỗ đó|đó|nữa|luôn|nhé|nha|ạ)(?=\s|$|[,.;])/gi, "")
      .replace(/^[,.;:\s]+|[,.;:\s]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function categorizeItem(name) {
    const raw = ` ${String(name || "").toLowerCase().trim()} `;
    if (/(^|\s)(trứng|hột gà|hột vịt|sữa|đậu hũ|tàu hũ)(\s|$)/.test(raw)) {
      if (/(đậu hũ|tàu hũ)/.test(raw)) return "Rau củ";
      return "Trứng & Khác";
    }
    if (/(thịt|heo|lợn|ba chỉ|nạc|sườn|giò heo|giò sống|chả lụa|lạp xưởng|xương|gân|thịt bò|bò\s|\bgà\b|\bvịt\b)/.test(raw) && !/(bó\s|bó$)/.test(raw)) {
      return "Thịt";
    }
    if (/(^|\s)(bò|gà|vịt)(\s|$)/.test(raw)) return "Thịt";
    if (/(^|\s)(cá|tôm|mực|cua|nghêu|sò|ốc|hải sản|tép)(\s|$)/.test(raw)) return "Cá & Hải sản";
    if (/(táo|cam|chuối|xoài|bưởi|nho|dưa hấu|ổi|lê|thanh long|bơ|dâu|mít|sầu riêng|mận|nhãn|chôm chôm|trái cây)/.test(raw)) return "Trái cây";
    if (/(rau|cải|muống|mồng tơi|cà chua|cà rốt|cà tím|khổ qua|mướp|bầu|bí|su hào|su su|củ cải|nấm|hành|tỏi|gừng|sả|ớt|xà lách|xà lợp|giá đỗ|ngò|hẹ|bắp cải|đậu cô ve|khoai|dưa leo)/.test(raw)) return "Rau củ";
    return "Trứng & Khác";
  }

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

  function extractQuantity(clause) {
    const raw = String(clause || "").toLowerCase();
    const nuaMatch = raw.match(/(?:^|\s)(n[ửữ]a\s*(?:ký|kg|cân))(?=\s|$|[,.;])/i);
    if (nuaMatch) {
      return { amount: 0.5, unit: "kg", rawMatch: nuaMatch[1] };
    }
    const re = new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*(${UNIT_PATTERN})(?=\\s|$|[,.;])`, "i");
    const wMatch = raw.match(re);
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
    // "nửa ký" / "nữa ký" (không dùng \b sau chữ có dấu tiếng Việt)
    s = s.replace(/(^|\s)n[ửữ]a\s*(ký|kg|cân)(?=\s|$|[,.;])/gi, (_, sp) => `${sp}0.5 kg`);
    // "một ký rưỡi" -> "1.5 kg"
    s = s.replace(/(^|\s)(một|hai|ba|bốn|năm)\s*(ký|kg|cân)\s*rưỡi(?=\s|$|[,.;])/gi,
      (_, sp, d) => `${sp}${digitWords[d.toLowerCase()] + 0.5} kg`);
    // "một trăm rưỡi" -> "150 nghìn"
    s = s.replace(/(^|\s)(một|hai|ba|bốn|năm)\s*trăm\s*rưỡi(?=\s|$|[,.;])/gi,
      (_, sp, d) => `${sp}${digitWords[d.toLowerCase()] * 100 + 50} nghìn`);
    // "một trăm hai (mươi)" -> "120 nghìn"
    s = s.replace(/(^|\s)(một|hai|ba|bốn|năm)\s*trăm\s*(một|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín)(?:\s*mươi)?(?=\s*(?:nghìn|ngàn|k|,|\.|$))/gi,
      (_, sp, h, t) => `${sp}${digitWords[h.toLowerCase()] * 100 + digitWords[t.toLowerCase()] * 10} nghìn`);
    // "hai chục nghìn" -> "20 nghìn"
    s = s.replace(/(^|\s)(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*chục\s*(nghìn|ngàn|k)(?=\s|$|[,.;])/gi,
      (_, sp, d, u) => `${sp}${digitWords[d.toLowerCase()] * 10} ${u}`);
    // "mười lăm nghìn" -> "15 nghìn"
    s = s.replace(/(^|\s)mười\s*(một|hai|ba|bốn|tư|lăm|năm|sáu|bảy|tám|chín)\s*(nghìn|ngàn|k)(?=\s|$|[,.;])/gi,
      (_, sp, o, u) => `${sp}${10 + digitWords[o.toLowerCase()]} ${u}`);
    s = s.replace(/(^|\s)mười\s*(nghìn|ngàn|k)(?=\s|$|[,.;])/gi, (_, sp, u) => `${sp}10 ${u}`);
    // "sáu (mươi) lăm nghìn" / "hai mươi nghìn"
    s = s.replace(/(^|\s)(hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*(?:mươi\s*)?(mốt|một|hai|ba|bốn|tư|lăm|năm|sáu|bảy|tám|chín)\s*(nghìn|ngàn|k)(?=\s|$|[,.;])/gi,
      (_, sp, t, o, u) => `${sp}${digitWords[t.toLowerCase()] * 10 + digitWords[o.toLowerCase()]} ${u}`);
    s = s.replace(/(^|\s)(hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*mươi\s*(nghìn|ngàn|k)(?=\s|$|[,.;])/gi,
      (_, sp, t, u) => `${sp}${digitWords[t.toLowerCase()] * 10} ${u}`);
    // "hai chục" (không phải "chục trứng/hột/quả/trái/cái") -> "20 nghìn"
    s = s.replace(/(^|\s)(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*chục(?!\s*(?:trứng|hột|quả|trái|cái|nghìn|ngàn|k))(?=\s|$|[,.;])/gi,
      (_, sp, d) => `${sp}${digitWords[d.toLowerCase()] * 10} nghìn`);
    // Số chữ trước đơn vị đi chợ: "hai bó", "một cái", "một nải"
    const unitNumRe = new RegExp(`(^|\\s)(một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)\\s*(${UNIT_PATTERN})(?=\\s|$|[,.;])`, "gi");
    s = s.replace(unitNumRe, (_, sp, d, u) => `${sp}${d.toLowerCase() === "mười" ? 10 : digitWords[d.toLowerCase()]} ${u}`);
    // "giá 200", "giá 15", "giá 12" (số trần < 1000)
    s = s.replace(new RegExp(`(^|\\s)giá\\s+(\\d{1,3})(?!\\s*(?:k|nghìn|ngàn|triệu|tr|đ|đồng|${UNIT_PATTERN}))(?=\\s|$|[,.;])`, "gi"),
      "$1giá $2 nghìn");
    // Số trần cuối vế sau tên món (tránh \b với `và`, `với`, `bằng`, `rồi`)
    s = s.replace(/([a-zA-ZÀ-ỹ])\s+(\d{1,3})(?=\s*(?:$|[,.;]|(?:và|với|bằng|rồi)(?=\s|$|[,.;])))/gi,
      (_, ch, n) => `${ch} ${n} nghìn`);
    // Tách vế khi ASR nghe nhầm "với"/"một" thành "bằng" trước đơn vị đi chợ
    s = s.replace(new RegExp(`\\s+bằng\\s+(?=(?:\\d+\\s*)?(?:${UNIT_PATTERN})(?=\\s|$|[,.;]))`, "gi"), ", ");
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
      .replace(/(\d+(?:[.,]\d+)?\s*(?:k|nghìn|ngàn|triệu|tr|đồng|đ))(?=\s+[a-zA-ZÀ-ỹ0-9])/gi, "$1, ")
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
        const escaped = qty.rawMatch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        remainder = remainder.replace(new RegExp(escaped, "i"), " ").trim();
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
    let filtered = (entries || []).filter(Boolean);
    const daysBack = options.daysBack || 30;
    if (!options.allTime) {
      const now = options.now ? new Date(options.now) : new Date();
      const cutoff = new Date(now.getTime() - daysBack * 86400000).toISOString().slice(0, 10);
      filtered = filtered.filter((e) => e.date >= cutoff);
    }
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
