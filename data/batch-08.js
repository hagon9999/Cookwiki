// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 8/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Phở sốt vang Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 75, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 165000, calories: 480, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Nạm bò hoặc dẻ sườn bò cắt khối", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh phở tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cà chua, quế hồi, gừng & rượu vang đỏ", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp bò với gừng tỏi, ngũ vị hương, chút rượu vang đỏ và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt bò sốt vang.", timerSeconds: 1200 },
      { text: "Xào săn bò với cà chua, đổ nước xâm xấp hầm nhỏ lửa cùng quế hồi 45 phút cho mềm.", voiceText: "Bước 2. Hầm bò sốt vang mềm sánh.", timerSeconds: 2700 },
      { text: "Trụng bánh phở, chan nước sốt vang nóng sóng sánh và rắc hành mùi.", voiceText: "Bước 3. Chan sốt vang nóng lên bát phở.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả mực giã tay Quảng Ninh", category: "Chiên/Nướng", emoji: "🦑", cookTime: 35, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 195000, calories: 315, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực nang tươi dày thịt", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ heo thái hạt lựu", amount: 70, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi, hành khô, tiêu hạt & nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thấm thật khô mực, giã tay cùng mỡ heo, tỏi, tiêu và nước mắm cho kết dính dai.", voiceText: "Bước 1. Giã tay chả mực dẻo dai.", timerSeconds: 600 },
      { text: "Nặn miếng tròn dẹt vừa ăn.", voiceText: "Bước 2. Nặn chả mực tròn dẹt.", timerSeconds: 240 },
      { text: "Chiên ngập dầu lửa vừa 10 phút đến khi vàng phồng thơm lừng.", voiceText: "Bước 3. Chiên vàng chả mực.", timerSeconds: 600 }
    ]
  },
  {
    title: "Gà xào sả ớt miền Bắc", category: "Xào", emoji: "🍗", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 118000, calories: 335, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng nhỏ", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm & ớt hiểm", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Lá chanh, nước mắm & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với sả băm, nước mắm và tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt gà sả tiêu.", timerSeconds: 600 },
      { text: "Xào săn gà trên lửa vừa 12 phút đến khi thịt chín mềm hơi xém cạnh.", voiceText: "Bước 2. Xào săn gà sả ớt.", timerSeconds: 720 },
      { text: "Rắc lá chanh thái chỉ và ớt đảo nhanh rồi tắt bếp.", voiceText: "Bước 3. Thêm lá chanh và hoàn thành.", timerSeconds: 60 }
    ]
  },
  {
    title: "Cá bống kho tương gừng", category: "Kho", emoji: "🐟", cookTime: 40, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 92000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá bống tươi làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tương bần truyền thống", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Gừng thái sợi & thịt ba chỉ", amount: 120, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Ướp cá bống với tương bần, gừng sợi và chút đường nước màu 15 phút.", voiceText: "Bước 1. Ướp cá bống với tương bần.", timerSeconds: 900 },
      { text: "Kho cá lửa nhỏ cùng thịt ba chỉ 25 phút cho cạn sệt bóng đẹp.", voiceText: "Bước 2. Kho cá lửa nhỏ 25 phút.", timerSeconds: 1500 },
      { text: "Rắc tiêu xay rồi dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành cá bống kho tương.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh cua rau đay mùng tơi", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 75000, calories: 140, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cua đồng xay lọc nước", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau đay & mùng tơi thái nhỏ", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mướp hương cắt lát", amount: 1, unit: "quả", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun nước lọc cua với chút muối lửa vừa cho riêu nổi đóng mảng.", voiceText: "Bước 1. Nấu nước cua cho riêu nổi.", timerSeconds: 480 },
      { text: "Thả rau đay, mùng tơi và mướp hương vào nấu thêm 4 phút.", voiceText: "Bước 2. Nấu rau đay mùng tơi.", timerSeconds: 240 },
      { text: "Nêm vừa miệng rồi tắt bếp dùng nóng kèm cà pháo.", voiceText: "Bước 3. Hoàn thành canh cua rau đay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt kho tàu miền Bắc", category: "Kho", emoji: "🍖", cookTime: 55, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 120000, calories: 460, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo cắt khối vuông", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng cút hoặc trứng gà luộc", amount: 10, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Nước hàng, nước mắm & hành tím", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ thịt ba chỉ, ướp nước mắm, nước hàng và hành tím 15 phút.", voiceText: "Bước 1. Ướp thịt ba chỉ 15 phút.", timerSeconds: 900 },
      { text: "Đảo săn thịt rồi đổ nước xâm xấp kho nhỏ lửa 30 phút cho mềm bì.", voiceText: "Bước 2. Kho thịt lửa nhỏ 30 phút.", timerSeconds: 1800 },
      { text: "Thả trứng luộc vào kho thêm 10 phút cho thấm đều rồi tắt bếp.", voiceText: "Bước 3. Thả trứng kho thêm 10 phút.", timerSeconds: 600 }
    ]
  },
  {
    title: "Miến gà xé phay Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 120000, calories: 350, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta luộc xé phay", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Miến dong ngâm mềm", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mộc nhĩ, nấm hương, hành lá & rau mùi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh xương gà với gừng hành nướng 30 phút lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Ninh nước dùng xương gà.", timerSeconds: 1800 },
      { text: "Thả nấm hương và mộc nhĩ thái sợi vào đun sôi nhẹ.", voiceText: "Bước 2. Nấu nấm hương mộc nhĩ.", timerSeconds: 300 },
      { text: "Trụng miến dong, xếp thịt gà xé, hành mùi rồi chan nước dùng nóng.", voiceText: "Bước 3. Chan nước dùng nóng lên tô miến.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nem chua rán Hà Nội", category: "Chiên/Nướng", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 75000, calories: 340, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Nem chua sống (chuyên rán)", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bột chiên xù mịn", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dưa chuột, củ đậu & tương ớt", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Lăn đều từng thanh nem chua qua lớp bột chiên xù mỏng.", voiceText: "Bước 1. Lăn bột chiên xù cho nem.", timerSeconds: 180 },
      { text: "Chiên nem lửa vừa 5–6 phút đến khi vàng giòn rụm bên ngoài.", voiceText: "Bước 2. Chiên vàng giòn nem chua.", timerSeconds: 360 },
      { text: "Thấm dầu, dọn nóng chấm tương ớt kèm dưa chuột củ đậu.", voiceText: "Bước 3. Dọn nem chua rán nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo gà đậu xanh hành tía", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 50, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 110000, calories: 340, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Thịt gà ta (đùi hoặc nửa con)", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tẻ & đậu xanh cà vỏ", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, lá tía tô & gừng sợi", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc gà lấy nước dùng ngọt, vớt gà xé sợi.", voiceText: "Bước 1. Luộc gà và xé sợi.", timerSeconds: 900 },
      { text: "Ninh gạo và đậu xanh trong nước gà 30 phút cho cháo nhừ sánh.", voiceText: "Bước 2. Ninh nhừ gạo và đậu xanh.", timerSeconds: 1800 },
      { text: "Múc ra tô nóng, xếp gà xé, hành tía tô, gừng sợi và tiêu xay.", voiceText: "Bước 3. Hoàn thành tô cháo gà.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh mướp nấu lạc", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 38000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mướp hương gọt vỏ cắt lát", amount: 2, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Lạc nhân (đậu phộng) giã dập", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá & chút muối", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước với lạc giã dập khoảng 12 phút cho ngọt bùi.", voiceText: "Bước 1. Ninh mềm lạc giã dập.", timerSeconds: 720 },
      { text: "Thả mướp hương vào nấu thêm 4 phút cho chín mềm.", voiceText: "Bước 2. Nấu chín mướp hương.", timerSeconds: 240 },
      { text: "Nêm nhẹ gia vị, rắc hành lá rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu phụ sốt xì dầu nấm hương", category: "Chay", emoji: "🍄", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 48000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ trắng cắt miếng", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Nấm hương tươi thái lát", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Xì dầu (nước tương), đường & hành boa-rô", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rán vàng đều hai mặt đậu phụ rồi xếp ra đĩa.", voiceText: "Bước 1. Rán vàng đậu phụ.", timerSeconds: 420 },
      { text: "Phi thơm hành boa-rô, xào nấm hương với xì dầu và chút đường.", voiceText: "Bước 2. Nấu xốt xì dầu nấm hương.", timerSeconds: 240 },
      { text: "Cho đậu phụ vào rim nhẹ 5 phút cho thấm đều rồi tắt bếp.", voiceText: "Bước 3. Rim đậu phụ thấm xốt.", timerSeconds: 300 }
    ]
  },
  {
    title: "Xôi vò chè hoa cau", category: "Tráng miệng", emoji: "🍨", cookTime: 55, difficulty: "Khó", region: "Miền Bắc", isVeg: true,
    costVnd: 68000, calories: 330, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Gạo nếp & đậu xanh cà vỏ", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột sắn dây & đường phèn", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước hoa bưởi (hoặc lá dứa)", amount: 5, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hấp chín đậu xanh xay tơi, trộn đều với gạo nếp đã ngâm rồi đồ xôi 30 phút cho tơi hạt.", voiceText: "Bước 1. Đồ xôi vò tơi hạt.", timerSeconds: 1800 },
      { text: "Nấu nước đường phèn với bột sắn dây sánh trong, thả đậu xanh hấp chín vào làm chè hoa cau.", voiceText: "Bước 2. Nấu chè hoa cau sánh trong.", timerSeconds: 600 },
      { text: "Múc xôi vò vào bát chè hoa cau ấm, thêm vài giọt hoa bưởi.", voiceText: "Bước 3. Dọn xôi vò cùng chè hoa cau.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bánh canh cá dìa Huế", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 380, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Cá dìa tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi bánh canh bột lọc", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ nén, dầu điều, hành lá & ngò rí", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín cá dìa lấy nước dùng ngọt thanh rồi vớt cá gỡ nhẹ.", voiceText: "Bước 1. Luộc cá dìa lấy nước dùng.", timerSeconds: 720 },
      { text: "Phi thơm củ nén với dầu điều, đảo nhẹ thịt cá cho thơm.", voiceText: "Bước 2. Phi thơm củ nén với cá dìa.", timerSeconds: 180 },
      { text: "Nấu chín sợi bánh canh trong nước dùng, xếp cá lên trên và rắc hành ngò.", voiceText: "Bước 3. Trình bày tô bánh canh cá dìa.", timerSeconds: 480 }
    ]
  },
  {
    title: "Bún chả cá cam Quy Nhơn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 120000, calories: 390, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Cá cam cắt khúc & chả cá Quy Nhơn", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa, cà chua & bún tươi", amount: 750, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, rau sống & ớt xanh", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ dứa và cà chua rồi đổ nước nấu với cá cam 20 phút lấy nước ngọt.", voiceText: "Bước 1. Nấu nước dùng cá cam dứa cà.", timerSeconds: 1200 },
      { text: "Thả chả cá thái lát vào đun sôi thêm 5 phút.", voiceText: "Bước 2. Thả chả cá vào nước dùng.", timerSeconds: 300 },
      { text: "Trụng bún, chan nước dùng nóng ăn kèm rau sống và ớt xanh.", voiceText: "Bước 3. Chan nước nóng vào tô bún.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá nục kho tiêu ớt xanh", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 85000, calories: 280, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá nục tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh & ớt xiêm xanh", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường thắng màu & hành tím", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá nục với nước mắm, nước màu, hành tím và tiêu xanh 15 phút.", voiceText: "Bước 1. Ướp cá nục với tiêu xanh.", timerSeconds: 900 },
      { text: "Kho cá lửa nhỏ liu riu 20 phút cho cá săn đậm và nước cạn sánh.", voiceText: "Bước 2. Kho cá lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Rắc thêm ớt xanh và tiêu đen rồi dùng nóng.", voiceText: "Bước 3. Hoàn thành cá nục kho tiêu.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm gà xé bóp rau răm", category: "Gia đình", emoji: "🍚", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 125000, calories: 460, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta luộc xé sợi", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo dẻo nấu nước luộc gà nghệ", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau răm, hành tây & muối tiêu chanh", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc gà với nghệ tươi lấy nước nấu cơm vàng ươm.", voiceText: "Bước 1. Luộc gà và nấu cơm nước gà.", timerSeconds: 1500 },
      { text: "Bóp gà xé với hành tây thái mỏng, rau răm và muối tiêu chanh.", voiceText: "Bước 2. Bóp gà xé với rau răm.", timerSeconds: 240 },
      { text: "Xới cơm nóng ra đĩa, xếp gà xé và dưa leo ăn kèm.", voiceText: "Bước 3. Trình bày đĩa cơm gà xé.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả cá thu chiên giòn Phú Yên", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 125000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thu tươi Phú Yên", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím băm, tiêu đen & nước mắm", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Tương ớt & dưa leo ăn kèm", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Quết đều chả cá với hành tím, tiêu và nước mắm rồi nặn thành miếng tròn dẹt.", voiceText: "Bước 1. Nặn chả cá tròn dẹt.", timerSeconds: 300 },
      { text: "Chiên ngập dầu lửa vừa 8–10 phút đến khi vàng giòn hai mặt.", voiceText: "Bước 2. Chiên vàng giòn chả cá.", timerSeconds: 600 },
      { text: "Cắt miếng vừa ăn, chấm tương ớt kèm dưa leo.", voiceText: "Bước 3. Cắt miếng và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi cá đục Đà Nẵng", category: "Gỏi/Cuốn", emoji: "🐟", cookTime: 25, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 225, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá đục tươi rút xương thái lát", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thính gạo rang, rau sống & bánh tráng", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt chanh, tỏi ớt & đậu phộng", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bóp tái thịt cá đục với nước cốt chanh 10 phút rồi vắt ráo.", voiceText: "Bước 1. Tái chanh thịt cá đục.", timerSeconds: 600 },
      { text: "Trộn đều cá với thính gạo rang, hành tây và ớt thái sợi.", voiceText: "Bước 2. Trộn cá với thính gạo.", timerSeconds: 180 },
      { text: "Cuốn bánh tráng cùng rau sống chấm xốt me đậu phộng.", voiceText: "Bước 3. Cuốn bánh tráng thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá thu miền Trung", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 245, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá thu tươi cắt khoanh", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa & me chín", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ngò gai, hành lá & ớt xanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ cà chua và dứa rồi đổ nước me đun sôi.", voiceText: "Bước 1. Nấu nước me cà chua dứa.", timerSeconds: 360 },
      { text: "Thả cá thu vào nấu chín 10 phút, vớt sạch bọt và nêm vừa miệng.", voiceText: "Bước 2. Nấu chín cá thu.", timerSeconds: 600 },
      { text: "Thêm ngò gai, hành lá và ớt xanh rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh chua cá thu.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt ba chỉ rim mắm ruốc", category: "Kho", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 92000, calories: 400, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo cắt miếng nhỏ", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mắm ruốc Huế, đường & ớt băm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Sả băm & tỏi băm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đảo thịt ba chỉ trên chảo nóng cho săn cạnh và ra bớt mỡ.", voiceText: "Bước 1. Xào săn thịt ba chỉ.", timerSeconds: 360 },
      { text: "Phi thơm sả tỏi ớt rồi cho mắm ruốc pha đường vào đảo đều.", voiceText: "Bước 2. Phi thơm sả tỏi và mắm ruốc.", timerSeconds: 240 },
      { text: "Rim lửa nhỏ 8 phút cho thịt bóng đậm rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Rim thịt thấm đều mắm ruốc.", timerSeconds: 480 }
    ]
  },
  {
    title: "Bò nướng sả ớt Hội An", category: "Chiên/Nướng", emoji: "🥩", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 155000, calories: 330, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Thịt bò thăn hoặc bắp bò thái lát", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, ớt hiểm, ngũ vị hương & dầu điều", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng, rau sống & đậu phộng rang", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với sả ớt băm, ngũ vị hương, dầu điều và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt bò với sả ớt.", timerSeconds: 1200 },
      { text: "Nướng bò nhanh ở 200°C khoảng 8 phút cho mềm ngọt thơm lừng.", voiceText: "Bước 2. Nướng bò chín tới 8 phút.", timerSeconds: 480 },
      { text: "Cuốn bánh tráng cùng rau sống, rắc đậu phộng rang chấm mắm nêm.", voiceText: "Bước 3. Cuốn bánh tráng thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mực hấp gừng hành lá", category: "Gia đình", emoji: "🦑", cookTime: 18, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 145000, calories: 165, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực ống hoặc mực lá tươi", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi & hành lá cắt khúc", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm gừng ớt chấm kèm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm sạch mực, khứa nhẹ rồi xếp gừng sợi và đầu hành lên trên.", voiceText: "Bước 1. Sơ chế mực với gừng hành.", timerSeconds: 240 },
      { text: "Hấp cách thủy 7–8 phút cho mực chín tới giữ độ giòn ngọt.", voiceText: "Bước 2. Hấp chín tới mực trong 8 phút.", timerSeconds: 480 },
      { text: "Cắt khoanh ăn nóng chấm nước mắm gừng ớt.", voiceText: "Bước 3. Cắt khoanh và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ xào dưa cải chua chay", category: "Chay", emoji: "🥬", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 42000, calories: 195, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên cắt thanh", amount: 3, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Dưa cải muối chua vắt ráo", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, hành boa-rô & nước tương", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, xào cà chua và dưa cải chua 4 phút.", voiceText: "Bước 1. Xào thơm dưa cải chua cà chua.", timerSeconds: 240 },
      { text: "Cho đậu hũ vào đảo chung 5 phút với nước tương và chút đường.", voiceText: "Bước 2. Xào đậu hũ với dưa cải.", timerSeconds: 300 },
      { text: "Rắc tiêu và tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành món xào chay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè đậu đỏ hạt sen Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 50, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 58000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu đỏ ngâm mềm & hạt sen tươi", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường phèn & lá dứa", amount: 130, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa béo", amount: 150, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hầm đậu đỏ trước 25 phút rồi thả hạt sen vào nấu thêm 15 phút cho mềm.", voiceText: "Bước 1. Hầm mềm đậu đỏ và hạt sen.", timerSeconds: 2400 },
      { text: "Thêm đường phèn và lá dứa nấu sôi nhẹ 5 phút cho thấm ngọt.", voiceText: "Bước 2. Nêm đường phèn ngọt thanh.", timerSeconds: 300 },
      { text: "Múc ra chén rưới nước cốt dừa, ăn nóng hoặc lạnh.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Bún măng vịt Sài Gòn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 60, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng vừa", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng tươi (hoặc măng khô) luộc kỹ", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi, gừng & nước mắm gừng", amount: 650, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc chín vịt với gừng đập dập 35 phút rồi vớt ra chặt miếng.", voiceText: "Bước 1. Luộc chín vịt lấy nước ngọt.", timerSeconds: 2100 },
      { text: "Xào sơ măng với hành tím trút vào nồi nước dùng nấu thêm 15 phút.", voiceText: "Bước 2. Nấu măng trong nước dùng vịt.", timerSeconds: 900 },
      { text: "Trụng bún, xếp thịt vịt măng rồi chan nước nóng chấm nước mắm gừng.", voiceText: "Bước 3. Trình bày tô bún măng vịt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh ướt chả lụa giá trụng", category: "Gỏi/Cuốn", emoji: "🥢", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 72000, calories: 330, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bánh ướt tươi lá mỏng", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Chả lụa, chả chiên & nem chua", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giá đỗ, dưa leo, hành phi & rau thơm", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trụng sơ giá đỗ qua nước sôi 30 giây cho vừa chín giòn.", voiceText: "Bước 1. Trụng nhanh giá đỗ.", timerSeconds: 30 },
      { text: "Cắt lát mỏng chả lụa, chả chiên và dưa leo.", voiceText: "Bước 2. Cắt lát chả lụa và dưa leo.", timerSeconds: 180 },
      { text: "Xếp bánh ướt ra đĩa, thêm giá trụng, chả, rau thơm, hành phi và chan nước mắm chua ngọt.", voiceText: "Bước 3. Chan nước mắm chua ngọt thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà nướng bơ tỏi mật ong", category: "Chiên/Nướng", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi gà hoặc cánh gà", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bơ lạt, tỏi băm & mật ong", amount: 4, unit: "muỗng canh", aisle: "Trứng & Sữa" },
      { name: "Nước tương & tiêu xay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với tỏi băm, mật ong, nước tương và tiêu 20 phút.", voiceText: "Bước 1. Ướp gà với tỏi mật ong.", timerSeconds: 1200 },
      { text: "Nướng gà ở 190°C khoảng 20 phút, phết bơ tỏi tan chảy giữa chừng cho bóng thơm.", voiceText: "Bước 2. Nướng gà bóng vàng thơm.", timerSeconds: 1200 },
      { text: "Dọn nóng ăn kèm khoai tây hoặc cơm trắng.", voiceText: "Bước 3. Dọn gà nướng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá basa chiên sả ớt", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 92000, calories: 330, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá basa cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, ớt băm & nghệ", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm & dầu ăn", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá basa với sả băm, ớt, bột nghệ và chút muối 15 phút.", voiceText: "Bước 1. Ướp cá basa sả ớt.", timerSeconds: 900 },
      { text: "Chiên cá trên lửa vừa 10 phút đến khi vàng giòn hai mặt.", voiceText: "Bước 2. Chiên vàng giòn cá basa.", timerSeconds: 600 },
      { text: "Dọn nóng ăn kèm cơm trắng và canh chua.", voiceText: "Bước 3. Hoàn thành cá basa chiên sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm rim tiêu xanh", category: "Kho", emoji: "🦐", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 255, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm sú tươi cắt râu", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh nhánh & tỏi băm", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường & hành lá", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi, cho tôm vào đảo nhanh lửa lớn cho săn đỏ.", voiceText: "Bước 1. Xào săn tôm với tỏi.", timerSeconds: 240 },
      { text: "Thêm nhánh tiêu xanh, nước mắm và chút đường rim 6 phút cho kẹo bóng.", voiceText: "Bước 2. Rim tôm với tiêu xanh.", timerSeconds: 360 },
      { text: "Rắc hành lá rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành tôm rim tiêu xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào nấm kim châm", category: "Xào", emoji: "🥩", cookTime: 18, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 245, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 320, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nấm kim châm cắt gốc tách sợi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & hành lá", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào tái thịt bò lửa lớn rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào nhanh nấm kim châm 2 phút rồi trộn bò và hành lá vào đảo đều.", voiceText: "Bước 3. Trộn nấm kim châm với bò.", timerSeconds: 120 }
    ]
  },
  {
    title: "Thịt kho măng tươi Nam Bộ", category: "Kho", emoji: "🥩", cookTime: 45, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 105000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo cắt miếng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng tươi luộc kỹ cắt khúc", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước dừa tươi, nước mắm & nước màu", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ba chỉ với nước mắm, đường, nước màu và hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp thịt ba chỉ 15 phút.", timerSeconds: 900 },
      { text: "Xào săn thịt rồi đổ măng tươi và nước dừa kho nhỏ lửa 25 phút cho mềm thấm.", voiceText: "Bước 2. Kho thịt với măng tươi 25 phút.", timerSeconds: 1500 },
      { text: "Rắc tiêu và hành lá rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành thịt kho măng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua tôm bạc hà", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 105000, calories: 165, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm tươi bóc vỏ chừa đuôi", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bạc hà (dọc mùng), đậu bắp, giá & cà chua", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, ngò om & tỏi phi", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me chua thanh, thả cà chua và đậu bắp nấu 3 phút.", voiceText: "Bước 1. Nấu nước me và cà chua đậu bắp.", timerSeconds: 180 },
      { text: "Thả tôm tươi, bạc hà và giá đỗ vào nấu thêm 3 phút cho vừa chín.", voiceText: "Bước 2. Nấu tôm, bạc hà và giá đỗ.", timerSeconds: 180 },
      { text: "Nêm chua ngọt, thêm ngò om và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Thêm ngò om và tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi gà xé phay hành tây", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 115000, calories: 260, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta luộc xé phay", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tây thái mỏng & cà rốt", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, hành phi & đậu phộng rang", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm hành tây trong nước đá pha giấm đường 10 phút cho bớt hăng.", voiceText: "Bước 1. Ngâm giòn hành tây.", timerSeconds: 600 },
      { text: "Pha nước trộn gỏi chua ngọt từ nước mắm, đường, chanh và tỏi ớt.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều gà xé, hành tây, cà rốt, rau răm rồi rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi gà hành tây.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ kho tiêu xanh chay", category: "Chay", emoji: "🥢", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 45000, calories: 205, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên cắt khối", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Tiêu xanh nhánh & hành boa-rô", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước tương, đường & nước màu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, cho đậu hũ và tiêu xanh vào đảo nhẹ.", voiceText: "Bước 1. Phi thơm hành và đậu hũ.", timerSeconds: 180 },
      { text: "Đổ nước tương, đường và chút nước lọc kho nhỏ lửa 12 phút cho sệt bóng.", voiceText: "Bước 2. Kho đậu hũ với tiêu xanh.", timerSeconds: 720 },
      { text: "Tắt bếp dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành đậu hũ kho tiêu.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mồng tơi xào tỏi chay", category: "Chay", emoji: "🥬", cookTime: 12, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 28000, calories: 85, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau mồng tơi tươi nhặt lá", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu ăn", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch rau mồng tơi để ráo nước.", voiceText: "Bước 1. Rửa sạch rau mồng tơi.", timerSeconds: 120 },
      { text: "Phi thơm tỏi, đảo nhanh rau mồng tơi trên lửa lớn 2 phút.", voiceText: "Bước 2. Xào nhanh mồng tơi với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành mồng tơi xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè bắp nước cốt dừa", category: "Tráng miệng", emoji: "🍨", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 45000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp nếp hoặc bắp mỹ bào mỏng", amount: 3, unit: "bắp", aisle: "Rau củ & Nấm" },
      { name: "Bột năng, lá dứa & đường", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa béo", amount: 200, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc cùi bắp với lá dứa 10 phút lấy nước ngọt thơm.", voiceText: "Bước 1. Luộc cùi bắp lấy nước ngọt.", timerSeconds: 600 },
      { text: "Thả hạt bắp bào vào nấu mềm, thêm đường và bột năng khuấy sánh.", voiceText: "Bước 2. Nấu mềm bắp và tạo độ sánh.", timerSeconds: 480 },
      { text: "Múc ra chén rưới nước cốt dừa béo ngậy.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà hấp sả lá chanh Gia Lai", category: "Gia đình", emoji: "🍗", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 150000, calories: 345, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta chặt đôi hoặc nguyên con", amount: 1, unit: "kg", aisle: "Thịt & Cá" },
      { name: "Sả cây đập dập & lá chanh tươi", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Muối tiêu chanh ớt xanh", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lót sả cây và lá chanh dưới xửng hấp, xát chút muối tiêu lên gà.", voiceText: "Bước 1. Lót sả lá chanh và ướp muối gà.", timerSeconds: 240 },
      { text: "Hấp cách thủy lửa vừa 30 phút cho gà chín ngọt mọng nước.", voiceText: "Bước 2. Hấp chín gà trong 30 phút.", timerSeconds: 1800 },
      { text: "Chặt miếng vừa ăn chấm muối tiêu chanh ớt xanh.", voiceText: "Bước 3. Chặt gà và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá chép suối nướng muối ớt", category: "Chiên/Nướng", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 130000, calories: 290, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá chép tươi làm sạch", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối hột, ớt hiểm, sả & tỏi băm", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau sống & bánh tráng", amount: 300, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá chép với hỗn hợp muối ớt sả tỏi 20 phút.", voiceText: "Bước 1. Ướp cá chép muối ớt.", timerSeconds: 1200 },
      { text: "Nướng ở 195°C khoảng 18 phút đến khi da giòn vàng thơm.", voiceText: "Bước 2. Nướng cá vàng giòn 18 phút.", timerSeconds: 1080 },
      { text: "Cuốn bánh tráng cùng rau sống chấm muối ớt xanh.", voiceText: "Bước 3. Dọn kèm rau sống và muối ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ba chỉ xào măng chua Tây Nguyên", category: "Xào", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 95000, calories: 350, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng chua rừng vắt ráo", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, ớt hiểm & hành lá", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đảo thịt ba chỉ trên chảo nóng cho xém cạnh và ra bớt mỡ.", voiceText: "Bước 1. Xào săn thịt ba chỉ.", timerSeconds: 300 },
      { text: "Cho tỏi và măng chua vào đảo chung 6 phút với nước mắm và chút đường.", voiceText: "Bước 2. Xào măng chua thấm vị.", timerSeconds: 360 },
      { text: "Thêm hành lá và ớt rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm hành lá và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh bí xanh sườn non Đà Lạt", category: "Canh", emoji: "🍲", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 105000, calories: 235, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bí xanh gọt vỏ cắt khoanh", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá & ngò rí", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non rồi hầm lửa nhỏ 25 phút cho mềm.", voiceText: "Bước 1. Ninh mềm sườn non.", timerSeconds: 1500 },
      { text: "Thả bí xanh vào nấu thêm 8 phút cho chín mềm ngọt mát.", voiceText: "Bước 2. Nấu chín bí xanh.", timerSeconds: 480 },
      { text: "Nêm vừa miệng, rắc hành ngò và tiêu rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh bí xanh sườn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò nhúng mẻ Tây Nguyên", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 175000, calories: 330, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mẻ lọc, sả cây, cà chua & hành tây", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & rau sống ăn kèm", amount: 550, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm sả băm và cà chua, đổ nước và mẻ lọc vào nấu sôi chua dịu.", voiceText: "Bước 1. Nấu nước lẩu mẻ chua dịu.", timerSeconds: 480 },
      { text: "Bày thịt bò, hành tây, rau sống và bún tươi quanh nồi lẩu.", voiceText: "Bước 2. Bày thịt bò và rau nhúng.", timerSeconds: 180 },
      { text: "Nhúng bò chín tái trong nồi lẩu sôi rồi dùng nóng kèm bún.", voiceText: "Bước 3. Nhúng bò và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm trộn rau rừng muối vừng", category: "Chay", emoji: "🍚", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 45000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cơm nóng dẻo", amount: 450, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau rừng / rau cải luộc chín", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mè trắng & đậu phộng rang giã muối", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc nhanh rau rừng trong nước sôi có chút muối rồi vớt ráo cắt nhỏ.", voiceText: "Bước 1. Luộc chín rau rừng.", timerSeconds: 180 },
      { text: "Trộn đều cơm nóng với chút dầu mè, rau rừng thái nhỏ.", voiceText: "Bước 2. Trộn cơm nóng với rau rừng.", timerSeconds: 120 },
      { text: "Rắc muối vừng đậu phộng thơm lừng rồi thưởng thức.", voiceText: "Bước 3. Rắc muối vừng và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Súp gà xé nấm tuyết Đà Lạt", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 95000, calories: 195, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Ức gà luộc xé sợi", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nấm tuyết ngâm nở cắt nhỏ & cà rốt", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Trứng gà & bột năng", amount: 2, unit: "quả", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Nấu nước dùng gà với cà rốt cắt hạt lựu và nấm tuyết 10 phút.", voiceText: "Bước 1. Nấu nước dùng với nấm tuyết.", timerSeconds: 600 },
      { text: "Thả gà xé vào, xuống bột năng pha loãng tạo độ sánh mượt.", voiceText: "Bước 2. Thả gà xé và tạo độ sánh.", timerSeconds: 240 },
      { text: "Đổ từ từ trứng đánh tan khuấy tạo vân đẹp, rắc tiêu và ngò rí.", voiceText: "Bước 3. Tạo vân trứng và múc nóng.", timerSeconds: 120 }
    ]
  },
  {
    title: "Cải ngồng xào tỏi Đà Lạt", category: "Chay", emoji: "🥬", cookTime: 12, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 35000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải ngồng Đà Lạt tươi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu ăn", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh cải ngồng qua nước sôi 1 phút rồi vớt ráo.", voiceText: "Bước 1. Chần nhanh cải ngồng.", timerSeconds: 60 },
      { text: "Phi thơm tỏi, đảo nhanh cải ngồng lửa lớn 2 phút.", voiceText: "Bước 2. Xào nhanh cải ngồng với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành cải ngồng xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nấm bào ngư kho sả ớt", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 52000, calories: 140, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm bào ngư xám tươi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt hiểm băm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu điều & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xé miếng vừa ăn rồi vắt ráo nước nấm bào ngư.", voiceText: "Bước 1. Sơ chế và vắt ráo nấm.", timerSeconds: 180 },
      { text: "Phi thơm sả ớt với dầu điều, cho nấm vào xào săn.", voiceText: "Bước 2. Xào nấm với sả ớt dầu điều.", timerSeconds: 240 },
      { text: "Nêm nước tương đường kho lửa nhỏ 10 phút cho thấm đậm rồi tắt bếp.", voiceText: "Bước 3. Kho nấm thấm gia vị.", timerSeconds: 600 }
    ]
  },
  {
    title: "Gỏi hoa chuối gà xé Tây Nguyên", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 110000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Hoa chuối bào mỏng ngâm giòn", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt gà ta luộc xé sợi", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, đậu phộng rang & chanh tỏi ớt", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Vắt ráo hoa chuối ngâm chanh đá cho trắng giòn.", voiceText: "Bước 1. Vắt ráo hoa chuối.", timerSeconds: 120 },
      { text: "Pha nước mắm trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều hoa chuối, gà xé, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi hoa chuối.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo lươn đậu xanh Tây Nguyên", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 50, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 345, spicy: 1, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Lươn đồng làm sạch gỡ thịt", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tẻ & đậu xanh cà vỏ", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nghệ tươi, hành tỏi & rau răm", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh gạo và đậu xanh với nước luộc xương lươn 35 phút cho nhừ sánh.", voiceText: "Bước 1. Ninh cháo đậu xanh nhừ sánh.", timerSeconds: 2100 },
      { text: "Xào thơm thịt lươn với nghệ tươi, hành tím và nước mắm.", voiceText: "Bước 2. Xào thơm thịt lươn với nghệ.", timerSeconds: 360 },
      { text: "Múc cháo nóng ra tô, đặt thịt lươn xào và rắc rau răm tiêu xay.", voiceText: "Bước 3. Hoàn thành tô cháo lươn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Khoai tây đút lò bơ tỏi Đà Lạt", category: "Tráng miệng", emoji: "🥔", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 45000, calories: 250, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Khoai tây bi Đà Lạt rửa sạch", amount: 500, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bơ lạt, tỏi băm & ngò rí", amount: 40, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Muối & tiêu đen xay", amount: 1, unit: "muỗng cà phê", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bổ đôi khoai tây bi, trộn đều với bơ tan chảy, tỏi băm và muối tiêu.", voiceText: "Bước 1. Trộn khoai tây với bơ tỏi.", timerSeconds: 240 },
      { text: "Nướng ở 200°C khoảng 22–25 phút cho khoai vàng giòn ngoài, bở trong.", voiceText: "Bước 2. Nướng khoai tây vàng thơm.", timerSeconds: 1500 },
      { text: "Rắc ngò rí thái nhỏ rồi dùng nóng.", voiceText: "Bước 3. Dùng nóng khoai tây bơ tỏi.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Lẩu mắm cá sặc miền Tây", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 185000, calories: 380, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Mắm cá sặc & cá linh", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cá ba sa, tôm tươi & thịt ba chỉ", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà tím, bông súng, điên điển & kèo nèo", amount: 500, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu rã mắm lọc trong, đun sôi với sả đập dập và nước dừa tươi.", voiceText: "Bước 1. Nấu nước lẩu mắm cá sặc.", timerSeconds: 900 },
      { text: "Thả cà tím, thịt ba chỉ, cá và tôm vào nấu chín.", voiceText: "Bước 2. Nấu cà tím và hải sản.", timerSeconds: 600 },
      { text: "Nhúng rau đồng miền Tây và thưởng thức nóng kèm bún tươi.", voiceText: "Bước 3. Nhúng rau và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá rô đồng chiên giòn mắm me", category: "Chiên/Nướng", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá rô đồng làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước cốt me, nước mắm & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi ớt băm & rau sống", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Thấm khô cá rô đồng, chiên ngập dầu lửa vừa 12 phút cho giòn rụm.", voiceText: "Bước 1. Chiên giòn cá rô đồng.", timerSeconds: 720 },
      { text: "Pha chén nước mắm me chua cay ngọt sánh từ cốt me, nước mắm, đường và tỏi ớt.", voiceText: "Bước 2. Pha chén nước mắm me.", timerSeconds: 180 },
      { text: "Dọn nóng chấm nước mắm me kèm cơm trắng.", voiceText: "Bước 3. Dùng nóng cùng nước mắm me.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lươn xào sả ớt miền Tây", category: "Xào", emoji: "🍛", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 125000, calories: 295, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lươn đồng làm sạch cắt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, nghệ & ớt hiểm", amount: 70, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & rau răm", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp lươn với sả, nghệ, nước mắm và đường 15 phút.", voiceText: "Bước 1. Ướp lươn với sả nghệ.", timerSeconds: 900 },
      { text: "Phi thơm sả ớt rồi cho lươn vào xào lửa vừa 10 phút cho săn thơm.", voiceText: "Bước 2. Xào săn lươn sả ớt.", timerSeconds: 600 },
      { text: "Thêm rau răm đảo đều rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm rau răm và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm sú nướng muối ớt", category: "Chiên/Nướng", emoji: "🦐", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 175000, calories: 215, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Tôm sú tươi size lớn", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối hột, ớt hiểm, tỏi & dầu điều", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Rau răm & dưa leo", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xẻ nhẹ lưng tôm rút chỉ, ướp muối ớt giã nhuyễn với dầu điều 15 phút.", voiceText: "Bước 1. Ướp tôm sú muối ớt.", timerSeconds: 900 },
      { text: "Nướng tôm ở 200°C khoảng 10 phút cho vỏ đỏ au thơm cay.", voiceText: "Bước 2. Nướng tôm chín đỏ 10 phút.", timerSeconds: 600 },
      { text: "Dọn nóng chấm muối ớt xanh kèm rau răm.", voiceText: "Bước 3. Dọn kèm muối ớt xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá tai tượng kho lạc", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 115000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá tai tượng cắt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi & cà chua", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, ngò rí & nước mắm ngon", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá nhẹ với nước mắm, chút đường và hành tím 15 phút.", voiceText: "Bước 1. Ướp nhẹ cá tai tượng.", timerSeconds: 900 },
      { text: "Kho cá với nước dừa tươi và cà chua lửa vừa 20 phút cho vị ngọt thanh.", voiceText: "Bước 2. Kho lạc cá tai tượng.", timerSeconds: 1200 },
      { text: "Thêm hành lá, ngò rí rồi tắt bếp dùng kèm rau sống.", voiceText: "Bước 3. Hoàn thành cá kho lạc.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún cá Kiên Giang", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 410, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Cá lóc phi lê & tôm tươi", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi & xương ống heo ninh nước", amount: 750, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Giá hẹ, rau răm & nước mắm ớt", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hầm xương heo 30 phút lấy nước dùng ngọt thanh rồi nêm vừa miệng.", voiceText: "Bước 1. Hầm nước dùng xương heo.", timerSeconds: 1800 },
      { text: "Trụng chín tôm và cá lóc phi lê vừa tới.", voiceText: "Bước 2. Trụng chín tôm và cá lóc.", timerSeconds: 240 },
      { text: "Trụng bún giá hẹ, xếp cá tôm rồi chan nước dùng nóng ăn kèm rau răm.", voiceText: "Bước 3. Chan nước dùng nóng vào tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu hải sản Mỹ Tho", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 155000, calories: 430, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Tôm tươi, mực ống & thịt bằm", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hủ tiếu Mỹ Tho sợi dai", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ cải trắng, giá hẹ & tỏi phi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng ngọt trong với củ cải trắng 25 phút.", voiceText: "Bước 1. Nấu nước dùng củ cải.", timerSeconds: 1500 },
      { text: "Trụng chín tôm, mực và thịt bằm.", voiceText: "Bước 2. Trụng hải sản và thịt bằm.", timerSeconds: 240 },
      { text: "Trụng hủ tiếu giá hẹ, xếp hải sản, rắc tỏi phi rồi chan nước dùng nóng.", voiceText: "Bước 3. Trình bày tô hủ tiếu hải sản.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá basa đậu bắp", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 92000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá basa cắt khoanh", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu bắp, cà chua, dứa & giá đỗ", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, ngò om & tỏi phi", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me với dứa và cà chua.", voiceText: "Bước 1. Nấu nước me cà chua dứa.", timerSeconds: 360 },
      { text: "Thả cá basa vào nấu 10 phút rồi thêm đậu bắp, giá đỗ nấu 3 phút.", voiceText: "Bước 2. Nấu cá basa và đậu bắp.", timerSeconds: 780 },
      { text: "Nêm chua ngọt, thêm ngò om và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh chua cá basa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt tiềm thuốc bắc miền Tây", category: "Canh", emoji: "🍲", cookTime: 75, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 165000, calories: 440, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Đùi vịt hoặc thịt vịt chặt miếng lớn", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gói gia vị thuốc bắc & nấm đông cô", amount: 1, unit: "gói", aisle: "Gia vị & Đồ khô" },
      { name: "Nước dừa tươi & mì trứng ăn kèm", amount: 500, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chà sạch vịt với gừng rượu, ướp ngũ vị hương và nước tương rồi chiên sơ vàng da.", voiceText: "Bước 1. Chiên sơ thịt vịt vàng da.", timerSeconds: 600 },
      { text: "Hầm vịt với nước dừa tươi, gói thuốc bắc và nấm đông cô trong 50 phút cho mềm nhừ.", voiceText: "Bước 2. Tiềm vịt thuốc bắc 50 phút.", timerSeconds: 3000 },
      { text: "Dọn nóng ăn kèm mì trứng và rau cải thìa trụng.", voiceText: "Bước 3. Dọn kèm mì trứng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi xoài cá khô miền Tây", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Xoài xanh bào sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Khô cá lóc hoặc cá sặc nướng xé sợi", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, hành phi & nước mắm đường", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nướng chín thơm khô cá rồi xé sợi vừa ăn.", voiceText: "Bước 1. Nướng và xé sợi cá khô.", timerSeconds: 360 },
      { text: "Pha nước mắm đường tỏi ớt chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều xoài xanh, cá khô, rau răm và rắc hành phi.", voiceText: "Bước 3. Trộn đều gỏi xoài cá khô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Rau nhút xào tỏi miền Tây", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 35000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau nhút tươi tuốt bấc cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm đập dập", amount: 25, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút đường muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch rau nhút, nhặt bỏ phần phao trắng rồi để ráo.", voiceText: "Bước 1. Nhặt và rửa sạch rau nhút.", timerSeconds: 180 },
      { text: "Phi thơm tỏi, đảo nhanh rau nhút lửa lớn 2 phút cho xanh giòn.", voiceText: "Bước 2. Xào nhanh rau nhút với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành rau nhút xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh ít trần đậu xanh", category: "Tráng miệng", emoji: "🍨", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: true,
    costVnd: 55000, calories: 290, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bột nếp dẻo", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh cà vỏ hấp chín", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mỡ hành boa-rô & nước tương ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Sên đậu xanh tán nhuyễn với chút muối tiêu và hành boa-rô, vo viên nhân tròn.", voiceText: "Bước 1. Làm nhân đậu xanh vo viên.", timerSeconds: 360 },
      { text: "Nhồi bột nếp với nước ấm cho dẻo mịn, bọc kín viên nhân tròn.", voiceText: "Bước 2. Bọc nhân vào vỏ bột nếp.", timerSeconds: 600 },
      { text: "Hấp cách thủy 15 phút trên lá chuối thoa dầu, phết mỡ hành dùng nóng.", voiceText: "Bước 3. Hấp chín bánh ít trần 15 phút.", timerSeconds: 900 }
    ]
  }
]);
