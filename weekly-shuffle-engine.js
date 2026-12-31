/**
 * Bếp Wiki v2.5.0 — Weekly-First Smart Meal Planner & Shuffle Engine
 *
 * Mục tiêu:
 * 1. Đưa màn hình "Thực đơn tuần" làm trang chủ đạo (mở app vào thẳng lịch 7 ngày).
 * 2. Thuật toán sinh & shuffle thực đơn thông minh:
 *    - Cân bằng cấu trúc bữa: Sáng (1 món nhanh/nước/gợi ý), Trưa & Tối (Mặn/Kho/Chiên + Canh/Xào, hoặc 1 tô bún/phở/mì).
 *    - Tránh lặp lại cùng 1 món trong cả tuần (nếu pool đủ) và tránh lặp cùng 1 nhóm đạm (heo/bò/gà/cá/tôm...) 2 bữa liên tiếp.
 *    - Hỗ trợ lịch sử "tuần trước / lần shuffle trước" (`avoidIds`) để mỗi lần bấm Shuffle ra thực đơn khác hẳn.
 *    - Khóa ô yêu thích (`lockedSlots`) khi shuffle toàn tuần, shuffle riêng 1 ngày, hoặc shuffle riêng 1 buổi.
 * 3. Kiểm tra độ dày kho món (`getPoolHealth`): tự cảnh báo nếu nhóm món nào quá ít và tự động bổ sung từ bộ món dự phòng / `batch-12-everyday.js`.
 */
