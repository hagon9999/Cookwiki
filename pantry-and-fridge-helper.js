/**
 * Bếp Wiki v2.6.0 — Gia vị có sẵn, Nhập đồ tủ lạnh bằng Giọng nói / Tay & Gợi ý 3 tầng
 *
 * 1. splitMarketByPantry(marketSummary, staples):
 *    Tách danh sách đi chợ thành `toBuy` (đồ tươi/rau thơm cần mua) và `checkAtHome` (gia vị khô thuần).
 *
 * 2. parseFridgeInput(rawText):
 *    Tách câu nói/gõ tiếng Việt tự nhiên (vd: "Nhà mình còn thịt bằm, cà chua với trứng")
 *    thành mảng nguyên liệu sạch: ["thịt bằm", "cà chua", "trứng"].
 *
 * 3. startFridgeVoiceInput({ onParsed, onStatus, onError }):
 *    Dùng Web Speech API miễn phí của trình duyệt (vi-VN) để đọc danh sách đồ đang có.
 *
 * 4. suggestFromFridge(selectedItems, recipes, opts):
 *    Xếp hạng đúng 3 tầng:
 *    - `cookNow`: Nấu được ngay (thiếu 0 nguyên liệu chính) — luôn lên đầu
 *    - `missingFew`: Thiếu 1–2 nguyên liệu chính — gợi ý tiếp theo, ghi rõ món cần mua thêm
 *    - `others`: Thiếu >= 3 nguyên liệu
 */
