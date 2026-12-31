/**
 * Bếp Wiki v2.6.0 — Nút "Cứu bữa gấp (≤15p)" & Mẹo chọn đồ / sơ chế / nấu ăn
 *
 * Thiết kế giữ đúng định hướng "hỗ trợ các bà đi chợ & chốt mâm cơm nhanh, đỡ nghĩ":
 * - Gọn, đọc lướt 3 giây hiểu ngay, KHÔNG biến thành bài viết dài.
 * - `rescueQuickMeal`: luôn trả ra kết quả (tự nới từ 15p -> 20p nếu pool ít).
 * - `getContextualTips`: tự gợi ý 1–3 mẹo đúng món / nguyên liệu đang xem.
 * - `getDailyTip`: 1 mẹo nhỏ mỗi ngày gắn nhẹ trên màn hình Thực đơn tuần.
 */
(function (root) {
  "use strict";

  const MARKET_AND_COOK_TIPS = [
    // --- ĐI CHỢ CHỌN ĐỒ TƯƠI ---
    {
      id: "tip-chon-thit-heo",
      group: "Đi chợ",
      keywords: ["thit", "ba chi", "nac vai", "suon", "heo", "thit bam"],
      title: "Chọn thịt heo tươi",
      text: "Chọn miếng màu hồng tươi, mỡ trắng trong, nhấn tay có độ đàn hồi và không có mùi lạ hoặc chảy nhớt.",
    },
    {
      id: "tip-chon-ca",
      group: "Đi chợ",
      keywords: ["ca", "ca loc", "ca thu", "ca basa", "dieu hong"],
      title: "Chọn cá tươi ngoài chợ",
      text: "Mắt cá trong suốt hơi lồi, mang đỏ tươi, vảy bám chắc thân và thịt đàn hồi khi ấn nhẹ.",
    },
    {
      id: "tip-chon-tom",
      group: "Đi chợ",
      keywords: ["tom", "hai san"],
      title: "Chọn tôm tươi",
      text: "Vỏ bóng trong, thân hơi cong, đầu dính chặt vào thân, chân không bị đen hay nhớt.",
    },
    {
      id: "tip-chon-kho-qua",
      group: "Đi chợ",
      keywords: ["kho qua", "muop dang"],
      title: "Chọn khổ qua đỡ đắng",
      text: "Trái gai to, đều, vỏ xanh sáng bóng thường ít đắng và giòn hơn trái gai nhỏ li ti.",
    },
    {
      id: "tip-chon-nam",
      group: "Đi chợ",
      keywords: ["nam", "nam rom", "nam bao ngu", "dong co", "kim cham"],
      title: "Chọn nấm ngon",
      text: "Mũ nấm còn khép hoặc mới hé, khô ráo, không bị nhũn, thâm đen hay có mùi chua.",
    },
    {
      id: "tip-chon-trung",
      group: "Đi chợ",
      keywords: ["trung", "trung ga", "trung cut"],
      title: "Kiểm tra trứng tươi",
      text: "Vỏ có lớp phấn mờ nhẹ, cầm chắc tay; lắc khẽ không nghe tiếng động bên trong.",
    },

    // --- SƠ CHẾ & BẢO QUẢN ---
    {
      id: "tip-khu-tanh-ca",
      group: "Sơ chế",
      keywords: ["ca", "muc", "tom", "rong bien"],
      title: "Khử mùi tanh nhanh",
      text: "Xát muối hột cùng gừng đập dập hoặc chút chanh/rượu trắng 3 phút rồi rửa lại nước sạch.",
    },
    {
      id: "tip-bao-quan-rau",
      group: "Sơ chế",
      keywords: ["rau", "cai", "xa lach", "hanh la", "ngo", "rau thom"],
      title: "Giữ rau xanh tươi 4–5 ngày",
      text: "Không rửa trước khi cất tủ lạnh; lót khăn giấy khô hút ẩm trong túi/hộp kín để rau không úng.",
    },
    {
      id: "tip-chia-tui-thit",
      group: "Sơ chế",
      keywords: ["thit", "thit bam", "suon", "ba chi", "ga"],
      title: "Chia túi thịt sẵn cho cả tuần",
      text: "Mua 1 lượt rồi chia từng túi vừa 1 bữa (200–300g), ấn dẹt để rã đông nhanh gấp đôi.",
    },
    {
      id: "tip-giam-dang-kho-qua",
      group: "Sơ chế",
      keywords: ["kho qua", "muop dang"],
      title: "Sơ chế khổ qua bớt đắng",
      text: "Cạo thật sạch phần ruột trắng bên trong; nếu xào thì ngâm lát khổ qua nước đá pha chút muối 10 phút.",
    },

    // --- NẤU NGON & NHANH ---
    {
      id: "tip-rau-xao-xanh",
      group: "Nấu ngon",
      keywords: ["xao", "cai", "su su", "dau co ve", "rau muong"],
      title: "Mẹo rau xào xanh giòn",
      text: "Đợi chảo thật nóng, xào lửa lớn nhanh tay và nêm gia vị lúc gần tắt bếp để rau không ra nước.",
    },
    {
      id: "tip-thit-bo-mem",
      group: "Nấu ngon",
      keywords: ["bo", "thit bo"],
      title: "Xào thịt bò mềm không dai",
      text: "Thái ngang thớ thật mỏng, xào tái lửa lớn 1 phút rồi trút ra riêng; xào rau xong mới cho bò lại đảo 20 giây.",
    },
    {
      id: "tip-chua-man",
      group: "Nấu ngon",
      keywords: ["canh", "kho", "man", "sup"],
      title: "Cứu món lỡ tay nêm mặn",
      text: "Với canh/kho, thả 2–3 lát khoai tây sống nấu 5 phút rồi vớt ra, hoặc thêm chút nước lọc + ít đường dịu vị.",
    },
    {
      id: "tip-chien-khong-ban",
      group: "Nấu ngon",
      keywords: ["chien", "ran", "ap chao"],
      title: "Chiên không bị bắn dầu",
      text: "Thấm thật khô mặt cá/thịt bằng khăn giấy trước khi thả vào chảo và rắc 1 nhúm nhỏ muối vào dầu.",
    },
    {
      id: "tip-canh-trong",
      group: "Nấu ngon",
      keywords: ["canh", "suon", "xuong", "bun", "pho", "hu tieu"],
      title: "Nước dùng / canh luôn trong",
      text: "Chần xương/sườn nước sôi 3–5 phút rồi rửa sạch trước khi hầm; luôn mở hé vung và hớt bọt lúc mới sôi.",
    },
    {
      id: "tip-nau-nhanh-15p",
      group: "Nấu ngon",
      keywords: ["nhanh", "trung", "dau hu", "thit bam"],
      title: "Mẹo chốt mâm cơm dưới 15 phút",
      text: "Nấu nồi cơm trước, ưu tiên 1 món chính cắt mỏng (thịt bằm/trứng/đậu hũ) song song với 1 nồi canh rau đun nhanh.",
    },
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

  function isSnackOrBake(recipe) {
    const cat = norm(recipe && recipe.category);
    return /trang mieng|lam banh|an vat/.test(cat);
  }

  function isSoup(recipe) {
    const blob = norm(`${recipe.category || ""} ${recipe.title || ""}`);
    return /\b(canh|sup)\b/.test(blob);
  }

  function isOneBowl(recipe) {
    const blob = norm(`${recipe.category || ""} ${recipe.title || ""}`);
    return /\b(bun|pho|mi|mien|hu tieu|nui|chao|banh mi|banh cuon|xoi)\b/.test(blob);
  }

  /**
   * Nút "⚡ Cứu bữa gấp": chọn nhanh món nấu trong 15p (tự nới lên 20p nếu ít).
   */
  function rescueQuickMeal(recipes, opts) {
    const options = opts || {};
    const targetMinutes = options.maxMinutes || 15;
    const rng = typeof options.rng === "function" ? options.rng : Math.random;
    const allergens = Array.isArray(options.allergens)
      ? options.allergens.map(norm).filter(Boolean)
      : [];

    function filterByTime(maxMin) {
      return (recipes || []).filter((r) => {
        if (!r || !r.title || isSnackOrBake(r)) return false;
        if (options.vegOnly && !r.isVeg) return false;
        if ((r.cookTime || 30) > maxMin) return false;
        if (allergens.length) {
          const blob = norm(
            `${r.title} ${(r.ingredients || []).map((i) => i.name || "").join(" ")}`
          );
          if (allergens.some((a) => blob.includes(a))) return false;
        }
        return true;
      });
    }

    let usedMinutes = targetMinutes;
    let pool = filterByTime(targetMinutes);
    if (pool.length < 3 && targetMinutes < 20) {
      usedMinutes = 20;
      pool = filterByTime(20);
    }

    // Ưu tiên món Dễ, ít nguyên liệu, nhanh nhất
    const scored = pool.map((r) => {
      let score = 100 - (r.cookTime || 15) * 2;
      if (norm(r.difficulty) === "de") score += 15;
      const ingCount = (r.ingredients || []).length;
      if (ingCount > 0 && ingCount <= 4) score += 10;
      score += rng() * 12;
      return { r, score };
    });
    scored.sort((a, b) => b.score - a.score);
    const ranked = scored.map((x) => x.r);

    const soups = ranked.filter(isSoup);
    const oneBowls = ranked.filter(isOneBowl);
    const mains = ranked.filter((r) => !isSoup(r) && !isOneBowl(r));

    const combos = [];
    if (mains.length && soups.length) {
      combos.push({
        label: "Cơm nhanh 2 món",
        totalMinutes: Math.max(mains[0].cookTime || 15, soups[0].cookTime || 15),
        dishes: [mains[0], soups[0]],
      });
    }
    if (oneBowls.length) {
      combos.push({
        label: "1 tô gọn lẹ",
        totalMinutes: oneBowls[0].cookTime || 15,
        dishes: [oneBowls[0]],
      });
    }

    return {
      maxMinutesUsed: usedMinutes,
      autoExpanded: usedMinutes > targetMinutes,
      combos,
      singles: ranked.slice(0, 6),
    };
  }

  /**
   * Trả về 1–3 mẹo sát nhất với món ăn hoặc tên nguyên liệu đang xem.
   */
  function getContextualTips(input, limit) {
    const max = limit || 3;
    const text =
      typeof input === "string"
        ? norm(input)
        : norm(
            `${(input && input.title) || ""} ${(input && input.category) || ""} ${(
              (input && input.ingredients) ||
              []
            )
              .map((i) => i.name || "")
              .join(" ")}`
          );

    if (!text) return MARKET_AND_COOK_TIPS.slice(0, max);

    const scored = MARKET_AND_COOK_TIPS.map((tip) => {
      let hits = 0;
      tip.keywords.forEach((kw) => {
        if (text.includes(kw)) hits++;
      });
      return { tip, hits };
    }).filter((x) => x.hits > 0);

    scored.sort((a, b) => b.hits - a.hits);
    return scored.slice(0, max).map((x) => x.tip);
  }

  function getDailyTip(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    const dayIndex = Math.floor(d.getTime() / 86400000);
    const idx = Math.abs(dayIndex) % MARKET_AND_COOK_TIPS.length;
    return MARKET_AND_COOK_TIPS[idx];
  }

  function getTipsByGroup(group) {
    if (!group || group === "Tất cả") return MARKET_AND_COOK_TIPS.slice();
    return MARKET_AND_COOK_TIPS.filter((t) => t.group === group);
  }

  const api = {
    MARKET_AND_COOK_TIPS,
    rescueQuickMeal,
    getContextualTips,
    getDailyTip,
    getTipsByGroup,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.QuickRescueAndTips = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