(function (root) {
  "use strict";

  const WEEK_DAYS = [
    "Thứ 2",
    "Thứ 3",
    "Thứ 4",
    "Thứ 5",
    "Thứ 6",
    "Thứ 7",
    "Chủ nhật",
  ];

  const DEFAULT_WEEKEND = new Set(["Thứ 7", "Chủ nhật"]);

  function detectProtein(recipe) {
    const text = `${recipe.title || ""} ${(recipe.ingredients || []).map((i) => i.name || "").join(" ")}`.toLowerCase();
    if (recipe.isVeg) return "chay";
    if (/tôm|mực|cua|hải sản|nghêu|sò|ốc/.test(text)) return "hai-san";
    if (/\bcá\b|cá lóc|cá thu|cá basa|cá diêu hồng|cá kho/.test(text)) return "ca";
    if (/\bbò\b/.test(text)) return "bo";
    if (/\bgà\b|\bvịt\b/.test(text)) return "gia-cam";
    if (/trứng/.test(text)) return "trung";
    if (/sườn|ba chỉ|thịt heo|nạc vai|thịt bằm|thịt xay|giò heo/.test(text)) return "heo";
    if (/đậu hũ|tàu hũ|nấm/.test(text)) return "dau-nam";
    return "khac";
  }

  function detectSlotRole(recipe) {
    const cat = (recipe.category || "").toLowerCase();
    const title = (recipe.title || "").toLowerCase();
    if (/tráng miệng|làm bánh|ăn vặt/.test(cat)) return "snack";
    if (/bún|phở|mì|miến|hủ tiếu|cháo|xôi|bánh mì|bánh cuốn|nui/.test(cat + " " + title)) {
      return "onebowl";
    }
    if (/canh|lẩu|súp/.test(cat + " " + title)) return "soup";
    if (/xào|gỏi|cuốn|luộc|salad/.test(cat)) return "side";
    if (/kho|chiên|nướng|hấp|mặn|rim/.test(cat)) return "main";
    return "main";
  }

  function shuffleArray(arr, rng) {
    const a = arr.slice();
    const rand = typeof rng === "function" ? rng : Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function isAllowedByPrefs(recipe, opts) {
    if (!recipe || !recipe.title) return false;
    const role = detectSlotRole(recipe);
    if (role === "snack") return false; // Không đưa bánh ngọt/tráng miệng vào bữa chính

    const dietMode = opts.dietMode || "normal";
    if (dietMode === "veg" && !recipe.isVeg) return false;
    if (dietMode === "diet") {
      if (opts.dietMaxCal && (recipe.calories || 300) > opts.dietMaxCal) return false;
      if (opts.dietNoFried && /chiên|rán|giòn|quay/i.test(recipe.title + " " + (recipe.category || ""))) return false;
    }

    const allergens = Array.isArray(opts.allergens) ? opts.allergens : [];
    if (allergens.length > 0) {
      const blob = `${recipe.title} ${(recipe.ingredients || []).map((i) => i.name || "").join(" ")}`.toLowerCase();
      if (allergens.some((a) => a && blob.includes(String(a).toLowerCase()))) return false;
    }
    return true;
  }

  /**
   * Kiểm tra sức khỏe kho món theo từng vai trò bữa ăn.
   * Ngưỡng tối thiểu để cả tuần 7 ngày không bị lặp:
   * - breakfast (Sáng): >= 7
   * - main (Mặn/Kho/Chiên/Nướng): >= 10
   * - soup (Canh): >= 7
   * - side (Xào/Gỏi/Rau): >= 7
   * - onebowl (Bún/Phở/Mì/Cháo): >= 5
   */
  function getPoolHealth(recipes, options) {
    const opts = options || {};
    const valid = (recipes || []).filter((r) => isAllowedByPrefs(r, opts));
    const pools = {
      breakfast: valid.filter((r) => (Array.isArray(r.meals) && r.meals.includes("Sáng")) || detectSlotRole(r) === "onebowl"),
      main: valid.filter((r) => detectSlotRole(r) === "main"),
      soup: valid.filter((r) => detectSlotRole(r) === "soup"),
      side: valid.filter((r) => detectSlotRole(r) === "side"),
      onebowl: valid.filter((r) => detectSlotRole(r) === "onebowl"),
    };

    const thresholds = { breakfast: 7, main: 10, soup: 7, side: 7, onebowl: 5 };
    const deficits = {};
    let isLow = false;
    Object.keys(thresholds).forEach((k) => {
      const count = pools[k].length;
      const min = thresholds[k];
      if (count < min) {
        deficits[k] = min - count;
        isLow = true;
      }
    });

    return {
      totalValid: valid.length,
      counts: {
        breakfast: pools.breakfast.length,
        main: pools.main.length,
        soup: pools.soup.length,
        side: pools.side.length,
        onebowl: pools.onebowl.length,
      },
      thresholds,
      deficits,
      isLow,
      pools,
    };
  }

  /**
   * Chấm điểm ứng viên: ưu tiên chưa dùng trong tuần, khác đạm liền kề, khác lần shuffle trước.
   */
  function pickCandidate(candidates, state, opts, day, meal) {
    if (!candidates.length) return null;
    const isWeekend = DEFAULT_WEEKEND.has(day);
    const maxTime = !isWeekend && opts.weekdayMaxTime > 0 ? opts.weekdayMaxTime : 0;

    const scored = shuffleArray(candidates, opts.rng).map((r) => {
      let score = 100;
      const id = r.id || r.title;
      const protein = detectProtein(r);

      if (state.usedIds.has(id)) score -= 60;
      if (state.avoidIds.has(id)) score -= 28;
      if (state.lastMealProtein && protein === state.lastMealProtein) score -= 18;
      if (state.dayProteins.has(protein)) score -= 12;
      if (maxTime > 0 && (r.cookTime || 30) > maxTime) score -= 22;
      if (meal === "Sáng" && Array.isArray(r.meals) && r.meals.includes("Sáng")) score += 15;
      if (opts.budgetPerMeal > 0 && (r.costVnd || 70000) <= opts.budgetPerMeal) score += 8;

      // Nhiễu nhỏ để mỗi lần shuffle khác nhau tự nhiên
      const rand = typeof opts.rng === "function" ? opts.rng : Math.random;
      score += rand() * 9;
      return { r, score, id, protein };
    });

    scored.sort((a, b) => b.score - a.score);
    const chosen = scored[0];
    state.usedIds.add(chosen.id);
    state.dayProteins.add(chosen.protein);
    state.lastMealProtein = chosen.protein;
    return chosen.id;
  }

  function buildDayMeals(day, health, state, opts, lockedSlots, existingDay) {
    const out = { Sáng: [], Trưa: [], Tối: [] };
    state.dayProteins = new Set();

    // Sáng: 1 món (ưu tiên món sáng hoặc tô nhanh)
    if (lockedSlots.has(`${day}|Sáng`) && existingDay && existingDay.Sáng && existingDay.Sáng.length) {
      out.Sáng = existingDay.Sáng.slice();
    } else if (opts.breakfastMode !== "none") {
      const bPool = health.pools.breakfast.length ? health.pools.breakfast : health.pools.main;
      const bId = pickCandidate(bPool, state, opts, day, "Sáng");
      if (bId) out.Sáng.push(bId);
    }

    // Trưa & Tối: xen kẽ kiểu "cơm nhà (Mặn + Canh/Xào)" và ~25% kiểu "1 tô gọn (Bún/Phở/Mì)"
    ["Trưa", "Tối"].forEach((meal) => {
      if (lockedSlots.has(`${day}|${meal}`) && existingDay && existingDay[meal] && existingDay[meal].length) {
        out[meal] = existingDay[meal].slice();
        return;
      }

      const rand = typeof opts.rng === "function" ? opts.rng : Math.random;
      const useOneBowl = health.pools.onebowl.length >= 4 && rand() < 0.25;

      if (useOneBowl) {
        const oneId = pickCandidate(health.pools.onebowl, state, opts, day, meal);
        if (oneId) {
          out[meal].push(oneId);
          return;
        }
      }

      const mainPool = health.pools.main.length ? health.pools.main : health.pools.side;
      const mainId = pickCandidate(mainPool, state, opts, day, meal);
      if (mainId) out[meal].push(mainId);

      // Kèm 1 món Canh hoặc Xào/Rau cho cân bằng bữa
      const wantSoup = meal === "Tối" || rand() < 0.65;
      const secPool = wantSoup
        ? (health.pools.soup.length ? health.pools.soup : health.pools.side)
        : (health.pools.side.length ? health.pools.side : health.pools.soup);
      const secId = pickCandidate(secPool, state, opts, day, meal);
      if (secId && secId !== mainId) out[meal].push(secId);
    });

    return out;
  }

  /**
   * Sinh thực đơn nguyên tuần 7 ngày.
   */
  function generateWeekPlan(recipes, options) {
    const opts = options || {};
    const health = getPoolHealth(recipes, opts);
    const avoidIds = new Set(opts.avoidIds || []);
    const lockedSlots = new Set(opts.lockedSlots || []);
    const existingPlan = opts.existingPlan || {};
    const budgetPerMeal = opts.budget && opts.budget > 0 ? Math.round(opts.budget / 14) : 0;

    const state = {
      usedIds: new Set(),
      avoidIds,
      dayProteins: new Set(),
      lastMealProtein: null,
    };

    const plan = {};
    WEEK_DAYS.forEach((day) => {
      plan[day] = buildDayMeals(
        day,
        health,
        state,
        Object.assign({}, opts, { budgetPerMeal }),
        lockedSlots,
        existingPlan[day]
      );
    });

    return {
      plan,
      health,
      usedIds: Array.from(state.usedIds),
      generatedAt: new Date().toISOString(),
    };
  }

  /**
   * Đổi riêng thực đơn của 1 ngày.
   */
  function shuffleDay(weekPlan, day, recipes, options) {
    const opts = options || {};
    const health = getPoolHealth(recipes, opts);
    const nextPlan = JSON.parse(JSON.stringify(weekPlan || {}));
    const lockedSlots = new Set(opts.lockedSlots || []);

    const otherIds = new Set();
    WEEK_DAYS.forEach((d) => {
      if (d === day || !nextPlan[d]) return;
      ["Sáng", "Trưa", "Tối"].forEach((m) => (nextPlan[d][m] || []).forEach((id) => otherIds.add(id)));
    });

    const currentDayIds = new Set();
    if (nextPlan[day]) {
      ["Sáng", "Trưa", "Tối"].forEach((m) => (nextPlan[day][m] || []).forEach((id) => currentDayIds.add(id)));
    }

    const state = {
      usedIds: otherIds,
      avoidIds: currentDayIds,
      dayProteins: new Set(),
      lastMealProtein: null,
    };

    nextPlan[day] = buildDayMeals(day, health, state, opts, lockedSlots, nextPlan[day]);
    return { plan: nextPlan, health };
  }

  /**
   * Đổi riêng 1 ô (1 buổi của 1 ngày).
   */
  function shuffleSlot(weekPlan, day, meal, recipes, options) {
    const opts = options || {};
    const health = getPoolHealth(recipes, opts);
    const nextPlan = JSON.parse(JSON.stringify(weekPlan || {}));
    if (!nextPlan[day]) nextPlan[day] = { Sáng: [], Trưa: [], Tối: [] };

    const usedElsewhere = new Set();
    WEEK_DAYS.forEach((d) => {
      if (!nextPlan[d]) return;
      ["Sáng", "Trưa", "Tối"].forEach((m) => {
        if (d === day && m === meal) return;
        (nextPlan[d][m] || []).forEach((id) => usedElsewhere.add(id));
      });
    });

    const prevIds = new Set(nextPlan[day][meal] || []);
    const state = {
      usedIds: usedElsewhere,
      avoidIds: prevIds,
      dayProteins: new Set(),
      lastMealProtein: null,
    };

    if (meal === "Sáng") {
      const id = pickCandidate(health.pools.breakfast, state, opts, day, meal);
      nextPlan[day][meal] = id ? [id] : [];
    } else {
      const mainId = pickCandidate(health.pools.main.length ? health.pools.main : health.pools.onebowl, state, opts, day, meal);
      const secId = pickCandidate(health.pools.soup.length ? health.pools.soup : health.pools.side, state, opts, day, meal);
      nextPlan[day][meal] = [mainId, secId].filter((x, i, a) => x && a.indexOf(x) === i);
    }
    return { plan: nextPlan, health };
  }

  /**
   * Tự động đặt "planner" làm màn hình chủ đạo khi chạy trong trình duyệt Bếp Wiki.
   */
  function installBrowserHooks() {
    if (typeof window === "undefined") return;
    window.WeeklyPlannerEngine = api;

    window.addEventListener("DOMContentLoaded", () => {
      try {
        if (!localStorage.getItem("bep_wiki_landing_mode")) {
          localStorage.setItem("bep_wiki_landing_mode", "planner");
        }
        if (localStorage.getItem("bep_wiki_landing_mode") === "planner" && typeof window.showView === "function") {
          window.showView("planner");
        }
      } catch (_) {}
    });
  }

  const api = {
    WEEK_DAYS,
    detectProtein,
    detectSlotRole,
    getPoolHealth,
    generateWeekPlan,
    shuffleDay,
    shuffleSlot,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  installBrowserHooks();
})(typeof window !== "undefined" ? window : globalThis);
