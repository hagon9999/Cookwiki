/**
 * Bếp Wiki v2.5.0 — Trợ lý Đi chợ Hôm nay / Cả tuần & Cộng gộp nguyên liệu theo quầy
 *
 * Thiết kế theo định hướng "giúp các bà đi chợ lên món hàng ngày, đỡ mất thời gian tính toán":
 * 1. Tách rõ 2 chế độ đi chợ:
 *    - "today" (Đi chợ hôm nay / 1 ngày bất kỳ)
 *    - "week"  (Đi chợ cả tuần Thứ 2 – Chủ nhật)
 * 2. Tự cộng gộp các nguyên liệu trùng tên + cùng đơn vị (vd: 200g + 300g = 500g).
 * 3. Tự chia theo 4 quầy chợ / siêu thị: Thịt & Cá, Rau củ & Nấm, Trứng & Sữa, Gia vị & Đồ khô.
 * 4. Ước tính tổng tiền dự kiến và trả về danh sách text gọn để copy gửi Zalo / Messenger.
 */
(function (root) {
  "use strict";

  const AISLE_ORDER = [
    "Thịt & Cá",
    "Rau củ & Nấm",
    "Trứng & Sữa",
    "Gia vị & Đồ khô",
  ];

  function normKey(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function inferAisle(item) {
    if (item && item.aisle && AISLE_ORDER.includes(item.aisle)) return item.aisle;
    const t = normKey(item && item.name);
    if (/thit|suon|ba chi|nac|ga|vit|bo|ca|tom|muc|cua|lap xuong|cha lua|gio song|pate/.test(t)) return "Thịt & Cá";
    if (/trung|sua|pho mai|bo lat|whipping/.test(t)) return "Trứng & Sữa";
    if (/rau|cai|bau|bi|kho qua|muop|ca chua|hanh|toi|gung|sa|ot|nam|su hao|su su|dau hu|tau hu|ca rot|dua leo|gia do|he|ngo|la lot|xa lach|chanh/.test(t)) return "Rau củ & Nấm";
    return "Gia vị & Đồ khô";
  }

  function buildRecipeIndex(recipes) {
    const map = new Map();
    (recipes || []).forEach((r) => {
      if (!r) return;
      if (r.id) map.set(r.id, r);
      if (r.title) map.set(r.title, r);
    });
    return map;
  }

  /**
   * Tổng hợp danh sách đi chợ theo phạm vi "day" (1 ngày) hoặc "week" (toàn tuần).
   * @param {Object} weekPlan - { "Thứ 2": { Sáng: [...], Trưa: [...], Tối: [...] }, ... }
   * @param {Array} recipes - danh sách công thức
   * @param {Object} opts - { scope: "day"|"week", day: "Thứ 2", servingsScale: 1 }
   */
  function buildMarketList(weekPlan, recipes, opts) {
    const options = opts || {};
    const scope = options.scope === "day" ? "day" : "week";
    const scale = options.servingsScale && options.servingsScale > 0 ? options.servingsScale : 1;
    const targetDays = scope === "day" && options.day ? [options.day] : Object.keys(weekPlan || {});
    const index = buildRecipeIndex(recipes);

    const merged = new Map();
    let totalCostVnd = 0;
    let mealCount = 0;

    targetDays.forEach((day) => {
      const dayObj = weekPlan && weekPlan[day];
      if (!dayObj) return;
      ["Sáng", "Trưa", "Tối"].forEach((meal) => {
        (dayObj[meal] || []).forEach((entry) => {
          const id = typeof entry === "object" && entry ? entry.id || entry.title : entry;
          const recipe = index.get(id);
          if (!recipe) return;

          mealCount++;
          totalCostVnd += Math.round((recipe.costVnd || 0) * scale);

          (recipe.ingredients || []).forEach((ing) => {
            if (!ing || !ing.name) return;
            const unit = String(ing.unit || "").trim().toLowerCase();
            const key = `${normKey(ing.name)}|${normKey(unit)}`;
            const amt = (typeof ing.amount === "number" ? ing.amount : 0) * scale;

            if (!merged.has(key)) {
              merged.set(key, {
                name: ing.name,
                amount: amt,
                unit: ing.unit || "",
                aisle: inferAisle(ing),
                dishes: new Set([recipe.title || id]),
              });
            } else {
              const cur = merged.get(key);
              cur.amount += amt;
              cur.dishes.add(recipe.title || id);
            }
          });
        });
      });
    });

    // Gom nhóm theo thứ tự quầy chợ
    const byAisle = {};
    AISLE_ORDER.forEach((a) => {
      byAisle[a] = [];
    });

    merged.forEach((item) => {
      const rounded = item.amount > 0 ? Math.round(item.amount * 10) / 10 : 0;
      byAisle[item.aisle].push({
        name: item.name,
        amount: rounded,
        unit: item.unit,
        aisle: item.aisle,
        dishes: Array.from(item.dishes),
      });
    });

    AISLE_ORDER.forEach((a) => {
      byAisle[a].sort((x, y) => x.name.localeCompare(y.name, "vi"));
    });

    const totalItems = AISLE_ORDER.reduce((sum, a) => sum + byAisle[a].length, 0);

    return {
      scope,
      days: targetDays,
      mealCount,
      totalItems,
      totalCostVnd,
      aisles: byAisle,
    };
  }

  /**
   * Xuất chuỗi văn bản gọn để bấm "Copy gửi Zalo / chồng đi chợ mua giúp".
   */
  function formatMarketListText(summary) {
    if (!summary || !summary.totalItems) return "Chưa có nguyên liệu nào trong danh sách đi chợ.";
    const title =
      summary.scope === "day" && summary.days.length === 1
        ? `🛒 ĐI CHỢ HÔM NAY (${summary.days[0]})`
        : `🛒 ĐI CHỢ CẢ TUẦN (${summary.mealCount} món)`;
    const lines = [title, `Dự kiến: ~${summary.totalCostVnd.toLocaleString("vi-VN")}đ`, ""];

    AISLE_ORDER.forEach((aisle) => {
      const items = summary.aisles[aisle] || [];
      if (!items.length) return;
      lines.push(`[${aisle}]`);
      items.forEach((it) => {
        const qty = it.amount > 0 ? `${it.amount} ${it.unit}`.trim() : "";
        lines.push(`☐ ${it.name}${qty ? ` — ${qty}` : ""}`);
      });
      lines.push("");
    });

    return lines.join("\n").trim();
  }

  /**
   * Tính điểm dùng chung nguyên liệu tươi giữa 2 món (hữu ích khi muốn mua 1 lần nấu 2 bữa).
   */
  function sharedIngredientScore(recipeA, recipeB) {
    const getFresh = (r) =>
      new Set(
        ((r && r.ingredients) || [])
          .filter((i) => inferAisle(i) === "Rau củ & Nấm" || inferAisle(i) === "Thịt & Cá")
          .map((i) => normKey(i.name))
      );
    const setA = getFresh(recipeA);
    const setB = getFresh(recipeB);
    let shared = 0;
    setA.forEach((k) => {
      if (setB.has(k)) shared++;
    });
    return shared;
  }

  const api = {
    AISLE_ORDER,
    inferAisle,
    buildMarketList,
    formatMarketListText,
    sharedIngredientScore,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.MarketShoppingHelper = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
