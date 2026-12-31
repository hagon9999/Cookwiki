/**
 * Bếp Wiki — Nhánh cấu hình thực đơn ăn uống có lợi cho sức khỏe
 *
 * Thiết kế gọn nhẹ dạng preset 1 chạm (không làm rối màn hình chính của các bà đi chợ):
 * - Chỉ bật khi người dùng muốn ưu tiên ăn thanh đạm, ít dầu mỡ, giữ dáng, giàu đạm hoặc tăng rau.
 * - Lưu cục bộ bằng `localStorage` (`bep_wiki_health_profile`).
 * - Chỉ mang tính gợi ý nấu ăn lành mạnh hằng ngày cho gia đình (không thay thế tư vấn dinh dưỡng/y khoa).
 */
(function (root) {
  "use strict";

  const HEALTH_STORAGE_KEY = "bep_wiki_health_profile";

  const HEALTH_PROFILES = {
    balanced: {
      id: "balanced",
      label: "Cân bằng gia đình",
      emoji: "🍽️",
      shortDesc: "Đủ món mặn, canh, rau xanh; linh hoạt cho cả nhà",
      maxCaloriesPerDish: 0,
      avoidFried: false,
      reduceSugarSalt: false,
      minVegPerDay: 1,
      limitRedMeat: false,
      preferMethods: ["canh", "xao", "kho", "hap", "luoc"],
    },
    light_low_cal: {
      id: "light_low_cal",
      label: "Nhẹ bụng / Giữ dáng",
      emoji: "🥗",
      shortDesc: "Ưu tiên món hấp, luộc, canh thanh; hạn chế chiên ngập dầu",
      maxCaloriesPerDish: 350,
      avoidFried: true,
      reduceSugarSalt: true,
      minVegPerDay: 2,
      limitRedMeat: true,
      preferMethods: ["hap", "luoc", "canh", "salad", "goi", "ap chao"],
    },
    low_oil_salt: {
      id: "low_oil_salt",
      label: "Ít dầu mỡ, nhạt vị",
      emoji: "🌿",
      shortDesc: "Giảm dầu chiên và gợi ý nêm giảm 30% mắm, muối, đường",
      maxCaloriesPerDish: 420,
      avoidFried: true,
      reduceSugarSalt: true,
      minVegPerDay: 2,
      limitRedMeat: true,
      preferMethods: ["hap", "luoc", "canh", "xao nhe", "ap chao"],
    },
    plant_forward: {
      id: "plant_forward",
      label: "Tăng rau / Thanh đạm",
      emoji: "🥬",
      shortDesc: "Ưu tiên rau củ, đậu hũ, nấm và cá; giảm thịt đỏ",
      maxCaloriesPerDish: 450,
      avoidFried: true,
      reduceSugarSalt: false,
      minVegPerDay: 2,
      limitRedMeat: true,
      preferMethods: ["chay", "canh", "hap", "salad", "xao"],
    },
    high_protein_active: {
      id: "high_protein_active",
      label: "Giàu đạm / Năng lượng",
      emoji: "💪",
      shortDesc: "Ưu tiên ức gà, cá, tôm, trứng, bò và đậu hũ",
      maxCaloriesPerDish: 650,
      avoidFried: false,
      reduceSugarSalt: false,
      minVegPerDay: 1,
      limitRedMeat: false,
      preferMethods: ["ap chao", "nuong", "hap", "luoc", "xao"],
    },
  };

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

  function isFriedDish(recipe) {
    const blob = norm(`${recipe.title || ""} ${recipe.category || ""}`);
    return /\b(chien|ran|gion|quay|lan bot|chien xu|chien gion)\b/.test(blob);
  }

  function isRedOrFattyMeat(recipe) {
    const blob = norm(`${recipe.title || ""} ${(recipe.ingredients || []).map((i) => i.name || "").join(" ")}`);
    return /\b(ba chi|gio heo|mo|lap xuong|thit quay|suon beo)\b/.test(blob);
  }

  function isVegOrSoup(recipe) {
    const blob = norm(`${recipe.title || ""} ${recipe.category || ""}`);
    return !!(recipe.isVeg || /\b(canh|rau|cai|salad|goi|hap|nam|dau hu|bi do|su su|su hao|kho qua)\b/.test(blob));
  }

  function isHighProtein(recipe) {
    const blob = norm(`${recipe.title || ""} ${(recipe.ingredients || []).map((i) => i.name || "").join(" ")}`);
    return /\b(uc ga|thit ga|ca|tom|muc|trung|thit bo|dau hu|dau)\b/.test(blob);
  }

  function createHealthConfig(profileId, overrides) {
    const base = HEALTH_PROFILES[profileId] || HEALTH_PROFILES.balanced;
    return Object.assign({}, base, overrides || {});
  }

  function loadHealthConfig() {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(HEALTH_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.id) {
            return createHealthConfig(parsed.id, parsed);
          }
        }
      }
    } catch (_) {}
    return createHealthConfig("balanced");
  }

  function saveHealthConfig(config) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(HEALTH_STORAGE_KEY, JSON.stringify(config));
      }
    } catch (_) {}
  }

  /**
   * Chấm điểm sức khỏe tương đối (0–100) + nhãn ngắn cho từng món theo cấu hình.
   */
  function scoreRecipeHealth(recipe, config) {
    const cfg = config || createHealthConfig("balanced");
    let score = 60;
    const tags = [];
    const blob = norm(`${recipe.title || ""} ${recipe.category || ""}`);

    const fried = isFriedDish(recipe);
    const fatty = isRedOrFattyMeat(recipe);
    const vegOrSoup = isVegOrSoup(recipe);
    const protein = isHighProtein(recipe);
    const cal = recipe.calories || 320;

    if (/\b(hap|luoc)\b/.test(blob)) {
      score += 20;
      tags.push("Hấp/Luộc");
    } else if (/\b(ap chao|salad|goi)\b/.test(blob)) {
      score += 15;
      tags.push("Ít dầu");
    } else if (/\b(canh)\b/.test(blob)) {
      score += 14;
      tags.push("Thanh nhẹ");
    }

    if (recipe.isVeg) {
      score += 12;
      tags.push("Thuần chay");
    } else if (vegOrSoup && !tags.includes("Thanh nhẹ")) {
      score += 8;
      tags.push("Nhiều rau");
    }

    if (protein) {
      if (cfg.id === "high_protein_active") score += 20;
      else score += 6;
      tags.push("Giàu đạm");
    }

    if (fried) {
      score -= cfg.avoidFried ? 35 : 10;
      tags.push("Chiên/Rán");
    }

    if (fatty && cfg.limitRedMeat) {
      score -= 18;
    }

    if (cfg.maxCaloriesPerDish > 0) {
      if (cal <= cfg.maxCaloriesPerDish) score += 10;
      else score -= 22;
    }

    score = Math.max(0, Math.min(100, score));
    return { score, tags: tags.slice(0, 3), isFried: fried, isFatty: fatty, isVegOrSoup: vegOrSoup };
  }

  /**
   * Lọc & sắp xếp danh sách món phù hợp với cấu hình sức khỏe.
   * Nếu lọc quá chặt làm kho món < 6 món, tự động nới nhẹ để lịch tuần vẫn đủ món.
   */
  function filterAndScoreHealthyRecipes(recipes, config) {
    const cfg = config || createHealthConfig("balanced");
    const strict = [];
    const relaxed = [];

    (recipes || []).forEach((r) => {
      if (!r || !r.title) return;
      const meta = scoreRecipeHealth(r, cfg);
      const item = Object.assign({}, r, { healthScore: meta.score, healthTags: meta.tags });
      relaxed.push(item);

      if (cfg.avoidFried && meta.isFried) return;
      if (cfg.maxCaloriesPerDish > 0 && (r.calories || 320) > cfg.maxCaloriesPerDish) return;
      if (cfg.limitRedMeat && meta.isFatty && cfg.id === "plant_forward") return;
      strict.push(item);
    });

    const usedFallback = strict.length < 6;
    const chosen = usedFallback ? relaxed : strict;
    chosen.sort((a, b) => b.healthScore - a.healthScore);

    return {
      profile: cfg.id,
      usedFallback,
      totalMatched: chosen.length,
      recipes: chosen,
    };
  }

  /**
   * Gợi ý điều chỉnh nhẹ khi nấu món theo cấu hình sức khỏe.
   */
  function getCookingAdjustmentNotes(recipe, config) {
    const cfg = config || createHealthConfig("balanced");
    const notes = [];
    if (!recipe) return notes;

    if (cfg.avoidFried && isFriedDish(recipe)) {
      notes.push("Gợi ý nấu nhẹ hơn: dùng nồi chiên không dầu hoặc áp chảo ít dầu thay cho chiên ngập dầu.");
    }
    if (cfg.reduceSugarSalt) {
      notes.push("Gợi ý nêm thanh: giảm khoảng 30% lượng nước mắm/muối và đường, tăng vị ngọt tự nhiên từ rau củ.");
    }
    if (cfg.limitRedMeat && isRedOrFattyMeat(recipe)) {
      notes.push("Gợi ý đổi đạm: có thể thay thịt ba chỉ bằng nạc vai ít mỡ, ức gà hoặc cá.");
    }
    if (cfg.id === "high_protein_active" && !isHighProtein(recipe)) {
      notes.push("Gợi ý tăng đạm: thêm 1–2 quả trứng luộc, đậu hũ hoặc ít ức gà/tôm.");
    }
    return notes;
  }

  /**
   * Tổng hợp nhanh độ lành mạnh của thực đơn 7 ngày.
   */
  function summarizeWeekHealth(weekPlan, recipes, config) {
    const cfg = config || createHealthConfig("balanced");
    const index = new Map();
    (recipes || []).forEach((r) => {
      if (r.id) index.set(r.id, r);
      if (r.title) index.set(r.title, r);
    });

    let totalMeals = 0;
    let totalCal = 0;
    let friedCount = 0;
    let vegOrSoupCount = 0;
    let totalScore = 0;

    Object.keys(weekPlan || {}).forEach((day) => {
      const dayObj = weekPlan[day] || {};
      ["Sáng", "Trưa", "Tối"].forEach((meal) => {
        (dayObj[meal] || []).forEach((entry) => {
          const id = typeof entry === "object" && entry ? entry.id || entry.title : entry;
          const r = index.get(id);
          if (!r) return;
          const meta = scoreRecipeHealth(r, cfg);
          totalMeals++;
          totalCal += r.calories || 300;
          totalScore += meta.score;
          if (meta.isFried) friedCount++;
          if (meta.isVegOrSoup) vegOrSoupCount++;
        });
      });
    });

    const avgCalories = totalMeals ? Math.round(totalCal / totalMeals) : 0;
    const avgScore = totalMeals ? Math.round(totalScore / totalMeals) : 0;

    let note = "Chưa có món trong tuần để đánh giá.";
    if (totalMeals > 0) {
      note =
        friedCount <= 2 && vegOrSoupCount >= Math.max(4, Math.floor(totalMeals * 0.35))
          ? `Khá cân bằng: có ${vegOrSoupCount} món canh/rau, chỉ ${friedCount} món chiên.`
          : `Nên thêm rau/canh hoặc giảm món chiên (hiện có ${vegOrSoupCount} món canh/rau, ${friedCount} món chiên).`;
    }

    return {
      profileLabel: cfg.label,
      totalMeals,
      avgCalories,
      friedCount,
      vegOrSoupCount,
      avgScore,
      note,
    };
  }

  const api = {
    HEALTH_STORAGE_KEY,
    HEALTH_PROFILES,
    createHealthConfig,
    loadHealthConfig,
    saveHealthConfig,
    scoreRecipeHealth,
    filterAndScoreHealthyRecipes,
    getCookingAdjustmentNotes,
    summarizeWeekHealth,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.HealthMealProfile = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