(function (root) {
  "use strict";

  const PANTRY_STORAGE_KEY = "bep_wiki_pantry_staples";

  const DEFAULT_PANTRY_STAPLES = [
    "muối",
    "đường",
    "tiêu",
    "nước mắm",
    "nước tương",
    "dầu ăn",
    "hạt nêm",
    "bột ngọt",
    "mì chính",
    "dầu hào",
    "dầu mè",
    "giấm",
    "nước màu",
    "đường nâu",
    "đường phèn",
    "bột năng",
  ];

  const QUICK_FRIDGE_CHIPS = [
    { key: "thịt bằm", label: "Thịt bằm" },
    { key: "thịt", label: "Thịt heo" },
    { key: "ba chỉ", label: "Ba chỉ" },
    { key: "trứng", label: "Trứng" },
    { key: "cà chua", label: "Cà chua" },
    { key: "cà rốt", label: "Cà rốt" },
    { key: "đậu hũ", label: "Đậu hũ" },
    { key: "nấm", label: "Nấm" },
    { key: "gà", label: "Thịt gà" },
    { key: "bò", label: "Thịt bò" },
    { key: "cá", label: "Cá" },
    { key: "tôm", label: "Tôm" },
    { key: "cải", label: "Rau cải" },
    { key: "bí đỏ", label: "Bí đỏ" },
    { key: "nui", label: "Nui" },
    { key: "bún", label: "Bún / Mì" },
  ];

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchesToken(ingNorm, tokenNorm) {
    if (!ingNorm || !tokenNorm) return false;
    if (ingNorm.includes(tokenNorm)) return true;
    const words = tokenNorm.split(" ").filter(Boolean);
    if (words.length >= 2) {
      const ingWords = ingNorm.split(" ").filter(Boolean);
      return words.every((w) => ingWords.includes(w));
    }
    return false;
  }

  /**
   * Chuyển câu nói / gõ tay tiếng Việt tự nhiên thành danh sách nguyên liệu sạch.
   * Ví dụ:
   *   "Nhà mình trong tủ còn thịt bằm, 2 củ cà rốt với ít nui khô"
   *   => ["thịt bằm", "cà rốt", "nui khô"]
   */
  function parseFridgeInput(rawText) {
    if (!rawText) return [];
    let text = String(rawText)
      .toLowerCase()
      .replace(/[.;:!?/]+/g, ",")
      .replace(/\s+(và|với|cùng|thêm|lẫn|hay)\s+/gi, ",");

    // Cắt phần mở đầu trò chuyện phổ biến khi đọc giọng nói
    text = text.replace(
      /(tôi|mình|nhà|nhà mình|nhà tôi|tủ|tủ lạnh|trong tủ|trong tủ lạnh|hiện|đang|hôm nay|ở nhà|bếp)\s*/gi,
      ""
    );
    text = text.replace(/^(có sẵn|có|còn sẵn|còn|dư|được)\s*/gi, "");

    const parts = text
      .split(",")
      .map((s) =>
        s
          // Bỏ số lượng & đơn vị đứng đầu
          .replace(/^\s*\d+([.,]\d+)?\s*(g|gr|gram|kg|ký|lạng|quả|trái|củ|bó|miếng|hộp|gói|vắt|ổ|con|nhánh|muỗng|chén|bát|ít|chút|vài)?\s*/i, "")
          .replace(/^\s*(một ít|một chút|một vài|vài|ít|chút|mấy|nửa|có|còn)\s+/i, "")
          .trim()
      )
      .filter((s) => s.length >= 2);

    // Khử trùng lặp theo chuỗi không dấu
    const seen = new Set();
    const result = [];
    parts.forEach((p) => {
      const k = norm(p);
      if (k && !seen.has(k)) {
        seen.add(k);
        result.push(p);
      }
    });
    return result;
  }

  /**
   * Thu âm giọng nói tiếng Việt miễn phí bằng Web Speech API để liệt kê đồ đang có.
   */
  function startFridgeVoiceInput(handlers) {
    const h = handlers || {};
    const SR =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      if (h.onError) h.onError("Trình duyệt không hỗ trợ nhập giọng nói");
      return null;
    }

    const rec = new SR();
    rec.lang = "vi-VN";
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 2;

    if (h.onStatus) h.onStatus("Đang nghe... hãy nói ví dụ: 'Còn thịt bằm, cà chua và trứng'");

    rec.onresult = (e) => {
      const transcript =
        e.results && e.results[0] && e.results[0][0]
          ? e.results[0][0].transcript
          : "";
      const items = parseFridgeInput(transcript);
      if (h.onParsed) h.onParsed(items, transcript);
    };

    rec.onerror = (ev) => {
      const err = ev && ev.error ? ev.error : "unknown";
      if (h.onError) {
        h.onError(
          err === "not-allowed"
            ? "Chưa cấp quyền micro — hãy cho phép trong trình duyệt"
            : `Lỗi micro: ${err}`
        );
      }
    };

    rec.onend = () => {
      if (h.onEnd) h.onEnd();
    };

    try {
      rec.start();
    } catch (_) {}
    return rec;
  }

  function loadPantryStaples() {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(PANTRY_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) return parsed;
        }
      }
    } catch (_) {}
    return DEFAULT_PANTRY_STAPLES.slice();
  }

  function savePantryStaples(list) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(PANTRY_STORAGE_KEY, JSON.stringify(list));
      }
    } catch (_) {}
  }

  function isPantryItem(ingredientName, staples) {
    const n = norm(ingredientName);
    if (!n) return false;
    const list = (staples || DEFAULT_PANTRY_STAPLES).map(norm).filter(Boolean);
    const hasFreshHint = /\b(thit|suon|ga|vit|bo|ca|tom|muc|cua|trung|rau|cai|nam|dau hu|tau hu|ca chua|ca rot|bi do|su su|su hao|kho qua|bun|pho|mi|mien|nui|chao|xoi|banh mi|hanh tim|hanh la|toi|gung|sa|ot|chanh|tieu xanh)\b/.test(n);
    if (hasFreshHint) return false;
    return list.some((s) => n === s || n.includes(s));
  }

  function splitMarketByPantry(marketSummary, customStaples) {
    const staples = Array.isArray(customStaples) ? customStaples : loadPantryStaples();
    const toBuyByAisle = {};
    const checkAtHome = [];
    let toBuyCount = 0;

    const aisles = (marketSummary && marketSummary.aisles) || {};
    Object.keys(aisles).forEach((aisle) => {
      toBuyByAisle[aisle] = [];
      (aisles[aisle] || []).forEach((item) => {
        if (isPantryItem(item.name, staples)) {
          checkAtHome.push(item);
        } else {
          toBuyByAisle[aisle].push(item);
          toBuyCount++;
        }
      });
    });

    return {
      toBuyCount,
      checkAtHomeCount: checkAtHome.length,
      toBuyByAisle,
      checkAtHome,
    };
  }

  /**
   * Xếp hạng món theo đúng 3 tầng:
   * - `cookNow`: nấu được ngay (missingCount === 0)
   * - `missingFew`: thiếu 1–2 nguyên liệu chính
   * - `others`: thiếu >= 3 nguyên liệu chính
   */
  function suggestFromFridge(selectedItems, recipes, opts) {
    const options = opts || {};
    const limit = options.limit || 20;
    const staples = Array.isArray(options.staples) ? options.staples : DEFAULT_PANTRY_STAPLES;
    const tokens = (selectedItems || []).map(norm).filter(Boolean);
    if (!tokens.length) {
      return { cookNow: [], missingFew: [], others: [], readyNow: [], almostReady: [], totalMatched: 0 };
    }

    const results = [];
    (recipes || []).forEach((r) => {
      if (!r || !r.title) return;
      if (options.vegOnly && !r.isVeg) return;

      const ings = Array.isArray(r.ingredients) ? r.ingredients : [];
      const coreIngs = ings.filter((i) => !isPantryItem(i.name, staples));
      const checkList = coreIngs.length ? coreIngs : ings;

      const matched = [];
      const missing = [];
      checkList.forEach((ing) => {
        const ingNorm = norm(ing.name);
        if (tokens.some((t) => matchesToken(ingNorm, t))) {
          matched.push(ing.name);
        } else {
          missing.push(ing.name);
        }
      });

      if (matched.length === 0) {
        const titleNorm = norm(r.title);
        if (tokens.some((t) => matchesToken(titleNorm, t))) {
          matched.push(r.title);
        } else {
          return;
        }
      }

      const ratio = checkList.length ? matched.length / checkList.length : 0;
      results.push({
        id: r.id || r.title,
        title: r.title,
        emoji: r.emoji || "🍲",
        cookTime: r.cookTime || 25,
        costVnd: r.costVnd || 0,
        matched,
        missing,
        matchCount: matched.length,
        missingCount: missing.length,
        matchRatio: Math.round(ratio * 100),
      });
    });

    // Ưu tiên: thiếu ít nhất trước (0 -> 1 -> 2 -> ...), sau đó khớp nhiều nhất
    results.sort((a, b) => {
      if (a.missingCount !== b.missingCount) return a.missingCount - b.missingCount;
      if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount;
      return b.matchRatio - a.matchRatio;
    });

    const sliced = results.slice(0, limit);
    const cookNow = sliced.filter((x) => x.missingCount === 0);
    const missingFew = sliced.filter((x) => x.missingCount >= 1 && x.missingCount <= 2);
    const others = sliced.filter((x) => x.missingCount >= 3);

    return {
      cookNow,
      missingFew,
      others,
      // Giữ tương thích ngược
      readyNow: sliced.filter((x) => x.missingCount <= 1),
      almostReady: sliced.filter((x) => x.missingCount >= 2),
      totalMatched: results.length,
    };
  }

  const api = {
    PANTRY_STORAGE_KEY,
    DEFAULT_PANTRY_STAPLES,
    QUICK_FRIDGE_CHIPS,
    loadPantryStaples,
    savePantryStaples,
    isPantryItem,
    splitMarketByPantry,
    parseFridgeInput,
    startFridgeVoiceInput,
    suggestFromFridge,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.PantryFridgeHelper = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
