// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 7/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Bún sườn chua Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 420, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt miếng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín & quả sấu (hoặc me)", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi, dọc mùng & hành mùi", amount: 650, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non rồi ninh lửa nhỏ 30 phút lấy nước dùng ngọt.", voiceText: "Bước 1. Ninh mềm sườn non 30 phút.", timerSeconds: 1800 },
      { text: "Xào cà chua với hành khô trút vào nồi cùng sấu (hoặc me) nấu thêm 8 phút cho chua thanh.", voiceText: "Bước 2. Nấu cà chua và sấu lấy vị chua thanh.", timerSeconds: 480 },
      { text: "Trụng bún và dọc mùng, xếp sườn non rồi chan nước dùng nóng rắc hành mùi.", voiceText: "Bước 3. Chan nước dùng nóng vào tô bún sườn chua.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả cá thu thì là Hải Phòng", category: "Chiên/Nướng", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá thu tươi nạo thịt", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ gáy heo thái hạt lựu", amount: 60, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thì là, hành lá, tiêu & nước mắm", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xay/quết dẻo thịt cá thu với mỡ heo, thì là, hành lá, tiêu và nước mắm ngon.", voiceText: "Bước 1. Quết dẻo chả cá thu với thì là.", timerSeconds: 480 },
      { text: "Nặn miếng tròn dẹt vừa ăn.", voiceText: "Bước 2. Nặn chả cá tròn dẹt.", timerSeconds: 180 },
      { text: "Chiên ngập dầu lửa vừa 8–10 phút cho vàng giòn thơm lừng.", voiceText: "Bước 3. Chiên vàng chả cá thu.", timerSeconds: 600 }
    ]
  },
  {
    title: "Gà rang muối sả lá chanh", category: "Chiên/Nướng", emoji: "🍗", cookTime: 35, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 135000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi gà hoặc cánh gà chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả xé sợi & lá chanh thái chỉ", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bột muối rang & bột năng", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áo lớp bột năng mỏng lên gà, chiên vàng giòn khoảng 12 phút rồi vớt ra.", voiceText: "Bước 1. Chiên vàng giòn thịt gà.", timerSeconds: 720 },
      { text: "Chiên giòn sả xé sợi và lá chanh rồi để ráo dầu.", voiceText: "Bước 2. Chiên giòn sả và lá chanh.", timerSeconds: 180 },
      { text: "Xóc đều gà nóng với bột muối rang, sả và lá chanh giòn.", voiceText: "Bước 3. Xóc gà với bột muối rang thơm.", timerSeconds: 120 }
    ]
  },
  {
    title: "Cá trắm kho dưa cải", category: "Kho", emoji: "🐟", cookTime: 50, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 118000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá trắm cắt khúc dày", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa cải muối chua vắt ráo", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt ba chỉ, nước hàng, nước mắm & gừng", amount: 150, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Lót dưa cải chua và thịt ba chỉ dưới đáy nồi, xếp cá trắm lên trên.", voiceText: "Bước 1. Lót dưa cải và xếp cá trắm.", timerSeconds: 240 },
      { text: "Rưới nước mắm, nước hàng, gừng và nước sôi xâm xấp, kho lửa nhỏ 35 phút.", voiceText: "Bước 2. Kho cá với dưa cải 35 phút.", timerSeconds: 2100 },
      { text: "Nước kho cạn sệt chua mặn hài hòa thì rắc tiêu và ớt.", voiceText: "Bước 3. Hoàn thành cá trắm kho dưa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh bí đỏ nấu xương heo", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 92000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Xương sườn hoặc xương cục heo", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bí đỏ gọt vỏ cắt khối", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá & mùi tàu", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch xương heo rồi hầm lửa nhỏ 25 phút lấy nước dùng ngọt.", voiceText: "Bước 1. Hầm xương heo 25 phút.", timerSeconds: 1500 },
      { text: "Thả bí đỏ vào nấu thêm 12 phút cho chín mềm bùi.", voiceText: "Bước 2. Nấu mềm bí đỏ.", timerSeconds: 720 },
      { text: "Nêm vừa miệng, thêm hành lá và mùi tàu rồi tắt bếp.", voiceText: "Bước 3. Thêm hành mùi và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt bò xào măng trúc", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 280, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng trúc tươi luộc sơ chẻ đôi", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, lá lốt & tiêu xay", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào tái thịt bò lửa lớn rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào săn măng trúc rồi cho bò và lá lốt thái sợi đảo đều 1 phút, tắt bếp.", voiceText: "Bước 3. Xào măng trúc với bò và lá lốt.", timerSeconds: 240 }
    ]
  },
  {
    title: "Nộm đu đủ xanh bò khô Hà Nội", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 95000, calories: 230, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đu đủ xanh & cà rốt bào sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt bò khô xé sợi", amount: 120, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau kinh giới, húng quế & lạc rang", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm đu đủ xanh và cà rốt trong nước muối loãng đá lạnh 10 phút rồi vắt ráo.", voiceText: "Bước 1. Ngâm giòn đu đủ và cà rốt.", timerSeconds: 600 },
      { text: "Pha nước trộn nộm chua ngọt hài hòa từ giấm/chanh, đường, nước mắm và tỏi ớt.", voiceText: "Bước 2. Pha nước trộn nộm chua ngọt.", timerSeconds: 120 },
      { text: "Trộn đều đu đủ, bò khô, rau thơm rồi rắc lạc rang giã dập.", voiceText: "Bước 3. Trộn đều nộm bò khô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh cuốn nhân thịt chả quế", category: "Gỏi/Cuốn", emoji: "🥢", cookTime: 35, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 88000, calories: 330, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bột bánh cuốn pha sẵn", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo bằm & mộc nhĩ", amount: 220, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chả quế chiên thơm & hành phi", amount: 180, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Xào chín thịt bằm với mộc nhĩ băm nhỏ, nêm nước mắm và tiêu.", voiceText: "Bước 1. Xào nhân thịt mộc nhĩ.", timerSeconds: 360 },
      { text: "Tráng lớp bột mỏng trên chảo chống dính có nắp 40 giây, lấy ra cuộn nhân.", voiceText: "Bước 2. Tráng bánh cuốn và cuộn nhân.", timerSeconds: 900 },
      { text: "Xếp chả quế cắt lát, rắc hành phi và chan nước mắm ấm.", voiceText: "Bước 3. Dọn kèm chả quế và hành phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo đậu xanh thịt bằm", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 40, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 68000, calories: 310, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Gạo tẻ & đậu xanh cà vỏ", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt nạc heo bằm", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, tía tô & tiêu xay", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh mềm gạo tẻ và đậu xanh khoảng 30 phút cho cháo nhừ sánh.", voiceText: "Bước 1. Ninh nhừ gạo và đậu xanh.", timerSeconds: 1800 },
      { text: "Xào chín thơm thịt bằm với hành tím và chút nước mắm.", voiceText: "Bước 2. Xào thơm thịt bằm.", timerSeconds: 240 },
      { text: "Múc cháo nóng ra bát, xếp thịt bằm, hành lá tía tô và tiêu xay.", voiceText: "Bước 3. Hoàn thành tô cháo nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh cải cúc nấu tôm nõn", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 72000, calories: 120, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau cải cúc (tần ô) cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm nõn tươi băm sơ", amount: 160, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi & hành tím", amount: 25, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn tôm nõn với chút nước mắm.", voiceText: "Bước 1. Xào thơm tôm nõn.", timerSeconds: 180 },
      { text: "Đổ nước đun sôi, thả cải cúc vào nấu nhanh 2 phút cho xanh ngọt.", voiceText: "Bước 2. Nấu nhanh cải cúc.", timerSeconds: 120 },
      { text: "Thêm gừng sợi, tiêu rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm gừng sợi và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu phụ om nấm hương chay", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 52000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ chiên cắt khối", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Nấm hương tươi & cà rốt tỉa hoa", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu mè & hành boa-rô", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, xào nấm hương và cà rốt 3 phút.", voiceText: "Bước 1. Xào thơm nấm hương và cà rốt.", timerSeconds: 180 },
      { text: "Cho đậu phụ vào cùng nước tương, chút nước lọc om nhỏ lửa 10 phút.", voiceText: "Bước 2. Om đậu phụ với nấm 10 phút.", timerSeconds: 600 },
      { text: "Rưới vài giọt dầu mè rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành đậu phụ om nấm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè đỗ đen đá Hà Nội", category: "Tráng miệng", emoji: "🍨", cookTime: 50, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 45000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu đen xanh lòng ngâm mềm", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường hoa mai & chút muối", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dừa nạo sợi & trân châu dừa", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hầm đậu đen với nước lửa nhỏ 40 phút đến khi chín mềm không nát vỏ.", voiceText: "Bước 1. Hầm mềm đậu đen 40 phút.", timerSeconds: 2400 },
      { text: "Vớt hạt đậu xào nhẹ với đường hoa mai cho thấm ngọt rồi đổ nước đậu vào.", voiceText: "Bước 2. Xào thấm đậu đen với đường.", timerSeconds: 300 },
      { text: "Để nguội, múc ra cốc thêm đá bào, trân châu và dừa nạo sợi.", voiceText: "Bước 3. Thêm đá và dừa nạo thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bánh xèo tôm nhảy Bình Định", category: "Chiên/Nướng", emoji: "🥞", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột gạo pha nước & chút bột nghệ", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm đất tươi nhỏ", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giá đỗ, hành lá, bánh tráng & rau sống", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hòa bột gạo với nước, chút muối và hành lá cắt nhỏ để nghỉ 15 phút.", voiceText: "Bước 1. Pha bột bánh xèo và để nghỉ.", timerSeconds: 900 },
      { text: "Đảo tôm đất trong chảo nhỏ nóng, đổ lớp bột mỏng xoay đều, thêm giá đậy nắp 2 phút rồi chiên giòn.", voiceText: "Bước 2. Đổ bánh xèo tôm nhảy giòn rụm.", timerSeconds: 900 },
      { text: "Cuốn bánh xèo cùng bánh tráng, xoài xanh, rau sống chấm nước mắm tỏi ớt.", voiceText: "Bước 3. Cuốn bánh xèo với rau sống.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún bò giò heo Huế", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 85, difficulty: "Khó", region: "Miền Trung", isVeg: false,
    costVnd: 175000, calories: 540, spicy: 2, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Giò heo khoanh & bắp bò", amount: 850, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún sợi to", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả cây, mắm ruốc Huế, dầu điều & sa tế", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sạch giò heo và bắp bò, ninh với sả cây đập dập 60 phút.", voiceText: "Bước 1. Ninh giò heo và bắp bò với sả.", timerSeconds: 3600 },
      { text: "Pha loãng mắm ruốc lọc trong đổ vào nồi nước dùng cùng dầu điều và sa tế.", voiceText: "Bước 2. Nêm mắm ruốc và sa tế cay thơm.", timerSeconds: 480 },
      { text: "Trụng bún sợi to, xếp giò heo, bắp bò thái lát rồi chan nước dùng nóng.", voiceText: "Bước 3. Trình bày tô bún bò giò heo.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá thu sốt cà chua Hội An", category: "Kho", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 330, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá thu cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín băm nhỏ", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, thì là & nước mắm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên vàng sơ cá thu hai mặt rồi vớt ra đĩa.", voiceText: "Bước 1. Chiên sơ cá thu vàng hai mặt.", timerSeconds: 420 },
      { text: "Xào nhừ cà chua với hành tím, nêm nước mắm đường tạo xốt sánh đỏ.", voiceText: "Bước 2. Nấu xốt cà chua đỏ sánh.", timerSeconds: 360 },
      { text: "Thả cá thu vào rim 10 phút cho thấm xốt, rắc thì là và hành lá.", voiceText: "Bước 3. Rim cá thu thấm xốt cà.", timerSeconds: 600 }
    ]
  },
  {
    title: "Cơm hến cay Đà Nẵng", category: "Gia đình", emoji: "🍚", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 75000, calories: 340, spicy: 2, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Thịt hến tươi đãi sạch", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cơm nguội tơi", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau sống, bắp chuối, tóp mỡ, đậu phộng & ớt chưng", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tỏi, xào thịt hến với dầu điều và chút mắm ruốc cay.", voiceText: "Bước 1. Xào thịt hến cay thơm.", timerSeconds: 300 },
      { text: "Làm nóng nước luộc hến với gừng đập dập để chan riêng.", voiceText: "Bước 2. Hâm nóng nước luộc hến.", timerSeconds: 240 },
      { text: "Xếp cơm nguội, rau sống, bắp chuối, hến xào, tóp mỡ đậu phộng và chan chút nước hến nóng.", voiceText: "Bước 3. Trình bày tô cơm hến cay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả cá Nha Trang hấp gừng", category: "Gia đình", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 105000, calories: 230, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá tươi Nha Trang", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi, hành lá & tiêu xanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm ớt xanh chấm kèm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Dàn đều chả cá ra đĩa sâu lòng, rắc gừng sợi, hành lá và tiêu xanh lên mặt.", voiceText: "Bước 1. Xếp chả cá và gừng sợi ra đĩa.", timerSeconds: 180 },
      { text: "Hấp cách thủy 15 phút cho chả cá chín phồng thơm ngọt.", voiceText: "Bước 2. Hấp chín chả cá trong 15 phút.", timerSeconds: 900 },
      { text: "Cắt miếng vừa ăn, chấm nước mắm ớt xanh.", voiceText: "Bước 3. Cắt miếng và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mì Quảng gà sả nghệ", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 125000, calories: 440, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, nghệ tươi & củ nén", amount: 70, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sợi mì Quảng, đậu phộng rang & bánh tráng nướng", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với sả băm, nghệ tươi, củ nén, nước mắm và tiêu 20 phút.", voiceText: "Bước 1. Ướp gà với sả nghệ củ nén.", timerSeconds: 1200 },
      { text: "Xào săn gà rồi đổ nước xâm xấp kho chín mềm 20 phút.", voiceText: "Bước 2. Nấu nước nhưn gà xâm xấp.", timerSeconds: 1200 },
      { text: "Xếp mì Quảng lên rau sống, chan ít nước nhưn, rắc đậu phộng và bánh tráng nướng.", voiceText: "Bước 3. Trình bày tô mì Quảng gà.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá mú miền Trung", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 165000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá mú tươi cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa & me chín", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ngò gai, hành lá & ớt xanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ cà chua và dứa với hành tím rồi đổ nước me đun sôi.", voiceText: "Bước 1. Nấu nước dùng chua thanh.", timerSeconds: 360 },
      { text: "Thả cá mú vào nấu chín 10 phút và vớt sạch bọt.", voiceText: "Bước 2. Nấu chín cá mú 10 phút.", timerSeconds: 600 },
      { text: "Nêm vừa miệng, thêm ngò gai và ớt xanh rồi dùng nóng.", voiceText: "Bước 3. Thêm ngò gai và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt heo kho mắm ruốc sả", category: "Kho", emoji: "🥩", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 95000, calories: 390, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo cắt miếng nhỏ", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mắm ruốc Huế ngon", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Sả băm, ớt hiểm băm & đường", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào thịt ba chỉ trên lửa vừa cho ra mỡ và săn cạnh.", voiceText: "Bước 1. Xào săn thịt ba chỉ.", timerSeconds: 360 },
      { text: "Cho sả băm và ớt hiểm vào đảo thơm vàng.", voiceText: "Bước 2. Phi thơm sả ớt cùng thịt.", timerSeconds: 240 },
      { text: "Hòa tan mắm ruốc với đường và ít nước đổ vào rim lửa nhỏ 10 phút cho kẹo bóng.", voiceText: "Bước 3. Rim thịt thấm mắm ruốc sả.", timerSeconds: 600 }
    ]
  },
  {
    title: "Bò bóp thấu miền Trung", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 145000, calories: 255, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Khế chua, chuối chát & hành tây thái mỏng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau thơm, mè rang & nước mắm chanh ớt", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần tái thịt bò trong nước sôi có gừng 1 phút rồi để ráo.", voiceText: "Bước 1. Chần tái thịt bò.", timerSeconds: 60 },
      { text: "Ngâm chuối chát và khế chua trong nước chanh đá 5 phút cho trắng giòn.", voiceText: "Bước 2. Ngâm giòn chuối chát và khế.", timerSeconds: 300 },
      { text: "Trộn đều bò tái, khế, chuối chát, hành tây với nước mắm chanh đường và rắc mè rang.", voiceText: "Bước 3. Trộn đều bò bóp thấu.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mực xào cần tỏi miền Trung", category: "Xào", emoji: "🦑", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 138000, calories: 215, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực ống tươi cắt khoanh", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cần tây, hành tây & cà chua", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, nước mắm & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh mực ống với gừng 30 giây cho ráo nước và giòn ngọt.", voiceText: "Bước 1. Chần nhanh mực ống.", timerSeconds: 30 },
      { text: "Phi thơm tỏi, xào cần tây, hành tây và cà chua trên lửa lớn 3 phút.", voiceText: "Bước 2. Xào thơm cần tây và hành tây.", timerSeconds: 180 },
      { text: "Trút mực vào đảo nhanh tay 1 phút, nêm nước mắm tiêu rồi tắt bếp.", voiceText: "Bước 3. Đảo đều mực và tắt bếp.", timerSeconds: 60 }
    ]
  },
  {
    title: "Đậu hũ um nấm rơm chay", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 55000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên cắt miếng", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Nấm rơm búp rửa sạch", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu điều & hành boa-rô", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô với dầu điều, xào nấm rơm 3 phút.", voiceText: "Bước 1. Xào thơm nấm rơm.", timerSeconds: 180 },
      { text: "Cho đậu hũ, nước tương, đường và ít nước lọc vào um nhỏ lửa 12 phút.", voiceText: "Bước 2. Um đậu hũ với nấm rơm 12 phút.", timerSeconds: 720 },
      { text: "Rắc tiêu và tắt bếp dùng nóng với cơm.", voiceText: "Bước 3. Hoàn thành đậu hũ um nấm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè đậu ván Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 45, difficulty: "Trung bình", region: "Miền Trung", isVeg: true,
    costVnd: 52000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu ván khô ngâm nở bóc vỏ", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột năng, đường trắng & lá dứa", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa béo", amount: 150, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hấp chín đậu ván khoảng 25 phút cho hạt mềm bở mà vẫn nguyên hạt.", voiceText: "Bước 1. Hấp chín mềm đậu ván.", timerSeconds: 1500 },
      { text: "Nấu nước đường với lá dứa, xuống bột năng cho sánh trong rồi thả đậu ván đảo nhẹ.", voiceText: "Bước 2. Nấu chè sánh với đậu ván.", timerSeconds: 420 },
      { text: "Múc ra chén rưới nước cốt dừa béo thơm.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Phở bò viên Sài Gòn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 70, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 155000, calories: 470, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Xương ống bò & bò viên ngon", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh phở tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Quế, hồi, thảo quả, giá đỗ & húng quế", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch xương bò, hầm cùng gừng hành nướng và quế hồi thảo quả trong 50 phút.", voiceText: "Bước 1. Hầm nước dùng xương bò thơm lừng.", timerSeconds: 3000 },
      { text: "Nêm nước dùng vừa miệng rồi thả bò viên cắt đôi vào nấu nóng 5 phút.", voiceText: "Bước 2. Thả bò viên vào nước dùng.", timerSeconds: 300 },
      { text: "Trụng bánh phở, chan nước dùng nóng ăn kèm giá, húng quế, tương đen và tương ớt.", voiceText: "Bước 3. Trình bày tô phở bò viên.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu khô thịt bằm Sài Gòn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 115000, calories: 460, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Hủ tiếu dai tươi", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo bằm, tôm luộc & trứng cút", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xốt dầu hào tương đen, giá hẹ & tỏi phi", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào thơm thịt heo bằm với tỏi phi, nước tương và chút tiêu.", voiceText: "Bước 1. Xào thơm thịt heo bằm.", timerSeconds: 300 },
      { text: "Pha xốt trộn hủ tiếu từ tương đen, dầu hào, nước tương, đường và dầu tỏi phi.", voiceText: "Bước 2. Pha xốt trộn hủ tiếu khô.", timerSeconds: 180 },
      { text: "Trụng hủ tiếu trộn đều xốt, xếp tôm, thịt bằm, trứng cút và dọn kèm chén nước súp nóng.", voiceText: "Bước 3. Trình bày tô hủ tiếu khô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà kho gừng nước dừa", category: "Kho", emoji: "🍗", cookTime: 40, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 120000, calories: 365, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi & nước dừa tươi", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường & tiêu xay", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với gừng thái sợi, nước mắm và đường 15 phút.", voiceText: "Bước 1. Ướp gà với gừng và nước mắm.", timerSeconds: 900 },
      { text: "Xào săn gà rồi đổ nước dừa tươi kho lửa nhỏ 25 phút cho sánh bóng.", voiceText: "Bước 2. Kho gà với nước dừa tươi.", timerSeconds: 1500 },
      { text: "Rắc tiêu và hành lá rồi dùng nóng với cơm.", voiceText: "Bước 3. Hoàn thành gà kho gừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá diêu hồng chiên xù mắm me", category: "Chiên/Nướng", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá diêu hồng nguyên con làm sạch", amount: 850, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước cốt me, nước mắm, đường & tỏi ớt", amount: 5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Rau thơm & dưa leo ăn kèm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Thấm khô cá, chiên ngập dầu lửa vừa 15 phút cho vàng giòn đều hai mặt.", voiceText: "Bước 1. Chiên giòn cá diêu hồng.", timerSeconds: 900 },
      { text: "Phi thơm tỏi ớt, nấu sôi nước cốt me với nước mắm và đường cho sánh kẹo.", voiceText: "Bước 2. Nấu xốt mắm me chua ngọt.", timerSeconds: 240 },
      { text: "Rưới xốt mắm me lên mặt cá giòn rồi dọn nóng ngay.", voiceText: "Bước 3. Rưới xốt mắm me lên cá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm đất kho tàu", category: "Kho", emoji: "🦐", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm đất tươi cắt râu", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ cắt nhỏ & gạch tôm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi, nước mắm, tỏi băm & tiêu", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào săn thịt ba chỉ cho ra bớt mỡ rồi cho tỏi băm phi thơm.", voiceText: "Bước 1. Xào săn thịt ba chỉ với tỏi.", timerSeconds: 300 },
      { text: "Cho tôm đất vào đảo đỏ hồng, đổ nước dừa tươi, nước mắm và đường kho nhỏ lửa 15 phút.", voiceText: "Bước 2. Kho tôm tàu với nước dừa.", timerSeconds: 900 },
      { text: "Nước kho kẹo bóng đỏ cam thì rắc hành lá và tiêu.", voiceText: "Bước 3. Hoàn thành tôm đất kho tàu.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò kho tiêu xanh bánh mì", category: "Kho", emoji: "🥩", cookTime: 70, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 168000, calories: 450, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bắp bò hoặc gân bò cắt khối", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh nhánh & hành tím", amount: 45, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Khoai tây, cà rốt & bánh mì giòn", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tiêu xanh đập dập, nước tương, dầu hào và tỏi băm 20 phút.", voiceText: "Bước 1. Ướp thịt bò với tiêu xanh.", timerSeconds: 1200 },
      { text: "Xào săn bò rồi đổ nước xâm xấp hầm nhỏ lửa 40 phút cho mềm gân.", voiceText: "Bước 2. Hầm bò tiêu xanh 40 phút.", timerSeconds: 2400 },
      { text: "Thả khoai tây và cà rốt nấu thêm 12 phút cho sánh bùi rồi chấm bánh mì nóng.", voiceText: "Bước 3. Nấu khoai tây và dùng kèm bánh mì.", timerSeconds: 720 }
    ]
  },
  {
    title: "Sườn xào dứa chua ngọt", category: "Xào", emoji: "🍖", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt miếng vừa", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa, cà chua & ớt chuông", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tương cà, nước mắm & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ sườn non rồi chiên vàng nhẹ hai mặt.", voiceText: "Bước 1. Chần và chiên vàng sườn non.", timerSeconds: 600 },
      { text: "Xào dứa, cà chua, ớt chuông với tương cà và nước mắm đường.", voiceText: "Bước 2. Xào xốt dứa cà chua.", timerSeconds: 300 },
      { text: "Cho sườn vào đảo đều rim 10 phút cho thấm xốt chua ngọt rồi tắt bếp.", voiceText: "Bước 3. Rim sườn thấm xốt chua ngọt.", timerSeconds: 600 }
    ]
  },
  {
    title: "Canh khổ qua cá thác lác", category: "Canh", emoji: "🥒", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 98000, calories: 190, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khổ qua (mướp đắng) thái lát mỏng", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Chả cá thác lác tươi quết dai", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, ngò rí & tiêu xay", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Quết chả cá thác lác với đầu hành, nước mắm và tiêu cho dẻo dai.", voiceText: "Bước 1. Quết dai chả cá thác lác.", timerSeconds: 240 },
      { text: "Đun sôi nước, múc từng viên cá thả vào nấu chín nổi lên rồi cho khổ qua nấu 4 phút.", voiceText: "Bước 2. Nấu chả cá với khổ qua.", timerSeconds: 420 },
      { text: "Nêm vừa miệng, thêm hành ngò và tiêu rồi tắt bếp.", voiceText: "Bước 3. Thêm hành ngò và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi tôm thịt ngó sen", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 130000, calories: 250, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Ngó sen tươi chẻ sợi ngâm giòn", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm luộc & thịt ba chỉ luộc", amount: 320, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt, rau răm, đậu phộng rang & phồng tôm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm ngó sen và cà rốt trong nước đá chanh 10 phút cho trắng giòn.", voiceText: "Bước 1. Ngâm giòn ngó sen và cà rốt.", timerSeconds: 600 },
      { text: "Pha nước mắm trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều ngó sen, tôm thịt, rau răm, rắc đậu phộng rang ăn kèm phồng tôm.", voiceText: "Bước 3. Trộn đều gỏi ngó sen.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ chiên giòn xóc sả", category: "Chay", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 38000, calories: 225, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ trắng cắt khối vuông", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt hiểm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hạt nêm chay & tiêu xay", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên đậu hũ ngập dầu lửa vừa cho phồng vàng giòn các mặt.", voiceText: "Bước 1. Chiên vàng giòn đậu hũ.", timerSeconds: 480 },
      { text: "Phi vàng sả băm với ớt rồi trút đậu hũ vào xóc đều với hạt nêm chay.", voiceText: "Bước 2. Xóc đậu hũ với sả băm.", timerSeconds: 180 },
      { text: "Dọn nóng chấm nước tương ớt.", voiceText: "Bước 3. Hoàn thành đậu hũ xóc sả.", timerSeconds: 0 }
    ]
  },
  {
    title: "Rau lang xào tỏi chay", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 30000, calories: 105, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đọt rau lang tươi nhặt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm đập dập", amount: 25, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh rau lang qua nước sôi có chút muối 1 phút rồi vớt ráo.", voiceText: "Bước 1. Chần nhanh rau lang.", timerSeconds: 60 },
      { text: "Phi thơm tỏi, cho rau lang vào đảo nhanh tay lửa lớn 2 phút.", voiceText: "Bước 2. Xào nhanh rau lang với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành rau lang xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè đậu trắng nước cốt dừa", category: "Tráng miệng", emoji: "🍨", cookTime: 55, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 52000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu trắng ngâm mềm", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Gạo nếp & đường trắng", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa béo & lá dứa", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc mềm đậu trắng khoảng 35 phút cho bở hạt.", voiceText: "Bước 1. Hầm mềm đậu trắng.", timerSeconds: 2100 },
      { text: "Nấu chín gạo nếp với lá dứa rồi cho đậu trắng và đường vào đảo nhẹ sánh dẻo.", voiceText: "Bước 2. Nấu chè nếp với đậu trắng.", timerSeconds: 900 },
      { text: "Múc ra chén chan nước cốt dừa nấu sệt béo ngậy.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà nướng mật ong Tây Nguyên", category: "Chiên/Nướng", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 145000, calories: 410, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta chặt đôi hoặc đùi gà", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mật ong rừng, sả tỏi & nước mắm", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Muối tiêu chanh & dưa leo", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp gà với mật ong, sả tỏi băm và nước mắm 25 phút.", voiceText: "Bước 1. Ướp gà với mật ong rừng.", timerSeconds: 1500 },
      { text: "Nướng gà ở 190°C khoảng 20 phút, phết thêm mật ong giữa chừng cho da bóng đẹp.", voiceText: "Bước 2. Nướng gà bóng vàng 20 phút.", timerSeconds: 1200 },
      { text: "Chặt miếng vừa ăn chấm muối tiêu chanh.", voiceText: "Bước 3. Chặt gà và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lăng om chuối đậu", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 175000, calories: 350, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lăng tươi cắt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chuối xanh & đậu phụ chiên", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nghệ tươi, mẻ, lá lốt & tía tô", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá lăng với nghệ, mẻ lọc và chút nước mắm 15 phút.", voiceText: "Bước 1. Ướp cá lăng với nghệ mẻ.", timerSeconds: 900 },
      { text: "Om chuối xanh với đậu phụ chiên 18 phút rồi thả cá lăng vào nấu thêm 12 phút.", voiceText: "Bước 2. Om chuối đậu với cá lăng.", timerSeconds: 1800 },
      { text: "Thả lá lốt, tía tô thái nhỏ rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm rau thơm và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Heo nướng lá chanh Đắk Lắk", category: "Chiên/Nướng", emoji: "🥩", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 130000, calories: 390, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ hoặc nạc dăm thái lát", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá chanh non, sả băm & ớt hiểm", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt heo với lá chanh băm nhỏ, sả, ớt và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt heo với lá chanh.", timerSeconds: 1200 },
      { text: "Nướng ở 195°C khoảng 15 phút đến khi vàng thơm xém cạnh.", voiceText: "Bước 2. Nướng thịt heo 15 phút.", timerSeconds: 900 },
      { text: "Dọn nóng ăn kèm cơm lam hoặc rau sống.", voiceText: "Bước 3. Thưởng thức thịt nướng lá chanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh măng nứa nấu gà", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 130000, calories: 320, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng nứa tươi luộc kỹ", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò gai & tiêu", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào săn thịt gà với hành tím và chút nước mắm.", voiceText: "Bước 1. Xào săn thịt gà.", timerSeconds: 300 },
      { text: "Cho măng nứa và nước vào nấu lửa nhỏ 25 phút cho mềm ngọt.", voiceText: "Bước 2. Nấu gà với măng nứa 25 phút.", timerSeconds: 1500 },
      { text: "Nêm vừa miệng, thêm ngò gai hành lá rồi múc nóng.", voiceText: "Bước 3. Hoàn thành canh măng nứa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào cà đắng Tây Nguyên", category: "Xào", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 140000, calories: 260, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà đắng tươi bổ tư ngâm nước muối", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả băm, ớt hiểm & tỏi băm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, nước mắm và tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào cà đắng với sả ớt trên lửa vừa 5 phút cho mềm.", voiceText: "Bước 2. Xào thơm cà đắng với sả ớt.", timerSeconds: 300 },
      { text: "Cho thịt bò vào đảo nhanh tay 1–2 phút lửa lớn rồi tắt bếp.", voiceText: "Bước 3. Đảo đều thịt bò và hoàn thành.", timerSeconds: 120 }
    ]
  },
  {
    title: "Cơm rang dưa bò Đà Lạt", category: "Xào", emoji: "🍚", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 115000, calories: 490, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Cơm nguội hạt tơi", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt bò thái nhỏ & dưa cải chua", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà, tỏi băm & hành lá", amount: 2, unit: "quả", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Xào nhanh thịt bò với tỏi rồi trút ra để riêng, xào dưa cải chua cho săn.", voiceText: "Bước 1. Xào thịt bò và dưa cải chua.", timerSeconds: 360 },
      { text: "Rang cơm nguội với trứng gà lửa lớn cho hạt cơm tơi vàng.", voiceText: "Bước 2. Rang cơm với trứng cho tơi hạt.", timerSeconds: 420 },
      { text: "Trộn dưa chua, thịt bò và hành lá vào đảo đều 2 phút rồi tắt bếp.", voiceText: "Bước 3. Trộn đều cơm rang dưa bò.", timerSeconds: 120 }
    ]
  },
  {
    title: "Súp bắp cua Đà Lạt", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 220, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Thịt cua biển gỡ sẵn", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hạt bắp mỹ tươi & nấm đông cô", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Trứng gà & bột năng", amount: 2, unit: "quả", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Nấu nước dùng gà với hạt bắp mỹ và nấm đông cô cắt nhỏ 12 phút.", voiceText: "Bước 1. Nấu nước dùng với bắp và nấm.", timerSeconds: 720 },
      { text: "Thả thịt cua vào, xuống bột năng pha loãng tạo độ sánh mượt.", voiceText: "Bước 2. Thả thịt cua và tạo độ sánh.", timerSeconds: 240 },
      { text: "Đổ từ từ lòng trắng trứng đánh tan khuấy tạo vân đẹp, rắc tiêu ngò.", voiceText: "Bước 3. Tạo vân trứng và múc nóng.", timerSeconds: 120 }
    ]
  },
  {
    title: "Rau cải mèo xào tỏi", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 35000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau cải mèo tươi cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & gừng thái sợi", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch rau cải mèo rồi vắt ráo nước.", voiceText: "Bước 1. Rửa sạch rau cải mèo.", timerSeconds: 120 },
      { text: "Phi thơm tỏi và gừng sợi, cho rau cải mèo đảo nhanh lửa lớn 3 phút.", voiceText: "Bước 2. Xào nhanh rau cải mèo.", timerSeconds: 180 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Nêm nếm và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nấm đông cô xào bông cải xanh", category: "Chay", emoji: "🍄", cookTime: 18, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 58000, calories: 130, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông cải xanh Đà Lạt tách nhánh", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô tươi cắt khứa", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào chay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh bông cải xanh 1 phút rồi ngâm nước mát cho xanh giòn.", voiceText: "Bước 1. Chần nhanh bông cải xanh.", timerSeconds: 60 },
      { text: "Phi thơm tỏi, xào nấm đông cô 3 phút rồi cho bông cải xanh vào đảo đều.", voiceText: "Bước 2. Xào nấm đông cô với bông cải.", timerSeconds: 240 },
      { text: "Nêm dầu hào chay và chút tiêu rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành món xào chay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi bưởi tôm thịt Tây Nguyên", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tép bưởi tách múi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm luộc & thịt ba chỉ luộc", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, cà rốt & đậu phộng rang", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Pha nước mắm trộn gỏi chua ngọt tỏi ớt hài hòa.", voiceText: "Bước 1. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn nhẹ tép bưởi với tôm thịt, cà rốt và rau răm.", voiceText: "Bước 2. Trộn nhẹ tép bưởi và tôm thịt.", timerSeconds: 180 },
      { text: "Rắc đậu phộng rang giã dập rồi dùng ngay.", voiceText: "Bước 3. Rắc đậu phộng và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo trắng cá khô tiêu", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 68000, calories: 270, spicy: 1, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Gạo tẻ thơm & lá dứa", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cá khô nhỏ (cá cơm/cá bống khô)", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước mắm, đường, tiêu đen & ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh gạo với lá dứa 25 phút cho hạt cháo nở mềm thơm.", voiceText: "Bước 1. Ninh cháo trắng lá dứa.", timerSeconds: 1500 },
      { text: "Rim cá khô với nước mắm đường, tiêu đen và ớt đến khi kẹo bóng.", voiceText: "Bước 2. Rim cá khô tiêu đậm đà.", timerSeconds: 420 },
      { text: "Múc cháo trắng nóng ăn kèm cá khô kho tiêu.", voiceText: "Bước 3. Dùng nóng cháo trắng cá khô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Sữa đậu nành nóng Đà Lạt", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 32000, calories: 165, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Đậu nành hạt ngâm nở", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Lá dứa tươi & đường trắng", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xay nhuyễn đậu nành đã ngâm với nước sạch rồi lọc kỹ qua túi vải.", voiceText: "Bước 1. Xay và lọc nước sữa đậu nành.", timerSeconds: 480 },
      { text: "Đun sữa trên lửa nhỏ với lá dứa khoảng 20 phút, hớt bọt thường xuyên.", voiceText: "Bước 2. Nấu chín sữa đậu nành lá dứa.", timerSeconds: 1200 },
      { text: "Thêm đường theo khẩu vị rồi thưởng thức nóng ấm.", voiceText: "Bước 3. Nêm đường và dùng nóng.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Lẩu cá thác lác khổ qua", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 270, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Chả cá thác lác tươi quết dai", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Khổ qua (mướp đắng) bào mỏng", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm rơm, xương heo ninh nước & bún tươi", amount: 550, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng ngọt thanh với nấm rơm rồi nêm vừa miệng.", voiceText: "Bước 1. Nấu nước lẩu với nấm rơm.", timerSeconds: 600 },
      { text: "Quết dai chả cá thác lác với thì là, đầu hành và tiêu xay.", voiceText: "Bước 2. Quết dai chả cá thác lác.", timerSeconds: 240 },
      { text: "Khi ăn thả từng viên cá thác lác và nhúng khổ qua bào kèm bún tươi.", voiceText: "Bước 3. Nhúng khổ qua và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lóc om dưa cải miền Tây", category: "Canh", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 115000, calories: 295, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa cải chua & cà chua", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt ba chỉ, hành lá & thì là", amount: 150, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Chiên sơ cá lóc cho săn thịt.", voiceText: "Bước 1. Chiên sơ cá lóc.", timerSeconds: 360 },
      { text: "Xào thơm dưa cải chua với cà chua và thịt ba chỉ rồi đổ nước đun sôi.", voiceText: "Bước 2. Xào dưa cải chua cà chua.", timerSeconds: 360 },
      { text: "Thả cá lóc vào om 15 phút cho thấm vị, thêm hành lá và thì là.", voiceText: "Bước 3. Om cá lóc với dưa cải.", timerSeconds: 900 }
    ]
  },
  {
    title: "Ếch kho sả ớt miền Tây", category: "Kho", emoji: "🍛", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 120000, calories: 280, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ếch làm sạch chặt miếng", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, nghệ tươi & ớt hiểm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & nước màu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ếch với sả, nghệ, nước mắm, đường và nước màu 15 phút.", voiceText: "Bước 1. Ướp thịt ếch với sả nghệ.", timerSeconds: 900 },
      { text: "Kho thịt ếch lửa vừa 18 phút đến khi nước kho sệt bám vàng đẹp.", voiceText: "Bước 2. Kho ếch sả ớt 18 phút.", timerSeconds: 1080 },
      { text: "Rắc tiêu và hành lá rồi dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành ếch kho sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm càng xanh hấp nước dừa", category: "Gia đình", emoji: "🦐", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 235000, calories: 225, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Tôm càng xanh tươi nguyên con", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi & sả cây", amount: 400, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Muối tiêu chanh ớt xanh", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch tôm càng xanh, cắt bớt râu rồi xếp vào nồi cùng sả đập dập.", voiceText: "Bước 1. Xếp tôm càng xanh và sả.", timerSeconds: 240 },
      { text: "Đổ nước dừa tươi đậy nắp hấp 10–12 phút cho tôm đỏ au ngọt thịt.", voiceText: "Bước 2. Hấp tôm trong nước dừa 12 phút.", timerSeconds: 720 },
      { text: "Dọn nóng chấm muối tiêu chanh ớt xanh.", voiceText: "Bước 3. Thưởng thức tôm hấp nước dừa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá chép chiên giòn sốt me", category: "Chiên/Nướng", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 125000, calories: 360, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá chép tươi làm sạch", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước cốt me chín & tỏi ớt", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường & hành lá", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thấm khô cá, chiên ngập dầu lửa vừa 15 phút cho vàng giòn đều hai mặt.", voiceText: "Bước 1. Chiên giòn cá chép.", timerSeconds: 900 },
      { text: "Nấu xốt me với nước mắm, đường và tỏi ớt băm cho sánh chua ngọt.", voiceText: "Bước 2. Nấu xốt me chua ngọt.", timerSeconds: 240 },
      { text: "Rưới nóng xốt me lên cá chiên giòn rồi dùng ngay.", voiceText: "Bước 3. Rưới xốt me lên cá chép.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún nước lèo Trà Vinh", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 420, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Mắm bò hóc (hoặc mắm cá linh)", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cá lóc tươi, tôm & huyết luộc", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ngải bún, sả cây, bún tươi & bắp chuối", amount: 650, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu rã mắm lọc trong, đun cùng ngải bún giã dập và sả cây 20 phút.", voiceText: "Bước 1. Nấu nước lèo với ngải bún.", timerSeconds: 1200 },
      { text: "Luộc chín cá lóc gỡ thịt và luộc tôm bóc vỏ.", voiceText: "Bước 2. Sơ chế cá lóc và tôm.", timerSeconds: 480 },
      { text: "Trụng bún, xếp cá tôm huyết, bắp chuối rồi chan nước lèo nóng.", voiceText: "Bước 3. Chan nước lèo nóng vào tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu cá Châu Đốc", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 120000, calories: 380, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Phi lê cá lóc tươi", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hủ tiếu dai tươi", amount: 550, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Giá hẹ, cần tây, gừng & tỏi phi", amount: 180, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hầm xương cá hoặc xương heo với gừng 25 phút lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Nấu nước dùng ngọt trong.", timerSeconds: 1500 },
      { text: "Trụng chín phi lê cá lóc vừa tới để thịt ngọt mềm không nát.", voiceText: "Bước 2. Trụng chín phi lê cá lóc.", timerSeconds: 180 },
      { text: "Trụng hủ tiếu giá hẹ, xếp cá, rắc cần tây tỏi phi rồi chan nước dùng nóng.", voiceText: "Bước 3. Trình bày tô hủ tiếu cá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá linh bông so đũa", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 195, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá linh tươi làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông so đũa bỏ nhụy", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om & tỏi phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me chua thanh với cà chua bổ múi cau.", voiceText: "Bước 1. Nấu nước me cà chua.", timerSeconds: 360 },
      { text: "Thả cá linh nấu 6 phút rồi cho bông so đũa vào nấu thêm 2 phút.", voiceText: "Bước 2. Nấu cá linh và bông so đũa.", timerSeconds: 480 },
      { text: "Nêm chua ngọt, thêm ngò om và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành nồi canh chua.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt nướng chao miền Tây", category: "Chiên/Nướng", emoji: "🍗", cookTime: 50, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 155000, calories: 430, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Đùi vịt hoặc thịt vịt chặt miếng", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chao đỏ & chao trắng tán nhuyễn", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả, tỏi băm, đường & rau sống", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chà sạch vịt với gừng rượu, ướp chao tán nhuyễn, sả tỏi và đường 30 phút.", voiceText: "Bước 1. Ướp thịt vịt với chao đỏ.", timerSeconds: 1800 },
      { text: "Nướng vịt ở 190°C khoảng 22–25 phút, trở mặt đều cho vàng bóng.", voiceText: "Bước 2. Nướng vịt vàng thơm 25 phút.", timerSeconds: 1500 },
      { text: "Dọn nóng chấm nước chao pha chanh ớt.", voiceText: "Bước 3. Thưởng thức vịt nướng chao.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi củ hủ dừa chay", category: "Chay", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 75000, calories: 165, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Củ hủ dừa tươi thái sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ chiên cắt sợi & cà rốt", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, đậu phộng rang & nước mắm chay", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm củ hủ dừa trong nước chanh đá 10 phút cho trắng giòn rồi vắt ráo.", voiceText: "Bước 1. Ngâm giòn củ hủ dừa.", timerSeconds: 600 },
      { text: "Pha nước mắm chay trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi chay.", timerSeconds: 120 },
      { text: "Trộn đều củ hủ dừa, cà rốt, đậu hũ, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi củ hủ dừa chay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bông bí xào tỏi miền Tây", category: "Chay", emoji: "🌼", cookTime: 15, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 42000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông bí tươi tước vỏ bỏ nhụy", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm đập dập", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút đường muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Tước sạch xơ ngoài cọng bông bí, rửa nhẹ để ráo.", voiceText: "Bước 1. Sơ chế sạch bông bí.", timerSeconds: 180 },
      { text: "Phi thơm tỏi, cho bông bí vào đảo nhanh lửa lớn 2–3 phút.", voiceText: "Bước 2. Xào nhanh bông bí với tỏi.", timerSeconds: 180 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay để giữ độ giòn ngọt.", voiceText: "Bước 3. Hoàn thành bông bí xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh bò thốt nốt An Giang", category: "Tráng miệng", emoji: "🍨", cookTime: 50, difficulty: "Trung bình", region: "Miền Tây", isVeg: true,
    costVnd: 65000, calories: 310, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bột gạo tẻ & bột năng", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường thốt nốt An Giang", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa & men nở", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Đun tan đường thốt nốt với nước ấm rồi hòa cùng bột gạo, nước cốt dừa và men nở, ủ 2 giờ.", voiceText: "Bước 1. Pha bột bánh bò thốt nốt và ủ.", timerSeconds: 600 },
      { text: "Đổ bột vào khuôn hấp nóng, hấp cách thủy 25 phút cho bánh nở rễ tre vàng ươm.", voiceText: "Bước 2. Hấp bánh bò chín nở 25 phút.", timerSeconds: 1500 },
      { text: "Cắt miếng vừa ăn, chấm thêm nước cốt dừa béo mặn ngọt.", voiceText: "Bước 3. Cắt bánh và thưởng thức.", timerSeconds: 0 }
    ]
  }
]);
