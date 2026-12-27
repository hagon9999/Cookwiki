// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 4/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Vịt om sấu Hà Nội", category: "Canh", emoji: "🍲", cookTime: 60, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 155000, calories: 410, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng vừa", amount: 850, unit: "g", aisle: "Thịt & Cá" },
      { name: "Quả sấu xanh (hoặc sấu đông lạnh)", amount: 8, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Khoai sọ gọt vỏ & nước dừa tươi", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả, gừng, hành tỏi, ngò gai & rau ngổ", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chà sạch vịt với muối gừng rượu, ướp sả gừng tỏi băm và nước mắm 20 phút.", voiceText: "Bước 1. Sơ chế sạch và ướp vịt 20 phút.", timerSeconds: 1200 },
      { text: "Xào săn vịt, đổ nước dừa tươi và sấu vào om lửa nhỏ 30 phút cho mềm và ra vị chua thanh.", voiceText: "Bước 2. Om vịt với sấu và nước dừa 30 phút.", timerSeconds: 1800 },
      { text: "Thả khoai sọ vào nấu thêm 12 phút cho chín bùi, dầm nhẹ sấu rồi thêm rau ngổ dùng kèm bún tươi.", voiceText: "Bước 3. Nấu khoai sọ chín bùi và thêm rau ngổ.", timerSeconds: 720 }
    ]
  },
  {
    title: "Giả cầy chân giò miền Bắc", category: "Kho", emoji: "🍖", cookTime: 65, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 440, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt chân giò heo thui vàng", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Riềng xay, sả băm & nghệ tươi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mẻ lọc & mắm tôm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp chân giò đã thui chặt miếng với riềng, sả, mẻ, mắm tôm và chút nghệ trong 30 phút.", voiceText: "Bước 1. Ướp chân giò với riềng mẻ mắm tôm.", timerSeconds: 1800 },
      { text: "Xào săn thịt trên lửa vừa 5 phút rồi đổ nước ấm xâm xấp nấu nhỏ lửa 40 phút cho mềm sánh.", voiceText: "Bước 2. Nấu giả cầy lửa nhỏ 40 phút.", timerSeconds: 2400 },
      { text: "Nêm vừa miệng, dùng nóng cùng bún tươi hoặc cơm trắng.", voiceText: "Bước 3. Hoàn thành món giả cầy thơm lừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nem rán Hà Nội", category: "Chiên/Nướng", emoji: "🥢", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 125000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai bằm", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Miến dong, mộc nhĩ, nấm hương & cà rốt", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà & bánh đa nem", amount: 1, unit: "xấp", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn đều thịt bằm, miến ngâm cắt nhỏ, mộc nhĩ, nấm hương, cà rốt bào, giá đỗ và trứng gà.", voiceText: "Bước 1. Trộn nhân nem rán đầy đủ.", timerSeconds: 480 },
      { text: "Cuốn nem tròn đều vừa tay với bánh đa nem.", voiceText: "Bước 2. Cuốn nem gọn đều tay.", timerSeconds: 600 },
      { text: "Chiên nem ngập dầu lửa vừa 12 phút đến khi vàng giòn rụm, cắt miếng ăn kèm nước mắm chua ngọt.", voiceText: "Bước 3. Chiên nem vàng giòn trong 12 phút.", timerSeconds: 720 }
    ]
  },
  {
    title: "Đậu phụ nhồi thịt sốt cà chua", category: "Gia đình", emoji: "🍅", cookTime: 35, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 85000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ trắng miếng dày", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Thịt nạc vai bằm & mộc nhĩ băm", amount: 280, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín & hành lá", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Khoét nhẹ giữa bìa đậu, trộn phần đậu bóp nhuyễn với thịt bằm, mộc nhĩ, hành lá và gia vị rồi nhồi lại.", voiceText: "Bước 1. Nhồi thịt bằm vào giữa bìa đậu phụ.", timerSeconds: 480 },
      { text: "Rán sơ đậu phụ mặt có thịt trước rồi trở đều vàng hai mặt.", voiceText: "Bước 2. Rán vàng sơ đậu phụ nhồi thịt.", timerSeconds: 480 },
      { text: "Xào mềm cà chua tạo xốt đỏ, thả đậu phụ vào om nhỏ lửa 10 phút rồi rắc hành lá.", voiceText: "Bước 3. Sốt cà chua thấm đều đậu phụ.", timerSeconds: 600 }
    ]
  },
  {
    title: "Gà rang gừng miền Bắc", category: "Xào", emoji: "🍗", cookTime: 30, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 118000, calories: 335, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng nhỏ", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi mỏng", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm ngon, hành lá & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với nước mắm, chút đường và hành tím băm 15 phút.", voiceText: "Bước 1. Ướp thịt gà với nước mắm 15 phút.", timerSeconds: 900 },
      { text: "Xào săn gà trên lửa vừa rồi cho gừng thái sợi vào rang chung 15 phút cho thịt săn xém thơm.", voiceText: "Bước 2. Rang gà với gừng tươi 15 phút.", timerSeconds: 900 },
      { text: "Rắc hành lá và tiêu xay rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Rắc hành lá và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá quả nướng riềng mẻ", category: "Chiên/Nướng", emoji: "🐟", cookTime: 40, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 290, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá quả (cá lóc) phi lê hoặc nguyên con", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Riềng xay, nghệ, mẻ lọc & mắm tôm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thì là, hành lá & bún tươi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá quả với riềng, nghệ, mẻ lọc và chút mắm tôm (hoặc nước mắm) 25 phút.", voiceText: "Bước 1. Ướp cá quả với riềng mẻ 25 phút.", timerSeconds: 1500 },
      { text: "Nướng cá ở 195°C trong 18 phút đến khi bề mặt xém vàng dậy mùi thơm.", voiceText: "Bước 2. Nướng cá vàng thơm 18 phút.", timerSeconds: 1080 },
      { text: "Rắc thì là hành lá phi dầu nóng, ăn kèm bún tươi và rau sống.", voiceText: "Bước 3. Rắc thì là và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh mướp đắng nhồi thịt miền Bắc", category: "Canh", emoji: "🥒", cookTime: 35, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 88000, calories: 210, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mướp đắng (khổ qua) cắt khúc bỏ ruột", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Thịt nạc vai bằm & mộc nhĩ", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, rau mùi & tiêu", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trộn thịt bằm với mộc nhĩ băm nhỏ, hành lá, nước mắm và tiêu rồi nhồi chặt vào khúc mướp đắng.", voiceText: "Bước 1. Nhồi thịt vào khúc mướp đắng.", timerSeconds: 420 },
      { text: "Đun sôi nước dùng, thả mướp đắng vào nấu lửa nhỏ 20 phút và vớt bọt.", voiceText: "Bước 2. Ninh mềm mướp đắng 20 phút.", timerSeconds: 1200 },
      { text: "Nêm vừa miệng, thêm hành mùi và tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và múc canh ra tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào cần tỏi miền Bắc", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 138000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cần tây & tỏi tây (tỏi ta) cắt khúc", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua & tỏi băm", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, nước mắm, tiêu và chút dầu ăn 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào nhanh thịt bò trên lửa lớn cho tái rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò lửa lớn.", timerSeconds: 120 },
      { text: "Xào cần tây, tỏi tây và cà chua chín tới rồi trộn bò lại đảo đều 30 giây.", voiceText: "Bước 3. Trộn bò với cần tỏi rồi tắt bếp.", timerSeconds: 180 }
    ]
  },
  {
    title: "Miến xào cua bể", category: "Xào", emoji: "🦀", cookTime: 30, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 185000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt cua bể gỡ sẵn", amount: 220, unit: "g", aisle: "Thịt & Cá" },
      { name: "Miến dong ngâm mềm", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nấm hương, cà rốt, giá đỗ & hành lá", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần nhanh miến dong rồi trộn chút dầu ăn cho sợi tơi không dính.", voiceText: "Bước 1. Chần và trộn dầu cho miến tơi.", timerSeconds: 240 },
      { text: "Phi thơm hành khô, xào săn thịt cua bể với tiêu và chút nước mắm rồi để riêng.", voiceText: "Bước 2. Xào thơm thịt cua bể.", timerSeconds: 240 },
      { text: "Xào nấm hương, cà rốt, giá đỗ rồi cho miến và thịt cua vào đảo đều trên lửa vừa.", voiceText: "Bước 3. Xào miến đều tay với thịt cua.", timerSeconds: 360 }
    ]
  },
  {
    title: "Canh cải thảo nấu tôm nõn", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 75000, calories: 135, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải thảo cắt khúc vừa ăn", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm nõn tươi băm sơ", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi & hành lá", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn tôm nõn với chút nước mắm và tiêu.", voiceText: "Bước 1. Xào thơm tôm nõn.", timerSeconds: 180 },
      { text: "Đổ nước đun sôi, thả cải thảo vào nấu thêm 4 phút cho ngọt mềm.", voiceText: "Bước 2. Nấu cải thảo chín mềm.", timerSeconds: 240 },
      { text: "Thêm gừng sợi, hành lá rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm gừng sợi và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu phụ xào măng tươi chay", category: "Chay", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 48000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ chiên cắt thanh", amount: 3, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Măng tươi luộc kỹ thái sợi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, thì là & nước tương", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào săn măng tươi trên lửa vừa với chút muối và hạt nêm chay.", voiceText: "Bước 1. Xào săn măng tươi.", timerSeconds: 300 },
      { text: "Cho đậu phụ vào đảo chung 4 phút, nêm nước tương và chút tiêu.", voiceText: "Bước 2. Đảo đều đậu phụ với măng.", timerSeconds: 240 },
      { text: "Thêm hành lá và thì là rồi tắt bếp.", voiceText: "Bước 3. Thêm hành thì là và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè sen long nhãn Hà Nội", category: "Tráng miệng", emoji: "🍨", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: true,
    costVnd: 95000, calories: 225, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Hạt sen tươi bỏ tâm sen", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nhãn lồng tươi bóc vỏ tách hạt", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đường phèn & nước lọc", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh hạt sen tươi với lửa nhỏ 25 phút cho chín mềm mà không nát.", voiceText: "Bước 1. Ninh mềm hạt sen trong 25 phút.", timerSeconds: 1500 },
      { text: "Nêm đường phèn vào nước sen cho vị ngọt thanh mát rồi vớt hạt sen để nguội.", voiceText: "Bước 2. Nêm đường phèn ngọt thanh.", timerSeconds: 300 },
      { text: "Lồng từng hạt sen vào cùi nhãn, xếp ra chén chan nước đường sen mát lạnh.", voiceText: "Bước 3. Lồng sen vào nhãn và chan nước chè.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bún hến Huế", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 75000, calories: 330, spicy: 2, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Thịt hến tươi đãi sạch", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi sợi nhỏ", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tóp mỡ, đậu phộng rang, khế, bắp chuối & mắm ruốc", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tỏi, xào thịt hến với dầu điều và chút mắm ruốc Huế cay thơm.", voiceText: "Bước 1. Xào thịt hến đậm vị.", timerSeconds: 360 },
      { text: "Đun nóng nước luộc hến với gừng đập dập để chan riêng.", voiceText: "Bước 2. Hâm nóng nước luộc hến.", timerSeconds: 300 },
      { text: "Xếp bún, rau thơm bắp chuối, khế, hến xào, tóp mỡ đậu phộng rồi chan ít nước hến nóng.", voiceText: "Bước 3. Trình bày tô bún hến Huế.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh canh cá lóc Quảng Bình", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 45, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 390, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc đồng làm sạch", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi bánh canh bột gạo", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ nén, hành lá, ngò & ớt bột", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín cá lóc gỡ lấy thịt, giữ phần xương giã lọc lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Luộc cá lóc và gỡ thịt.", timerSeconds: 900 },
      { text: "Phi thơm củ nén với dầu điều, xào săn thịt cá lóc với nước mắm và tiêu.", voiceText: "Bước 2. Xào thơm thịt cá lóc với củ nén.", timerSeconds: 360 },
      { text: "Nấu chín sợi bánh canh trong nước dùng, xếp cá xào lên trên và rắc hành ngò.", voiceText: "Bước 3. Nấu bánh canh và xếp thịt cá.", timerSeconds: 600 }
    ]
  },
  {
    title: "Gà xáo sả nghệ Nghệ An", category: "Canh", emoji: "🍗", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 125000, calories: 345, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Củ nén, nghệ tươi & sả cây", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, hành lá & nước mắm ngon", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp gà với củ nén giã, nghệ tươi, nước mắm và tiêu 20 phút.", voiceText: "Bước 1. Ướp gà với củ nén và nghệ.", timerSeconds: 1200 },
      { text: "Xào săn gà với sả đập dập rồi đổ nước xâm xấp đun nhỏ lửa 20 phút.", voiceText: "Bước 2. Nấu gà xáo lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Thêm rau răm hành lá rồi dùng nóng kèm bánh mướt hoặc cơm.", voiceText: "Bước 3. Thêm rau răm và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá nục kho măng tươi miền Trung", category: "Kho", emoji: "🐟", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 88000, calories: 280, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá nục tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng tươi luộc kỹ cắt khúc", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ớt hiểm, hành tím, nước mắm & tiêu", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá nục với nước mắm, đường thắng nước màu, hành tím và ớt 15 phút.", voiceText: "Bước 1. Ướp cá nục 15 phút.", timerSeconds: 900 },
      { text: "Xếp măng tươi dưới đáy nồi, đặt cá lên trên rồi đổ nước xâm xấp kho lửa nhỏ 25 phút.", voiceText: "Bước 2. Kho cá nục với măng 25 phút.", timerSeconds: 1500 },
      { text: "Nước kho sánh lại thì rắc hành lá và tiêu xay.", voiceText: "Bước 3. Hoàn thành cá nục kho măng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm chua Huế cuốn thịt luộc", category: "Gỏi/Cuốn", emoji: "🦐", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 295, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ luộc thái mỏng", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tôm chua Huế làm sẵn", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Khế chua, chuối chát, dưa leo, bún & rau sống", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín thịt ba chỉ với gừng hành rồi ngâm nước lạnh thái mỏng.", voiceText: "Bước 1. Luộc và thái mỏng thịt ba chỉ.", timerSeconds: 900 },
      { text: "Cắt lát mỏng khế chua, chuối chát và dưa leo.", voiceText: "Bước 2. Sơ chế khế và chuối chát.", timerSeconds: 300 },
      { text: "Xếp rau sống, thịt luộc, tôm chua và khế lên bánh tráng cuộn tròn thưởng thức.", voiceText: "Bước 3. Cuốn thịt luộc với tôm chua Huế.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh bèo nhân ướt tôm chấy", category: "Gia đình", emoji: "🥣", cookTime: 40, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 85000, calories: 260, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bột gạo tẻ pha chút bột năng", amount: 220, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi xay nhuyễn làm tôm chấy", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Da heo chiên giòn & mỡ hành", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rim tôm xay trên lửa nhỏ cho khô tơi vàng cam làm tôm chấy thơm ngọt.", voiceText: "Bước 1. Làm tôm chấy vàng tơi.", timerSeconds: 600 },
      { text: "Múc bột vào từng chén nhỏ đã thoa dầu, hấp cách thủy 8 phút cho chín lõm ở giữa.", voiceText: "Bước 2. Hấp chín bánh bèo trong 8 phút.", timerSeconds: 480 },
      { text: "Rắc tôm chấy, da heo giòn và mỡ hành, chan nước mắm ngọt ớt.", voiceText: "Bước 3. Trang trí tôm chấy và chan nước mắm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả ram tôm đất Bình Định", category: "Chiên/Nướng", emoji: "🥢", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 360, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm đất nhỏ bóc vỏ chừa đuôi", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ heo băm nhỏ", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng gạo mỏng Bình Định", amount: 1, unit: "xấp", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp tôm đất và thịt ba chỉ với hành tím, tiêu và chút nước mắm 10 phút.", voiceText: "Bước 1. Ướp tôm đất và thịt ba chỉ.", timerSeconds: 600 },
      { text: "Cuốn từng con tôm cùng chút thịt thành cuốn nhỏ gọn bằng ngón tay.", voiceText: "Bước 2. Cuốn chả ram tôm đất.", timerSeconds: 600 },
      { text: "Chiên ngập dầu lửa vừa 10 phút cho vàng giòn rụm, cuốn rau sống chấm nước mắm chua ngọt.", voiceText: "Bước 3. Chiên giòn rụm chả ram.", timerSeconds: 600 }
    ]
  },
  {
    title: "Bò nướng lá lốt miền Trung", category: "Chiên/Nướng", emoji: "🥩", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 320, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò bằm & chút mỡ heo bằm", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá lốt tươi bản to", amount: 25, unit: "lá", aisle: "Rau củ & Nấm" },
      { name: "Sả băm, tỏi, ngũ vị hương & đậu phộng rang", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn thịt bò bằm với mỡ heo, sả tỏi, chút ngũ vị hương và nước mắm 15 phút.", voiceText: "Bước 1. Trộn nhân bò nướng lá lốt.", timerSeconds: 900 },
      { text: "Cuốn chặt thịt vào lá lốt rồi xiên que nướng.", voiceText: "Bước 2. Cuốn lá lốt và xiên que.", timerSeconds: 360 },
      { text: "Nướng 10 phút đến khi lá thơm xém, rắc mỡ hành đậu phộng ăn kèm bún.", voiceText: "Bước 3. Nướng chín thơm bò lá lốt.", timerSeconds: 600 }
    ]
  },
  {
    title: "Canh chua cá nục dứa cà", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 78000, calories: 205, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá nục tươi làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa (thơm) & cà chua", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò gai & ớt xanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ dứa và cà chua với hành tím cho ra màu đẹp rồi đổ nước đun sôi.", voiceText: "Bước 1. Xào dứa cà chua nấu nước canh.", timerSeconds: 300 },
      { text: "Thả cá nục vào nấu chín 10 phút, vớt bọt và nêm vừa vị chua mặn ngọt.", voiceText: "Bước 2. Nấu chín cá nục trong 10 phút.", timerSeconds: 600 },
      { text: "Thêm hành ngò và ớt xanh rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm hành ngò và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mực cơm rim nước mắm gừng", category: "Kho", emoji: "🦑", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 240, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực cơm tươi làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi & tỏi băm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm ngon, đường & ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ mực cơm 1 phút cho ráo nước rồi để riêng.", voiceText: "Bước 1. Chần sơ mực cơm.", timerSeconds: 60 },
      { text: "Phi thơm gừng sợi và tỏi băm, cho nước mắm đường vào đun sôi kẹo.", voiceText: "Bước 2. Làm xốt nước mắm gừng kẹo.", timerSeconds: 240 },
      { text: "Trút mực cơm vào đảo lửa vừa 5 phút cho thấm bóng đẹp rồi tắt bếp.", voiceText: "Bước 3. Rim mực cơm thấm đều xốt.", timerSeconds: 300 }
    ]
  },
  {
    title: "Mít kho tộ chay miền Trung", category: "Chay", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 45000, calories: 185, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mít non cắt miếng vuông", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu điều & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Sả băm, tiêu & ớt hiểm", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên sơ mít non cho săn bề mặt để kho không bị nát.", voiceText: "Bước 1. Chiên sơ mít non.", timerSeconds: 360 },
      { text: "Phi thơm sả ớt với dầu điều, cho mít và nước tương đường vào kho nhỏ lửa 15 phút.", voiceText: "Bước 2. Kho mít non lửa nhỏ 15 phút.", timerSeconds: 900 },
      { text: "Rắc tiêu xay và dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành mít kho tộ chay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè đậu xanh đánh Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 42000, calories: 240, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu xanh cà vỏ ngâm mềm", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường trắng, lá dứa & chút muối", amount: 130, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa & gừng sợi", amount: 150, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu mềm nhừ đậu xanh với lá dứa khoảng 25 phút.", voiceText: "Bước 1. Nấu nhừ đậu xanh 25 phút.", timerSeconds: 1500 },
      { text: "Đánh tơi mịn đậu xanh cùng đường và chút muối trên lửa nhỏ đến khi sánh mượt.", voiceText: "Bước 2. Đánh mịn đậu xanh với đường.", timerSeconds: 480 },
      { text: "Múc ra chén rưới nước cốt dừa và vài sợi gừng ấm.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Bún thịt nướng chả giò Sài Gòn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 520, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc dăm thái mỏng", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chả giò chiên giòn", amount: 6, unit: "cuốn", aisle: "Thịt & Cá" },
      { name: "Bún tươi, đồ chua, rau sống & đậu phộng rang", amount: 700, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt heo với sả tỏi băm, nước mắm, mật ong, dầu điều 20 phút.", voiceText: "Bước 1. Ướp thịt nướng sả mật ong.", timerSeconds: 1200 },
      { text: "Nướng thịt ở 190°C khoảng 12 phút cho cháy cạnh thơm, chiên giòn chả giò.", voiceText: "Bước 2. Nướng thịt và chiên chả giò.", timerSeconds: 720 },
      { text: "Xếp bún, rau sống, thịt nướng, chả giò, đồ chua, mỡ hành đậu phộng rồi chan nước mắm chua ngọt.", voiceText: "Bước 3. Trình bày tô bún thịt nướng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh mì ốp la xíu mại Sài Gòn", category: "Gia đình", emoji: "🍳", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 85000, calories: 450, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Thịt heo bằm & củ sắn băm nhỏ", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà tươi", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Cà chua chín & bánh mì giòn", amount: 3, unit: "ổ", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn thịt bằm với củ sắn, hành tím, gia vị vo thành viên xíu mại tròn.", voiceText: "Bước 1. Vo viên xíu mại thịt củ sắn.", timerSeconds: 300 },
      { text: "Nấu xốt cà chua sánh rồi thả xíu mại vào rim chín mềm 12 phút.", voiceText: "Bước 2. Nấu xíu mại trong xốt cà chua.", timerSeconds: 720 },
      { text: "Ốp la trứng vừa chín tới trên chảo gang, chan xíu mại và ăn nóng kèm bánh mì.", voiceText: "Bước 3. Dọn kèm trứng ốp la và bánh mì.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm sườn bì chả trứng ốp", category: "Chiên/Nướng", emoji: "🍖", cookTime: 45, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 130000, calories: 610, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Sườn cốt lết heo đập mềm", amount: 4, unit: "miếng", aisle: "Thịt & Cá" },
      { name: "Trứng gà, bì thính & chả trứng hấp", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cơm tấm nóng, mỡ hành & đồ chua", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp sườn cốt lết với sả, tỏi, mật ong, nước mắm và sữa đặc 25 phút.", voiceText: "Bước 1. Ướp sườn cốt lết đậm vị.", timerSeconds: 1500 },
      { text: "Nướng sườn ở 190°C khoảng 14 phút đến khi vàng bóng xém cạnh.", voiceText: "Bước 2. Nướng sườn cốt lết vàng thơm.", timerSeconds: 840 },
      { text: "Chiên trứng ốp la, xếp ra đĩa cơm tấm cùng bì, chả, sườn, mỡ hành và chan nước mắm.", voiceText: "Bước 3. Trình bày đĩa cơm sườn bì chả.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá bống mú hấp xì dầu", category: "Gia đình", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 185000, calories: 245, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá bống mú tươi làm sạch", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi, hành lá & hành tây", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương (xì dầu), dầu hào & dầu mè", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Khứa nhẹ thân cá, nhét vài lát gừng và gốc hành vào bụng cá.", voiceText: "Bước 1. Sơ chế cá với gừng và gốc hành.", timerSeconds: 240 },
      { text: "Hấp cách thủy cá 15 phút cho thịt chín trắng ngọt.", voiceText: "Bước 2. Hấp cá bống mú trong 15 phút.", timerSeconds: 900 },
      { text: "Rưới xốt xì dầu nóng, xếp hành gừng thái chỉ lên rồi dội chút dầu nóng cho dậy mùi.", voiceText: "Bước 3. Rưới xốt xì dầu và dầu nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm rim nước dừa Nam Bộ", category: "Kho", emoji: "🦐", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm sú tươi cắt bớt râu", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi băm, nước mắm, đường & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi, xào nhanh tôm cho săn chuyển màu đỏ cam.", voiceText: "Bước 1. Xào săn tôm với tỏi.", timerSeconds: 240 },
      { text: "Đổ nước dừa tươi, nước mắm và chút đường vào rim lửa vừa 10 phút cho nước sánh bóng.", voiceText: "Bước 2. Rim tôm với nước dừa tươi.", timerSeconds: 600 },
      { text: "Rắc hành lá và tiêu xay rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành tôm rim nước dừa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh cải bẹ xanh nấu tôm", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 75000, calories: 130, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải bẹ xanh rửa sạch cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm tươi bóc vỏ băm dập", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi & hành tím", amount: 25, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn tôm tươi với chút nước mắm.", voiceText: "Bước 1. Xào thơm tôm tươi.", timerSeconds: 180 },
      { text: "Đổ nước đun sôi, thả cải bẹ xanh nấu 3 phút cho chín xanh.", voiceText: "Bước 2. Nấu cải bẹ xanh 3 phút.", timerSeconds: 180 },
      { text: "Thêm gừng sợi, tiêu rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm gừng sợi và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà xào hạt điều Nam Bộ", category: "Xào", emoji: "🍗", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 390, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Ức gà hoặc đùi gà lọc xương cắt khối", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hạt điều rang nguyên hạt", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Ớt chuông xanh đỏ & hành tây", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt gà với dầu hào, nước tương, tỏi băm và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt gà 10 phút.", timerSeconds: 600 },
      { text: "Xào săn gà lửa lớn rồi cho ớt chuông và hành tây vào đảo đều 3 phút.", voiceText: "Bước 2. Xào gà cùng ớt chuông và hành tây.", timerSeconds: 360 },
      { text: "Cho hạt điều rang vào đảo nhanh tay 30 giây giữ độ giòn rồi tắt bếp.", voiceText: "Bước 3. Trộn hạt điều rang và tắt bếp.", timerSeconds: 60 }
    ]
  },
  {
    title: "Sườn non nướng mật ong Sài Gòn", category: "Chiên/Nướng", emoji: "🍖", cookTime: 40, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mật ong, dầu hào & nước tương", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi băm, ngũ vị hương & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ sườn non 2 phút cho sạch rồi ướp mật ong, dầu hào, nước tương, tỏi 20 phút.", voiceText: "Bước 1. Ướp sườn non với mật ong 20 phút.", timerSeconds: 1200 },
      { text: "Nướng sườn ở 190°C trong 18 phút, quét thêm lớp xốt mật ong giữa chừng cho bóng đẹp.", voiceText: "Bước 2. Nướng sườn bóng đẹp 18 phút.", timerSeconds: 1080 },
      { text: "Dọn nóng ăn kèm cơm trắng hoặc xà lách dưa leo.", voiceText: "Bước 3. Dọn sườn nướng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi đu đủ tôm thịt Sài Gòn", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 115000, calories: 240, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đu đủ xanh & cà rốt bào sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm luộc & thịt ba chỉ luộc", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, hành phi & đậu phộng rang", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm đu đủ xanh và cà rốt trong nước đá 10 phút cho thật giòn rồi vắt ráo.", voiceText: "Bước 1. Ngâm giòn đu đủ và cà rốt.", timerSeconds: 600 },
      { text: "Pha nước mắm trộn gỏi chua ngọt tỏi ớt vừa vị.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều đu đủ, tôm thịt, rau răm và rắc đậu phộng rang hành phi.", voiceText: "Bước 3. Trộn đều gỏi đu đủ tôm thịt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ non hấp nấm đông cô", category: "Chay", emoji: "🍄", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 58000, calories: 155, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ non cắt khoanh", amount: 2, unit: "cây", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô tươi thái lát", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay, nước tương & hành boa-rô", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xếp đậu hũ non ra đĩa sâu lòng, đặt nấm đông cô lên trên.", voiceText: "Bước 1. Xếp đậu hũ non và nấm đông cô.", timerSeconds: 180 },
      { text: "Pha nước tương, dầu hào chay, chút đường và dầu mè rưới đều lên đĩa.", voiceText: "Bước 2. Rưới xốt chay lên mặt đậu hũ.", timerSeconds: 120 },
      { text: "Hấp cách thủy 10 phút cho chín mềm thấm vị rồi rắc hành boa-rô.", voiceText: "Bước 3. Hấp chín trong 10 phút.", timerSeconds: 600 }
    ]
  },
  {
    title: "Bầu luộc chấm chao chay", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 32000, calories: 95, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Quả bầu non gọt vỏ cắt khoanh", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Chao trắng & ớt băm", amount: 4, unit: "viên", aisle: "Gia vị & Đồ khô" },
      { name: "Đường & nước cốt chanh/tắc", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc bầu trong nước sôi có chút muối 4–5 phút cho chín ngọt vừa giữ độ giòn.", voiceText: "Bước 1. Luộc bầu non chín tới.", timerSeconds: 300 },
      { text: "Tán nhuyễn chao với đường, ớt băm và vài giọt nước cốt tắc.", voiceText: "Bước 2. Pha chén chao chấm đậm đà.", timerSeconds: 120 },
      { text: "Xếp bầu ra đĩa dùng nóng hoặc nguội đều thanh mát.", voiceText: "Bước 3. Dọn bầu luộc kèm chao.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè khúc bạch trái cây", category: "Tráng miệng", emoji: "🍨", cookTime: 30, difficulty: "Trung bình", region: "Miền Nam", isVeg: true,
    costVnd: 95000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Kem tươi whipping cream & sữa tươi", amount: 300, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Gelatin (hoặc bột rau câu), đường phèn", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nhãn lồng/vải, hạnh nhân lát rang", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun ấm sữa tươi với kem tươi và đường, hòa gelatin đã ngâm rồi đổ khuôn làm lạnh 2 giờ.", voiceText: "Bước 1. Nấu hỗn hợp khúc bạch và làm lạnh.", timerSeconds: 600 },
      { text: "Nấu nước đường phèn thanh nhẹ rồi để nguội mát.", voiceText: "Bước 2. Nấu nước đường phèn để nguội.", timerSeconds: 300 },
      { text: "Cắt khúc bạch thành viên sóng, xếp cùng nhãn/vải, chan nước đường và rắc hạnh nhân rang.", voiceText: "Bước 3. Trình bày chén chè khúc bạch.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà nướng ống tre Gia Lai", category: "Chiên/Nướng", emoji: "🍗", cookTime: 55, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 155000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng vừa", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả, lá chanh, ớt hiểm & hành tím", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ống tre sạch & lá chuối bịt miệng", amount: 2, unit: "ống", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với sả băm, lá chanh, ớt hiểm và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt gà với sả lá chanh.", timerSeconds: 1200 },
      { text: "Cho gà vào ống tre, bịt lá chuối rồi nướng xoay đều 35 phút cho thịt chín mềm thấm mùi tre.", voiceText: "Bước 2. Nướng gà trong ống tre 35 phút.", timerSeconds: 2100 },
      { text: "Trút gà ra đĩa, dùng nóng kèm cơm lam và muối ớt xanh.", voiceText: "Bước 3. Dọn gà nóng kèm cơm lam.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá thác lác nấu khổ qua Tây Nguyên", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 105000, calories: 210, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thác lác tươi quết dai", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Khổ qua rừng hoặc khổ qua thường thái lát", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, thì là, ngò rí & tiêu", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Quết chả cá thác lác với đầu hành băm, thì là, nước mắm và tiêu cho dai bóng.", voiceText: "Bước 1. Quết dai chả cá thác lác.", timerSeconds: 300 },
      { text: "Đun sôi nước, viên từng miếng cá thác lác thả vào nấu nổi lên rồi thêm khổ qua nấu 5 phút.", voiceText: "Bước 2. Nấu chả cá và khổ qua.", timerSeconds: 480 },
      { text: "Nêm vừa miệng, thêm hành ngò và tiêu rồi tắt bếp.", voiceText: "Bước 3. Thêm hành ngò và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Heo nướng riềng sả Buôn Ma Thuột", category: "Chiên/Nướng", emoji: "🥩", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 135000, calories: 410, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai hoặc ba chỉ thái miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Riềng xay, sả băm & nghệ", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & mè trắng", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt heo với riềng, sả, nghệ, nước mắm và chút đường 20 phút.", voiceText: "Bước 1. Ướp thịt heo với riềng sả.", timerSeconds: 1200 },
      { text: "Nướng ở 195°C khoảng 16 phút cho vàng xém cạnh dậy mùi thơm.", voiceText: "Bước 2. Nướng thịt heo vàng thơm.", timerSeconds: 960 },
      { text: "Rắc mè trắng, dọn nóng kèm rau sống và muối ớt xanh.", voiceText: "Bước 3. Dọn kèm rau sống và muối ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bắp cải cuộn thịt hấp Đà Lạt", category: "Gia đình", emoji: "🥬", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 95000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lá bắp cải Đà Lạt tách nguyên lá", amount: 10, unit: "lá", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm & giò sống", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt, nấm mèo băm & hành lá", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sơ lá bắp cải và hành lá trong nước sôi 1 phút cho mềm dẻo dễ cuộn.", voiceText: "Bước 1. Chần mềm lá bắp cải.", timerSeconds: 60 },
      { text: "Trộn thịt bằm, giò sống, cà rốt và nấm mèo rồi đặt vào lá bắp cải cuộn gọn, buộc cọng hành.", voiceText: "Bước 2. Cuộn nhân thịt vào lá bắp cải.", timerSeconds: 480 },
      { text: "Hấp cách thủy 15 phút cho chín ngọt rồi chấm nước tương tỏi ớt.", voiceText: "Bước 3. Hấp chín bắp cải cuộn thịt.", timerSeconds: 900 }
    ]
  },
  {
    title: "Canh khoai tây cà rốt sườn non Đà Lạt", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 110000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Khoai tây & cà rốt cắt khối", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò rí & tiêu", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sườn non, hầm lửa nhỏ 25 phút với chút muối và hành tím.", voiceText: "Bước 1. Ninh mềm sườn non 25 phút.", timerSeconds: 1500 },
      { text: "Thả khoai tây và cà rốt vào nấu thêm 12 phút cho mềm bùi.", voiceText: "Bước 2. Nấu mềm khoai tây cà rốt.", timerSeconds: 720 },
      { text: "Nêm vừa miệng, thêm hành ngò và tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và múc canh ra tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Dâu tây trộn xà lách dầu giấm Đà Lạt", category: "Chay", emoji: "🥗", cookTime: 15, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 75000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Dâu tây Đà Lạt cắt lát", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Xà lách lô lô xanh tím & cà chua bi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu ô liu, giấm táo & chút mật ong", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch xà lách, cà chua bi và dâu tây rồi để ráo nước.", voiceText: "Bước 1. Rửa sạch và để ráo rau quả.", timerSeconds: 180 },
      { text: "Khuấy đều dầu ô liu, giấm táo, mật ong và chút muối tiêu làm xốt.", voiceText: "Bước 2. Pha xốt dầu giấm mật ong.", timerSeconds: 120 },
      { text: "Trộn nhẹ rau quả với xốt ngay trước khi dùng.", voiceText: "Bước 3. Trộn đều salad dâu tây.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bơ dầm sữa chua Đà Lạt", category: "Tráng miệng", emoji: "🥑", cookTime: 10, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 58000, calories: 250, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bơ sáp Đà Lạt chín béo", amount: 2, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Sữa chua không đường hoặc ít đường", amount: 2, unit: "hũ", aisle: "Trứng & Sữa" },
      { name: "Sữa đặc & dừa sấy giòn", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bóc vỏ bơ sáp, cắt miếng vuông vừa ăn vào ly.", voiceText: "Bước 1. Cắt miếng bơ sáp chín.", timerSeconds: 180 },
      { text: "Cho sữa chua và sữa đặc rưới đều lên trên.", voiceText: "Bước 2. Rưới sữa chua và sữa đặc.", timerSeconds: 60 },
      { text: "Rắc dừa sấy giòn, dùng lạnh ngay.", voiceText: "Bước 3. Rắc dừa sấy và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cà tím nướng mỡ hành Tây Nguyên", category: "Chay", emoji: "🍆", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 40000, calories: 165, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cà tím dài tươi", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô / hành lá & dầu ăn", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu phộng rang & nước tương tỏi ớt", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nướng nguyên quả cà tím ở 200°C khoảng 15 phút cho mềm thơm.", voiceText: "Bước 1. Nướng cà tím mềm trong 15 phút.", timerSeconds: 900 },
      { text: "Xẻ dọc giữa quả cà, phết đều mỡ hành nóng lên thịt cà.", voiceText: "Bước 2. Xẻ dọc cà và phết mỡ hành.", timerSeconds: 180 },
      { text: "Rắc đậu phộng rang và chan nước tương tỏi ớt.", voiceText: "Bước 3. Rắc đậu phộng và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà nấu lá giang Tây Nguyên", category: "Canh", emoji: "🍲", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 130000, calories: 320, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá giang tươi vò nhẹ", amount: 180, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả đập dập, ớt hiểm & ngò om", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào săn gà với sả băm và hành tím cho dậy mùi thơm.", voiceText: "Bước 1. Xào săn gà với sả hành.", timerSeconds: 360 },
      { text: "Đổ nước đun sôi nấu mềm gà 20 phút rồi vớt sạch bọt.", voiceText: "Bước 2. Nấu mềm gà trong 20 phút.", timerSeconds: 1200 },
      { text: "Thả lá giang vò nhẹ vào nấu 3 phút cho chua thanh, thêm ngò om và ớt dùng kèm bún.", voiceText: "Bước 3. Thả lá giang và ngò om.", timerSeconds: 180 }
    ]
  },
  {
    title: "Nấm hương rừng xào tỏi ớt", category: "Chay", emoji: "🍄", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 68000, calories: 130, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm hương tươi cắt khứa", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, ớt chuông & ớt hiểm", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & nước tương", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi băm với chút ớt, cho nấm hương vào xào lửa lớn 4 phút.", voiceText: "Bước 1. Xào nấm hương với tỏi ớt.", timerSeconds: 240 },
      { text: "Cho ớt chuông vào đảo thêm 2 phút rồi nêm dầu hào chay, nước tương.", voiceText: "Bước 2. Đảo cùng ớt chuông và nêm gia vị.", timerSeconds: 120 },
      { text: "Rắc tiêu xay rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Tắt bếp và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò nướng đá tiêu xanh Tây Nguyên", category: "Chiên/Nướng", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 185000, calories: 330, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Thăn bò cắt lát dày vừa", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh nhánh & tỏi băm", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dầu ô liu, muối hột & bơ lạt", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp nhẹ thịt bò với dầu ô liu, tiêu xanh giã dập và chút muối 10 phút.", voiceText: "Bước 1. Ướp thăn bò với tiêu xanh.", timerSeconds: 600 },
      { text: "Áp chảo/nướng bò trên chảo gang thật nóng với ít bơ 2 phút mỗi mặt.", voiceText: "Bước 2. Áp chảo bò nhanh cho mềm ngọt.", timerSeconds: 240 },
      { text: "Để thịt nghỉ 3 phút rồi thái lát, dùng nóng kèm muối tiêu xanh.", voiceText: "Bước 3. Thái lát và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo gà hạt sen Đà Lạt", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 50, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 115000, calories: 340, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Đùi gà hoặc ức gà ta", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hạt sen tươi & gạo tẻ", amount: 220, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Gừng thái sợi, hành lá & ngò rí", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc gà lấy nước dùng, vớt gà xé sợi để riêng.", voiceText: "Bước 1. Luộc gà lấy nước dùng ngọt.", timerSeconds: 900 },
      { text: "Ninh gạo và hạt sen trong nước dùng gà khoảng 35 phút cho mềm nhừ.", voiceText: "Bước 2. Ninh gạo và hạt sen 35 phút.", timerSeconds: 2100 },
      { text: "Múc cháo nóng, xếp thịt gà xé, hành ngò, gừng sợi và tiêu xay.", voiceText: "Bước 3. Hoàn thành tô cháo gà hạt sen.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Lẩu cá basa nấu ngót", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 110000, calories: 250, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá basa tươi cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa, cần tây & hành lá", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & nước mắm ớt", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào sơ cà chua và dứa với hành tím rồi đổ nước sôi đun 5 phút.", voiceText: "Bước 1. Nấu nước dùng cà chua dứa.", timerSeconds: 300 },
      { text: "Thả cá basa vào nấu chín 10 phút, vớt bọt và nêm vừa miệng.", voiceText: "Bước 2. Nấu chín cá basa.", timerSeconds: 600 },
      { text: "Thêm cần tây, hành lá rồi nhúng ăn nóng kèm bún tươi và nước mắm ớt.", voiceText: "Bước 3. Thêm cần tây và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá tra kho tộ tiêu xanh", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 98000, calories: 350, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá tra cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh nhánh & ớt hiểm", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước dừa tươi, nước mắm & nước màu", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá tra với nước mắm, đường, nước màu và hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp cá tra 15 phút.", timerSeconds: 900 },
      { text: "Cho cá vào tộ đất đổ nước dừa và nhánh tiêu xanh kho lửa nhỏ 20 phút cho sánh bóng.", voiceText: "Bước 2. Kho cá tra với tiêu xanh.", timerSeconds: 1200 },
      { text: "Thêm hành lá và tiêu xay rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành cá tra kho tộ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ếch xào lăn nước cốt dừa", category: "Xào", emoji: "🍛", cookTime: 30, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 360, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ếch làm sạch chặt miếng", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước cốt dừa & bột cà ri", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Bún tàu, nấm mèo, sả băm & đậu phộng rang", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ếch với bột cà ri, sả băm, tỏi và nước mắm 15 phút.", voiceText: "Bước 1. Ướp thịt ếch với cà ri sả.", timerSeconds: 900 },
      { text: "Xào săn thịt ếch rồi đổ nước cốt dừa vào nấu sôi lăn tăn 10 phút cho thấm béo.", voiceText: "Bước 2. Xào lăn ếch với nước cốt dừa.", timerSeconds: 600 },
      { text: "Thả nấm mèo và bún tàu ngâm mềm vào đảo 3 phút, rắc đậu phộng rang.", voiceText: "Bước 3. Thêm bún tàu và đậu phộng.", timerSeconds: 180 }
    ]
  },
  {
    title: "Tép rang lá chanh miền Tây", category: "Xào", emoji: "🍤", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 78000, calories: 215, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tép đồng tươi làm sạch", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá chanh non thái chỉ", amount: 15, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, tỏi băm & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi, cho tép đồng vào đảo lửa vừa đến khi chuyển màu đỏ hồng.", voiceText: "Bước 1. Rang tép đồng đỏ hồng.", timerSeconds: 300 },
      { text: "Nêm nước mắm, chút đường và rim khô lại cho săn bóng.", voiceText: "Bước 2. Rim khô tép với nước mắm đường.", timerSeconds: 240 },
      { text: "Rắc lá chanh thái chỉ và tiêu xay đảo nhanh rồi tắt bếp.", voiceText: "Bước 3. Rắc lá chanh và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá kèo nướng muối ớt miền Tây", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 118000, calories: 240, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá kèo tươi sạch nhớt", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối hột, ớt hiểm giã nhuyễn & dầu điều", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Rau răm & dưa leo ăn kèm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá kèo với hỗn hợp muối ớt, tỏi băm và dầu điều 15 phút.", voiceText: "Bước 1. Ướp cá kèo muối ớt.", timerSeconds: 900 },
      { text: "Xiên cá kèo nướng ở 200°C khoảng 10–12 phút đến khi da giòn xém vàng.", voiceText: "Bước 2. Nướng cá kèo giòn vàng.", timerSeconds: 720 },
      { text: "Dọn nóng chấm muối ớt xanh hoặc mắm me kèm rau răm.", voiceText: "Bước 3. Dọn cá kèo nướng kèm rau răm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu mực Rạch Giá", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 390, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Mực ống tươi cắt khoanh", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt nạc heo bằm & tôm tươi", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hủ tiếu dai, cần tây, giá hẹ & tỏi phi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu nước dùng xương heo hoặc gà ngọt thanh 25 phút rồi nêm vừa miệng.", voiceText: "Bước 1. Nấu nước dùng trong ngọt.", timerSeconds: 1500 },
      { text: "Trụng mực tươi, tôm và thịt bằm vừa chín tới giữ độ giòn ngọt.", voiceText: "Bước 2. Trụng chín mực và tôm.", timerSeconds: 240 },
      { text: "Trụng hủ tiếu giá hẹ, xếp mực tôm, rắc cần tây tỏi phi rồi chan nước dùng nóng.", voiceText: "Bước 3. Chan nước dùng vào tô hủ tiếu mực.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún cá Châu Đốc", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 410, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Cá lóc tươi phi lê", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ngải bún, nghệ tươi, sả cây & mắm cá linh", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi, bông điên điển & rau muống bào", amount: 600, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng với sả, ngải bún giã dập và ít mắm cá linh lọc trong 20 phút.", voiceText: "Bước 1. Nấu nước dùng với ngải bún.", timerSeconds: 1200 },
      { text: "Xào sơ thịt cá lóc với nghệ tươi cho lên màu vàng đẹp.", voiceText: "Bước 2. Xào thơm cá lóc với nghệ.", timerSeconds: 300 },
      { text: "Trụng bún, xếp cá vàng ươm và bông điên điển rồi chan nước dùng nóng.", voiceText: "Bước 3. Chan nước dùng nóng lên tô bún cá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá lóc lá me non", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 105000, calories: 220, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá me non vò nhẹ", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, giá đỗ, ngò om & tỏi phi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước thả cá lóc vào nấu 10 phút và vớt sạch bọt.", voiceText: "Bước 1. Nấu cá lóc 10 phút.", timerSeconds: 600 },
      { text: "Cho cà chua và lá me non vào nấu thêm 3 phút lấy vị chua thanh dịu.", voiceText: "Bước 2. Thả lá me non nấu 3 phút.", timerSeconds: 180 },
      { text: "Nêm nước mắm đường vừa miệng, thêm giá, ngò om và tỏi phi.", voiceText: "Bước 3. Thêm ngò om và tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt nấu cà ri miền Tây", category: "Kho", emoji: "🍛", cookTime: 60, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 155000, calories: 470, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng vừa", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Khoai lang bí & cà rốt cắt khúc", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bột cà ri, sả cây & nước cốt dừa", amount: 400, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp vịt với bột cà ri, sả băm, tỏi và nước mắm 25 phút.", voiceText: "Bước 1. Ướp vịt với bột cà ri.", timerSeconds: 1500 },
      { text: "Xào săn vịt, đổ nước dừa dảo nấu mềm 30 phút rồi thả khoai lang cà rốt nấu thêm 12 phút.", voiceText: "Bước 2. Nấu cà ri vịt với khoai lang.", timerSeconds: 2520 },
      { text: "Rưới nước cốt dừa đặc đun sôi nhẹ rồi ăn nóng kèm bún hoặc bánh mì.", voiceText: "Bước 3. Thêm nước cốt dừa và dùng nóng.", timerSeconds: 180 }
    ]
  },
  {
    title: "Gỏi hoa súng tôm thịt", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 118000, calories: 225, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cọng hoa súng tươi tước vỏ cắt sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm luộc & thịt ba chỉ luộc", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, hành phi & đậu phộng rang", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm hoa súng trong nước đá pha chút chanh 10 phút cho trắng giòn.", voiceText: "Bước 1. Ngâm giòn hoa súng.", timerSeconds: 600 },
      { text: "Pha nước trộn gỏi chua ngọt tỏi ớt vừa vị.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều hoa súng, tôm thịt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi hoa súng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu bắp luộc chấm chao miền Tây", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 32000, calories: 100, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu bắp non rửa sạch", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Chao đỏ hoặc trắng", amount: 4, unit: "viên", aisle: "Gia vị & Đồ khô" },
      { name: "Đường, ớt băm & chanh/tắc", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc đậu bắp nguyên trái trong nước sôi có chút muối 4 phút rồi ngâm nước lạnh cho xanh giòn.", voiceText: "Bước 1. Luộc xanh giòn đậu bắp.", timerSeconds: 240 },
      { text: "Tán nhuyễn chao với đường, ớt băm và chút nước cốt tắc.", voiceText: "Bước 2. Pha chao chấm đậm đà.", timerSeconds: 120 },
      { text: "Bày đậu bắp ra đĩa dùng kèm chén chao béo thơm.", voiceText: "Bước 3. Dọn đậu bắp chấm chao.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh chuối hấp nước cốt dừa", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 48000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chuối sứ chín cắt khoanh", amount: 6, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Bột năng & bột gạo", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa, đường & mè rang", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn chuối chín với bột năng, bột gạo, chút đường và muối để nghỉ 15 phút.", voiceText: "Bước 1. Trộn bột với chuối chín.", timerSeconds: 900 },
      { text: "Đổ khuôn hấp cách thủy 25 phút cho bánh chín dẻo trong.", voiceText: "Bước 2. Hấp chín bánh chuối 25 phút.", timerSeconds: 1500 },
      { text: "Cắt miếng vừa ăn, chan nước cốt dừa nấu sệt và rắc mè rang.", voiceText: "Bước 3. Chan nước cốt dừa và rắc mè rang.", timerSeconds: 0 }
    ]
  }
]);
