// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 10/10 (60 món)
// Hoàn tất lộ trình 10/10 = 600 món đặc sản vùng miền Việt Nam!
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Phở xào mềm thịt bò Hà Nội", category: "Xào", emoji: "🍜", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 130000, calories: 450, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bánh phở tươi sợi lớn", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt thăn bò thái mỏng", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cải ngọt, giá đỗ, hành tây & tỏi băm", amount: 300, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào nhanh thịt bò lửa lớn với tỏi và dầu hào cho tái rồi trút ra đĩa.", voiceText: "Bước 1. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào cải ngọt, hành tây và giá đỗ chín tới rồi cho bánh phở vào đảo đều.", voiceText: "Bước 2. Xào rau củ và bánh phở.", timerSeconds: 300 },
      { text: "Đổ thịt bò trở lại đảo nhanh 30 giây, rắc tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Trộn thịt bò và hoàn thành.", timerSeconds: 60 }
    ]
  },
  {
    title: "Bún cá Hải Phòng", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 125000, calories: 410, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Phi lê cá trắm/cá rô & chả cá Hải Phòng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi & dọc mùng", amount: 650, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cà chua, thì là, hành lá & me/giấm bỗng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh xương cá 30 phút lấy nước dùng ngọt, nêm cà chua xào và giấm bỗng.", voiceText: "Bước 1. Ninh nước dùng cá chua thanh.", timerSeconds: 1800 },
      { text: "Chiên vàng giòn phi lê cá tẩm nghệ và chả cá.", voiceText: "Bước 2. Chiên vàng giòn cá và chả cá.", timerSeconds: 480 },
      { text: "Trụng bún, dọc mùng, xếp cá giòn chả cá rồi chan nước nóng rắc thì là.", voiceText: "Bước 3. Trình bày tô bún cá Hải Phòng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả xương sông Hà Nội", category: "Chiên/Nướng", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 85000, calories: 315, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai bằm có chút mỡ", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá xương sông tươi bản to", amount: 25, unit: "lá", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, tiêu & nước mắm ngon", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn thịt bằm với hành tím, nước mắm và tiêu xay để thấm 10 phút.", voiceText: "Bước 1. Trộn nhân thịt bằm gia vị.", timerSeconds: 600 },
      { text: "Cuốn thịt gọn chắc tay vào từng lá xương sông.", voiceText: "Bước 2. Cuốn thịt vào lá xương sông.", timerSeconds: 360 },
      { text: "Rán lửa vừa 8–10 phút đến khi lá thơm xém và thịt chín mềm.", voiceText: "Bước 3. Rán vàng thơm chả xương sông.", timerSeconds: 600 }
    ]
  },
  {
    title: "Cá quả kho chuối xanh", category: "Kho", emoji: "🐟", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá quả (cá lóc) cắt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chuối xanh tước vỏ & thịt ba chỉ", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nghệ tươi, nước mắm, nước hàng & tiêu", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xếp chuối xanh và thịt ba chỉ dưới đáy nồi, đặt cá quả đã ướp nước hàng lên trên.", voiceText: "Bước 1. Lót chuối xanh và xếp cá quả.", timerSeconds: 240 },
      { text: "Đổ nước xâm xấp kho nhỏ lửa 30 phút cho chuối mềm bùi và cá thấm đậm.", voiceText: "Bước 2. Kho cá với chuối xanh 30 phút.", timerSeconds: 1800 },
      { text: "Rắc hành lá và tiêu xay rồi dùng nóng với cơm.", voiceText: "Bước 3. Hoàn thành cá quả kho chuối xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà tần ngải cứu đậu đen", category: "Canh", emoji: "🍗", cookTime: 65, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 135000, calories: 375, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ác hoặc đùi gà ta", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá ngải cứu tươi & đậu đen xanh lòng", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gừng, táo tàu & chút muối", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm mềm đậu đen, rửa sạch ngải cứu và ướp gà với chút muối gừng 15 phút.", voiceText: "Bước 1. Sơ chế và ướp gà.", timerSeconds: 900 },
      { text: "Xếp ngải cứu, đậu đen, táo tàu và gà vào nồi, đổ nước hầm nhỏ lửa 45 phút.", voiceText: "Bước 2. Hầm gà ngải cứu đậu đen 45 phút.", timerSeconds: 2700 },
      { text: "Múc nóng ra bát dùng ấm rất bổ dưỡng.", voiceText: "Bước 3. Hoàn thành món gà tần.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt băm viên rán lá lốt", category: "Chiên/Nướng", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 82000, calories: 330, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai bằm", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá lốt thái nhỏ & hành tím", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Trứng gà, tiêu & nước mắm", amount: 1, unit: "quả", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Trộn đều thịt bằm với lá lốt thái chỉ, hành tím, trứng gà, nước mắm và tiêu.", voiceText: "Bước 1. Trộn thịt bằm với lá lốt.", timerSeconds: 240 },
      { text: "Nặn thành từng viên tròn dẹt vừa ăn.", voiceText: "Bước 2. Nặn viên thịt tròn dẹt.", timerSeconds: 240 },
      { text: "Rán vàng đều hai mặt khoảng 10 phút rồi dùng nóng với cơm.", voiceText: "Bước 3. Rán vàng thơm viên thịt.", timerSeconds: 600 }
    ]
  },
  {
    title: "Canh khoai sọ nấu sườn", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 98000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Khoai sọ gọt vỏ rửa sạch", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá & rau ngổ/mùi tàu", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non rồi ninh lửa nhỏ 25 phút cho mềm.", voiceText: "Bước 1. Ninh mềm sườn non 25 phút.", timerSeconds: 1500 },
      { text: "Thả khoai sọ vào nấu thêm 12 phút cho chín bở sánh nhẹ.", voiceText: "Bước 2. Nấu mềm khoai sọ.", timerSeconds: 720 },
      { text: "Nêm vừa miệng, thêm hành lá và mùi tàu rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh khoai sọ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nộm tai heo dưa chuột", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 95000, calories: 225, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tai heo luộc giòn thái mỏng", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa chuột bỏ ruột & cà rốt thái sợi", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau kinh giới, húng láng & lạc rang", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Pha nước trộn nộm chua ngọt hài hòa từ nước mắm, đường, chanh và tỏi ớt.", voiceText: "Bước 1. Pha nước trộn nộm.", timerSeconds: 120 },
      { text: "Trộn đều tai heo, dưa chuột, cà rốt và rau thơm.", voiceText: "Bước 2. Trộn đều nộm tai heo.", timerSeconds: 180 },
      { text: "Rắc lạc rang giã dập ngay trước khi thưởng thức.", voiceText: "Bước 3. Rắc lạc rang và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo cá chép hành thì là", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 110000, calories: 330, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Cá chép tươi làm sạch", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tẻ pha chút nếp", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thì là, hành lá, gừng sợi & tiêu", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín cá chép với gừng, vớt cá gỡ thịt sạch xương.", voiceText: "Bước 1. Luộc cá chép và gỡ thịt.", timerSeconds: 720 },
      { text: "Ninh gạo trong nước luộc cá 30 phút cho cháo nhừ sánh.", voiceText: "Bước 2. Ninh cháo trong nước cá.", timerSeconds: 1800 },
      { text: "Xào thơm thịt cá với hành tím, múc cháo nóng thêm cá, thì là và gừng sợi.", voiceText: "Bước 3. Hoàn thành tô cháo cá chép.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh bầu nấu tôm nõn miền Bắc", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 72000, calories: 125, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Quả bầu non gọt vỏ thái sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm nõn tươi băm sơ", amount: 160, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá & mùi tàu", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn tôm nõn với chút nước mắm.", voiceText: "Bước 1. Xào thơm tôm nõn.", timerSeconds: 180 },
      { text: "Đổ nước đun sôi, thả bầu thái sợi vào nấu thêm 4 phút cho ngọt mềm.", voiceText: "Bước 2. Nấu chín ngọt bầu non.", timerSeconds: 240 },
      { text: "Thêm hành lá, mùi tàu rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh bầu tôm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu phụ rán sốt hành tỏi chay", category: "Chay", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 38000, calories: 225, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ trắng cắt miếng vuông", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô, tỏi băm & ớt", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương chay & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rán vàng giòn đậu phụ đều các mặt rồi vớt ra.", voiceText: "Bước 1. Rán vàng giòn đậu phụ.", timerSeconds: 480 },
      { text: "Phi thơm hành boa-rô và tỏi, nêm nước tương đường đun sôi kẹo.", voiceText: "Bước 2. Nấu xốt hành tỏi nước tương.", timerSeconds: 180 },
      { text: "Đảo đều đậu phụ trong xốt rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành đậu phụ sốt hành tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh trôi nước mè đen Hà Nội", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Trung bình", region: "Miền Bắc", isVeg: true,
    costVnd: 48000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột nếp dẻo", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mè đen rang xay & đường mật", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước đường gừng ấm & dừa nạo", amount: 200, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn mè đen xay với đường mật và chút dầu mè vo viên nhân nhỏ.", voiceText: "Bước 1. Vo viên nhân mè đen.", timerSeconds: 300 },
      { text: "Bọc nhân bằng bột nếp dẻo rồi luộc chín nổi lên.", voiceText: "Bước 2. Luộc chín bánh trôi mè đen.", timerSeconds: 480 },
      { text: "Chan nước đường gừng ấm và rắc dừa nạo sợi.", voiceText: "Bước 3. Thưởng thức bánh trôi mè đen nóng.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bánh xèo Quảng Ngãi", category: "Chiên/Nướng", emoji: "🥞", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột gạo tẻ pha chút bột nghệ", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi, thịt ba chỉ & giá đỗ", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng & rau sống ăn kèm", amount: 300, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hòa bột gạo với nước, bột nghệ, chút muối và hành lá để nghỉ 15 phút.", voiceText: "Bước 1. Pha bột bánh xèo và để nghỉ.", timerSeconds: 900 },
      { text: "Xào sơ tôm thịt trong chảo nóng, đổ lớp bột mỏng xoay đều rồi đậy nắp 2 phút chiên giòn.", voiceText: "Bước 2. Đổ bánh xèo giòn rụm.", timerSeconds: 900 },
      { text: "Cuốn bánh xèo cùng bánh tráng, rau sống chấm nước mắm tỏi ớt.", voiceText: "Bước 3. Cuốn bánh xèo thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún giò heo mắm ruốc Huế", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 70, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 145000, calories: 510, spicy: 2, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Giò heo khoanh sạch", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún sợi to", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mắm ruốc Huế, sả cây, dầu điều & sa tế", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sạch giò heo rồi hầm lửa nhỏ với sả cây đập dập 50 phút.", voiceText: "Bước 1. Hầm mềm giò heo với sả.", timerSeconds: 3000 },
      { text: "Hòa loãng mắm ruốc lọc trong đổ vào nồi cùng dầu điều và sa tế cay.", voiceText: "Bước 2. Nêm mắm ruốc và sa tế.", timerSeconds: 360 },
      { text: "Trụng bún sợi to, xếp giò heo rồi chan nước dùng nóng.", voiceText: "Bước 3. Trình bày tô bún giò heo Huế.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá bớp kho tộ miền Trung", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 155000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá bớp tươi cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước mắm ngon, nước màu & tiêu đen", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tím, tỏi & ớt hiểm", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá bớp với nước mắm, đường, nước màu và hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp cá bớp 15 phút.", timerSeconds: 900 },
      { text: "Kho cá trong tộ đất lửa nhỏ 20 phút cho cá săn và nước sánh bóng.", voiceText: "Bước 2. Kho cá bớp 20 phút.", timerSeconds: 1200 },
      { text: "Rắc tiêu và ớt hiểm rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành cá bớp kho tộ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm sườn nướng sả Đà Nẵng", category: "Chiên/Nướng", emoji: "🍖", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 520, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn cốt lết heo", amount: 4, unit: "miếng", aisle: "Thịt & Cá" },
      { name: "Sả băm, tỏi băm, mật ong & dầu điều", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cơm nóng, dưa leo & đồ chua", amount: 550, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Dần mềm sườn, ướp sả băm, tỏi, mật ong, nước mắm và dầu điều 25 phút.", voiceText: "Bước 1. Ướp sườn cốt lết sả mật ong.", timerSeconds: 1500 },
      { text: "Nướng sườn ở 190°C khoảng 14 phút cho vàng bóng xém cạnh.", voiceText: "Bước 2. Nướng sườn vàng thơm.", timerSeconds: 840 },
      { text: "Dọn kèm cơm nóng, đồ chua và nước mắm tỏi ớt.", voiceText: "Bước 3. Trình bày đĩa cơm sườn nướng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả cá chiên mắm ớt Nha Trang", category: "Chiên/Nướng", emoji: "🐟", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 105000, calories: 310, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá chiên Nha Trang cắt miếng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm, ớt hiểm băm & nước mắm", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đường & hành lá", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên sơ lại chả cá cho phồng vàng giòn.", voiceText: "Bước 1. Chiên sơ chả cá.", timerSeconds: 240 },
      { text: "Phi thơm tỏi ớt với nước mắm và đường đun sôi kẹo.", voiceText: "Bước 2. Làm xốt mắm tỏi ớt.", timerSeconds: 180 },
      { text: "Trút chả cá vào đảo đều 2 phút, rắc hành lá rồi dùng nóng.", voiceText: "Bước 3. Đảo đều chả cá thấm xốt.", timerSeconds: 120 }
    ]
  },
  {
    title: "Gỏi tôm thịt chuối chát", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 120000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chuối chát & khế chua thái mỏng", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm luộc & thịt ba chỉ luộc", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, đậu phộng rang & nước mắm ớt", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm chuối chát và khế trong nước chanh đá 10 phút cho trắng giòn.", voiceText: "Bước 1. Ngâm giòn chuối chát và khế.", timerSeconds: 600 },
      { text: "Pha nước trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều tôm thịt, chuối chát, khế, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi chuối chát.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá cam miền Trung", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 125000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá cam cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa & me chín", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ngò gai, hành lá & ớt xanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ cà chua và dứa rồi đổ nước me đun sôi.", voiceText: "Bước 1. Nấu nước me cà chua dứa.", timerSeconds: 360 },
      { text: "Thả cá cam vào nấu chín 10 phút, vớt bọt.", voiceText: "Bước 2. Nấu chín cá cam.", timerSeconds: 600 },
      { text: "Nêm vừa miệng, thêm ngò gai hành lá và ớt xanh.", voiceText: "Bước 3. Hoàn thành canh chua cá cam.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt heo rim tiêu sả", category: "Kho", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 92000, calories: 380, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc dăm hoặc ba chỉ cắt nhỏ", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm & tiêu đen giã dập", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & hành tím", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt với sả băm, tiêu đen, nước mắm và chút đường 15 phút.", voiceText: "Bước 1. Ướp thịt heo với tiêu sả.", timerSeconds: 900 },
      { text: "Rim thịt lửa nhỏ 15 phút cho nước sánh kẹo và thịt xém thơm.", voiceText: "Bước 2. Rim thịt tiêu sả 15 phút.", timerSeconds: 900 },
      { text: "Dùng nóng với cơm trắng rất đưa cơm.", voiceText: "Bước 3. Hoàn thành thịt rim tiêu sả.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào hành boa-rô miền Trung", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 138000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành boa-rô (tỏi tây) cắt vát", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào tái thịt bò lửa lớn rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào thơm hành boa-rô chín tới rồi trộn bò lại 30 giây.", voiceText: "Bước 3. Trộn bò với hành boa-rô.", timerSeconds: 120 }
    ]
  },
  {
    title: "Mực tươi hấp sả gừng", category: "Gia đình", emoji: "🦑", cookTime: 18, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 145000, calories: 165, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực ống hoặc mực lá tươi", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả đập dập, gừng sợi & ớt hiểm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm gừng chấm kèm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lót sả gừng dưới xửng, xếp mực tươi đã làm sạch lên trên.", voiceText: "Bước 1. Xếp sả gừng và mực vào xửng.", timerSeconds: 180 },
      { text: "Hấp cách thủy 7–8 phút cho mực chín giòn ngọt.", voiceText: "Bước 2. Hấp mực trong 8 phút.", timerSeconds: 480 },
      { text: "Cắt khoanh dùng nóng chấm nước mắm gừng ớt.", voiceText: "Bước 3. Cắt khoanh và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ nướng giấy bạc chay", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 55000, calories: 185, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ non cắt khối", amount: 2, unit: "cây", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô, nấm kim châm & cà rốt", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay, nước tương & sả băm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trải giấy bạc, xếp đậu hũ non, các loại nấm và cà rốt lên trên.", voiceText: "Bước 1. Xếp đậu hũ và nấm vào giấy bạc.", timerSeconds: 240 },
      { text: "Rưới xốt nước tương dầu hào chay và sả băm rồi gói kín.", voiceText: "Bước 2. Rưới xốt chay và gói kín.", timerSeconds: 120 },
      { text: "Nướng ở 190°C khoảng 15 phút cho sôi thơm ngào ngạt.", voiceText: "Bước 3. Nướng giấy bạc 15 phút.", timerSeconds: 900 }
    ]
  },
  {
    title: "Chè sen Huế đường phèn", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 75000, calories: 205, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Hạt sen tươi bỏ tâm sen", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường phèn trắng & lá dứa", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh mềm hạt sen tươi với lá dứa trong 25 phút không để nát.", voiceText: "Bước 1. Ninh mềm hạt sen 25 phút.", timerSeconds: 1500 },
      { text: "Thêm đường phèn nấu lửa nhỏ 5 phút cho vị ngọt thanh.", voiceText: "Bước 2. Nêm đường phèn ngọt thanh.", timerSeconds: 300 },
      { text: "Dùng ấm hoặc để lạnh đều thanh mát.", voiceText: "Bước 3. Hoàn thành chè sen Huế.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Hủ tiếu nam vang khô Sài Gòn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 155000, calories: 480, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Hủ tiếu dai tươi", amount: 550, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm luộc, thịt bằm, gan luộc & trứng cút", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xốt trộn hủ tiếu, giá hẹ & tỏi phi", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào thơm thịt bằm với tỏi phi và nước tương.", voiceText: "Bước 1. Xào thơm thịt bằm.", timerSeconds: 240 },
      { text: "Pha xốt trộn từ tương đen, dầu hào, nước tương, đường và dầu tỏi phi.", voiceText: "Bước 2. Pha xốt trộn hủ tiếu khô.", timerSeconds: 180 },
      { text: "Trụng hủ tiếu trộn đều xốt, xếp tôm thịt trứng cút và dọn kèm tô súp nóng.", voiceText: "Bước 3. Trình bày hủ tiếu Nam Vang khô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh mì thịt nướng sả", category: "Chiên/Nướng", emoji: "🥖", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 92000, calories: 460, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Thịt nạc dăm thái mỏng", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh mì giòn", amount: 4, unit: "ổ", aisle: "Gia vị & Đồ khô" },
      { name: "Sả băm, mật ong, đồ chua & dưa leo ngò", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt heo với sả tỏi băm, mật ong, nước mắm và dầu điều 15 phút.", voiceText: "Bước 1. Ướp thịt nướng sả mật ong.", timerSeconds: 900 },
      { text: "Nướng thịt ở 195°C khoảng 10–12 phút cho vàng thơm xém cạnh.", voiceText: "Bước 2. Nướng thịt vàng thơm.", timerSeconds: 720 },
      { text: "Xẻ bánh mì, kẹp thịt nướng, dưa leo, đồ chua, ngò rí và chan nước xốt.", voiceText: "Bước 3. Kẹp bánh mì thịt nướng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà xào sả ớt nước dừa", category: "Xào", emoji: "🍗", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 120000, calories: 360, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, ớt hiểm & nước dừa tươi", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường & nghệ", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với sả băm, nghệ, nước mắm và đường 15 phút.", voiceText: "Bước 1. Ướp gà với sả nghệ.", timerSeconds: 900 },
      { text: "Xào săn gà với sả ớt rồi đổ nước dừa tươi rim 18 phút cho cạn sánh.", voiceText: "Bước 2. Rim gà với nước dừa tươi.", timerSeconds: 1080 },
      { text: "Rắc hành lá rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành gà xào sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá thu chiên nước mắm tỏi", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 138000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá thu cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm, ớt hiểm & nước mắm", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đường & hành lá", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên vàng giòn cá thu hai mặt rồi vớt ra giấy thấm dầu.", voiceText: "Bước 1. Chiên vàng giòn cá thu.", timerSeconds: 480 },
      { text: "Phi thơm tỏi ớt, cho nước mắm và đường đun sôi sánh kẹo.", voiceText: "Bước 2. Nấu xốt nước mắm tỏi.", timerSeconds: 180 },
      { text: "Rưới nóng xốt mắm tỏi lên cá thu giòn rồi dùng ngay.", voiceText: "Bước 3. Rưới xốt mắm tỏi lên cá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm chiên hoàng kim trứng muối", category: "Chiên/Nướng", emoji: "🦐", cookTime: 25, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 175000, calories: 345, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Tôm sú tươi bóc vỏ chừa đuôi", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lòng đỏ trứng muối hấp nghiền mịn", amount: 3, unit: "cái", aisle: "Trứng & Sữa" },
      { name: "Bơ lạt, tỏi băm & bột chiên giòn", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áo lớp bột mỏng lên tôm rồi chiên vàng giòn khoảng 4 phút, vớt ráo.", voiceText: "Bước 1. Chiên vàng giòn tôm sú.", timerSeconds: 240 },
      { text: "Đun chảy bơ lạt, phi thơm tỏi rồi đánh tan lòng đỏ trứng muối đến khi nổi bọt vàng mịn.", voiceText: "Bước 2. Nấu xốt bơ trứng muối.", timerSeconds: 240 },
      { text: "Trút tôm vào đảo nhanh tay cho lớp trứng muối bám đều bóng đẹp.", voiceText: "Bước 3. Áo đều tôm trong xốt hoàng kim.", timerSeconds: 120 }
    ]
  },
  {
    title: "Bò áp chảo tiêu đen", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 165000, calories: 330, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Thăn bò cắt lát dày", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu đen giã dập, tỏi băm & bơ lạt", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dầu hào, nước tương & khoai tây chiên", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp nhẹ bò với chút muối, tiêu đen và dầu ăn 10 phút.", voiceText: "Bước 1. Ướp thịt bò tiêu đen.", timerSeconds: 600 },
      { text: "Áp chảo bò trên chảo nóng với bơ lạt mỗi mặt 2 phút rồi lấy ra nghỉ.", voiceText: "Bước 2. Áp chảo bò mềm ngọt.", timerSeconds: 240 },
      { text: "Nấu nhanh xốt tiêu đen từ dầu hào, nước tương, tiêu đen rồi rưới lên thịt bò.", voiceText: "Bước 3. Rưới xốt tiêu đen nóng.", timerSeconds: 180 }
    ]
  },
  {
    title: "Thịt ba rọi kho trứng cút", category: "Kho", emoji: "🍖", cookTime: 45, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 115000, calories: 440, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba rọi heo cắt khối", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng cút luộc bóc vỏ", amount: 15, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Nước dừa tươi, nước mắm & nước màu", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ba rọi với nước mắm, đường, nước màu và hành tỏi 15 phút.", voiceText: "Bước 1. Ướp thịt ba rọi 15 phút.", timerSeconds: 900 },
      { text: "Xào săn thịt rồi đổ nước dừa kho lửa nhỏ 25 phút cho mềm.", voiceText: "Bước 2. Kho thịt với nước dừa tươi.", timerSeconds: 1500 },
      { text: "Thả trứng cút vào kho thêm 10 phút cho thấm đều màu vàng óng.", voiceText: "Bước 3. Thả trứng cút kho thêm 10 phút.", timerSeconds: 600 }
    ]
  },
  {
    title: "Canh bí đao nấu sườn", category: "Canh", emoji: "🍲", cookTime: 40, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 95000, calories: 225, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bí đao (bí xanh) gọt vỏ cắt khoanh", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò rí & tiêu", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non rồi hầm lửa nhỏ 25 phút và vớt bọt.", voiceText: "Bước 1. Hầm mềm sườn non 25 phút.", timerSeconds: 1500 },
      { text: "Thả bí đao vào nấu thêm 8 phút cho chín mềm ngọt mát.", voiceText: "Bước 2. Nấu chín bí đao.", timerSeconds: 480 },
      { text: "Nêm vừa miệng, thêm hành ngò và tiêu rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh bí đao sườn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi cuốn ngũ sắc Sài Gòn", category: "Gỏi/Cuốn", emoji: "🌯", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 118000, calories: 245, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm luộc & thịt nạc luộc", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng, bún tươi & rau sống", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà rốt, dưa leo, hẹ lá & tương đậu phộng", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Sắp xếp xà lách, rau thơm, cà rốt, dưa leo, bún, thịt và tôm lên bánh tráng.", voiceText: "Bước 1. Xếp nguyên liệu lên bánh tráng.", timerSeconds: 300 },
      { text: "Cuộn chặt tay kẹp cọng lá hẹ xanh đẹp mắt.", voiceText: "Bước 2. Cuộn tròn gỏi cuốn ngũ sắc.", timerSeconds: 480 },
      { text: "Pha tương đen bơ đậu phộng ăn kèm đồ chua.", voiceText: "Bước 3. Chấm tương đậu phộng thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ non chiên xù chay", category: "Chay", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 45000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ non cắt miếng vuông", amount: 2, unit: "hộp", aisle: "Rau củ & Nấm" },
      { name: "Bột chiên giòn & bột chiên xù", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tương xí muội hoặc tương ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lăn nhẹ từng miếng đậu hũ qua bột chiên giòn pha sệt rồi áo bột chiên xù.", voiceText: "Bước 1. Áo bột chiên xù cho đậu hũ non.", timerSeconds: 300 },
      { text: "Chiên ngập dầu lửa vừa 4–5 phút đến khi vỏ ngoài vàng giòn rụm.", voiceText: "Bước 2. Chiên vàng giòn đậu hũ.", timerSeconds: 300 },
      { text: "Vớt ra giấy thấm dầu dùng nóng chấm tương xí muội.", voiceText: "Bước 3. Dùng nóng đậu hũ chiên xù.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cải ngọt xào dầu hào chay", category: "Chay", emoji: "🥬", cookTime: 12, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 32000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải ngọt tươi cắt khúc", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào chay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh cải ngọt qua nước sôi có chút muối 1 phút rồi vớt ráo.", voiceText: "Bước 1. Chần nhanh cải ngọt.", timerSeconds: 60 },
      { text: "Phi thơm tỏi, xào cải ngọt lửa lớn 2 phút với dầu hào chay.", voiceText: "Bước 2. Xào cải ngọt với dầu hào.", timerSeconds: 120 },
      { text: "Tắt bếp dùng nóng ngay để giữ độ xanh giòn.", voiceText: "Bước 3. Hoàn thành cải ngọt xào.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè tàu hũ nước đường gừng", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 45000, calories: 220, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sữa đậu nành tươi không đường", amount: 600, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Đường nho (hoặc bột rau câu dẻo)", amount: 5, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường vàng, gừng tươi & nước cốt dừa", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Đun sôi sữa đậu nành rồi hòa với đường nho để yên 30 phút cho đông mềm mượt.", voiceText: "Bước 1. Ủ đông tàu hũ nóng.", timerSeconds: 600 },
      { text: "Nấu nước đường vàng với gừng thái sợi cho thơm ấm.", voiceText: "Bước 2. Nấu nước đường gừng.", timerSeconds: 300 },
      { text: "Hớt từng lát tàu hũ mỏng ra chén, chan nước đường gừng và chút nước cốt dừa.", voiceText: "Bước 3. Chan nước đường gừng thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà nướng muối ớt xiêm Gia Lai", category: "Chiên/Nướng", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 145000, calories: 390, spicy: 3, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta chặt đôi hoặc đùi gà", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối hột, ớt xiêm xanh & lá chanh", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dầu điều & mật ong", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Giã nhuyễn muối hột, ớt xiêm xanh và lá chanh rồi trộn dầu điều ướp gà 25 phút.", voiceText: "Bước 1. Ướp gà muối ớt xiêm xanh.", timerSeconds: 1500 },
      { text: "Nướng gà ở 190°C khoảng 20 phút cho da giòn vàng thơm cay.", voiceText: "Bước 2. Nướng gà vàng giòn 20 phút.", timerSeconds: 1200 },
      { text: "Chặt miếng chấm muối ớt xanh.", voiceText: "Bước 3. Hoàn thành gà nướng muối ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá thác lác chiên thì là Tây Nguyên", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 115000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thác lác tươi", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thì là, hành lá & tiêu xay", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm & dầu ăn", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Quết dai chả cá thác lác với thì là băm nhỏ, hành lá, nước mắm và tiêu.", voiceText: "Bước 1. Quết dai chả cá với thì là.", timerSeconds: 300 },
      { text: "Nặn thành miếng tròn dẹt vừa ăn.", voiceText: "Bước 2. Nặn chả cá tròn dẹt.", timerSeconds: 180 },
      { text: "Chiên vàng đều hai mặt 8–10 phút rồi dùng nóng.", voiceText: "Bước 3. Chiên vàng chả cá thác lác.", timerSeconds: 600 }
    ]
  },
  {
    title: "Ba chỉ nướng mắc khén lá chanh", category: "Chiên/Nướng", emoji: "🥩", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 135000, calories: 420, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo thái lát dày", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hạt mắc khén & lá chanh băm", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả băm, tỏi & nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ba chỉ với mắc khén, lá chanh, sả tỏi và nước mắm 20 phút.", voiceText: "Bước 1. Ướp ba chỉ với mắc khén.", timerSeconds: 1200 },
      { text: "Nướng ở 195°C khoảng 18 phút đến khi xém cạnh vàng thơm.", voiceText: "Bước 2. Nướng ba chỉ vàng thơm.", timerSeconds: 1080 },
      { text: "Thái miếng vừa ăn chấm muối ớt chanh.", voiceText: "Bước 3. Hoàn thành ba chỉ nướng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh cải thảo sườn non Đà Lạt", category: "Canh", emoji: "🍲", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 98000, calories: 225, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cải thảo Đà Lạt cắt khúc", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà rốt, hành lá & tiêu", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non rồi hầm lửa nhỏ 25 phút cho mềm.", voiceText: "Bước 1. Hầm mềm sườn non.", timerSeconds: 1500 },
      { text: "Thả cà rốt và cải thảo vào nấu thêm 8 phút cho ngọt nước.", voiceText: "Bước 2. Nấu cải thảo và cà rốt.", timerSeconds: 480 },
      { text: "Nêm vừa miệng, thêm hành lá và tiêu rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh cải thảo.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào nấm đùi gà Đà Lạt", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 140000, calories: 265, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nấm đùi gà thái lát", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & hành lá", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào tái thịt bò lửa lớn rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào nấm đùi gà 4 phút rồi trộn bò và hành lá đảo nhanh.", voiceText: "Bước 3. Trộn nấm đùi gà với bò.", timerSeconds: 240 }
    ]
  },
  {
    title: "Cơm nếp nướng muối mè", category: "Chay", emoji: "🍚", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 38000, calories: 340, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Xôi nếp trắng nấu chín", amount: 450, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mè trắng & đậu phộng rang giã muối", amount: 70, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Chút dầu mè", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ép xôi thành từng miếng tròn dẹt vừa ăn.", voiceText: "Bước 1. Ép xôi thành miếng dẹt.", timerSeconds: 240 },
      { text: "Nướng hoặc áp chảo 10 phút đến khi vỏ ngoài vàng giòn thơm lừng.", voiceText: "Bước 2. Nướng xôi vàng giòn hai mặt.", timerSeconds: 600 },
      { text: "Chấm nóng cùng muối mè đậu phộng rang.", voiceText: "Bước 3. Dùng nóng cùng muối mè.", timerSeconds: 0 }
    ]
  },
  {
    title: "Súp khoai tây thịt bằm Đà Lạt", category: "Canh", emoji: "🥣", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 68000, calories: 235, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Khoai tây Đà Lạt cắt hạt lựu", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, ngò rí & chút bơ lạt", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào thơm thịt bằm với chút bơ lạt và hành tím.", voiceText: "Bước 1. Xào thơm thịt bằm với bơ.", timerSeconds: 240 },
      { text: "Cho khoai tây và nước vào nấu mềm 15 phút rồi dầm nhẹ cho sánh.", voiceText: "Bước 2. Nấu mềm và dầm nhẹ khoai tây.", timerSeconds: 900 },
      { text: "Nêm vừa miệng, rắc hành ngò và tiêu rồi dùng nóng.", voiceText: "Bước 3. Hoàn thành súp khoai tây.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bông cải trắng xào tỏi Đà Lạt", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 42000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông cải trắng Đà Lạt tách nhánh", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào chay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh bông cải trắng 1 phút rồi vớt ráo.", voiceText: "Bước 1. Chần nhanh bông cải trắng.", timerSeconds: 60 },
      { text: "Phi thơm tỏi, xào bông cải lửa lớn 3 phút với dầu hào chay.", voiceText: "Bước 2. Xào bông cải với tỏi.", timerSeconds: 180 },
      { text: "Rắc tiêu rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành bông cải trắng xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nấm rơm xào sả ớt chay", category: "Chay", emoji: "🍄", cookTime: 18, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 58000, calories: 135, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm rơm búp rửa sạch", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt hiểm băm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương & dầu hào chay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm sả ớt băm trên lửa vừa.", voiceText: "Bước 1. Phi thơm sả ớt băm.", timerSeconds: 180 },
      { text: "Cho nấm rơm vào xào lửa lớn 4 phút cho săn ngọt.", voiceText: "Bước 2. Xào săn nấm rơm.", timerSeconds: 240 },
      { text: "Nêm nước tương và dầu hào chay rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành nấm rơm xào sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi xoài gà nướng Tây Nguyên", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 270, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà nướng xé miếng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xoài xanh bào sợi & cà rốt", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, đậu phộng rang & nước mắm ớt", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Pha nước mắm trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 1. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều xoài xanh, cà rốt, gà nướng xé và rau răm.", voiceText: "Bước 2. Trộn đều xoài và gà nướng.", timerSeconds: 180 },
      { text: "Rắc đậu phộng rang giã dập rồi dùng ngay.", voiceText: "Bước 3. Rắc đậu phộng và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo nấm đông cô Đà Lạt", category: "Chay", emoji: "🥣", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 58000, calories: 215, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Nấm đông cô tươi thái lát", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gạo tẻ rang vàng nhẹ", amount: 130, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, gừng sợi & tiêu xay", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh gạo rang vàng 25 phút cho hạt cháo nở mềm.", voiceText: "Bước 1. Ninh mềm gạo rang.", timerSeconds: 1500 },
      { text: "Xào thơm nấm đông cô với hành boa-rô rồi thả vào nồi cháo nấu thêm 5 phút.", voiceText: "Bước 2. Nấu nấm đông cô cùng cháo.", timerSeconds: 300 },
      { text: "Rắc hành lá, gừng sợi và tiêu rồi dùng nóng.", voiceText: "Bước 3. Hoàn thành tô cháo nấm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chuối nướng nước dừa Đà Lạt", category: "Tráng miệng", emoji: "🍨", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 45000, calories: 270, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Chuối sứ chín vừa", amount: 6, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt dừa nấu sệt & bột báng", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu phộng rang giã dập", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bóc vỏ chuối, nướng ở 190°C khoảng 18 phút cho xém vàng thơm ngọt.", voiceText: "Bước 1. Nướng chuối chín vàng thơm.", timerSeconds: 1080 },
      { text: "Nấu nước cốt dừa với bột báng, chút đường và muối cho sánh béo.", voiceText: "Bước 2. Nấu nước cốt dừa bột báng.", timerSeconds: 420 },
      { text: "Cắt miếng chuối ra đĩa, chan nước cốt dừa và rắc đậu phộng rang.", voiceText: "Bước 3. Chan nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Lẩu cá hú chua cay miền Tây", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 120000, calories: 270, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá hú cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Me chín, cà chua, dứa & ớt hiểm", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bông súng, rau muống bào & bún tươi", amount: 500, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào dứa cà chua với sả băm rồi đổ nước me nấu sôi chua cay.", voiceText: "Bước 1. Nấu nước lẩu chua cay.", timerSeconds: 480 },
      { text: "Thả cá hú vào nấu chín 10 phút, vớt bọt sạch.", voiceText: "Bước 2. Nấu chín cá hú.", timerSeconds: 600 },
      { text: "Nhúng bông súng, rau muống bào ăn kèm bún tươi nóng.", voiceText: "Bước 3. Nhúng rau và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá linh chiên giòn chấm mắm me", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 320, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá linh tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bột chiên giòn mỏng", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt me, nước mắm, đường & tỏi ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thấm ráo cá linh rồi áo lớp bột chiên giòn mỏng.", voiceText: "Bước 1. Áo bột mỏng cho cá linh.", timerSeconds: 180 },
      { text: "Chiên ngập dầu lửa vừa 8 phút đến khi vàng giòn rụm ăn được cả xương.", voiceText: "Bước 2. Chiên giòn cá linh 8 phút.", timerSeconds: 480 },
      { text: "Pha chén nước mắm me chua ngọt để chấm ăn nóng.", voiceText: "Bước 3. Chấm cá giòn với mắm me.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lươn kho sả ớt miền Tây", category: "Kho", emoji: "🍛", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 128000, calories: 310, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lươn đồng làm sạch cắt khúc", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, nghệ tươi & ớt hiểm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & nước màu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp lươn với sả, nghệ, nước mắm, đường và nước màu 15 phút.", voiceText: "Bước 1. Ướp lươn với sả nghệ.", timerSeconds: 900 },
      { text: "Kho lươn lửa nhỏ 20 phút cho nước sánh kẹo bám vàng đẹp.", voiceText: "Bước 2. Kho lươn sả ớt 20 phút.", timerSeconds: 1200 },
      { text: "Rắc tiêu và hành lá rồi dùng nóng với cơm.", voiceText: "Bước 3. Hoàn thành lươn kho sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm đất nướng mọi", category: "Chiên/Nướng", emoji: "🦐", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 195, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Tôm đất tươi nguyên con", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối ớt xanh chấm kèm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch tôm đất, để ráo nước rồi xiên que tre.", voiceText: "Bước 1. Rửa sạch và xiên tôm đất.", timerSeconds: 240 },
      { text: "Nướng ở 200°C khoảng 8–10 phút đến khi vỏ chuyển đỏ giòn thơm.", voiceText: "Bước 2. Nướng tôm chín đỏ 10 phút.", timerSeconds: 600 },
      { text: "Thưởng thức nóng chấm muối ớt xanh.", voiceText: "Bước 3. Chấm tôm với muối ớt xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lóc hấp mỡ hành cuốn bánh tráng", category: "Gỏi/Cuốn", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 130000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc nguyên con làm sạch", amount: 850, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ hành & đậu phộng rang giã dập", amount: 70, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng, bún tươi & rau sống", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Khứa nhẹ thân cá, ướp chút muối tiêu và gừng sợi.", voiceText: "Bước 1. Sơ chế cá lóc với gừng.", timerSeconds: 240 },
      { text: "Hấp cách thủy 18 phút cho cá chín trắng ngọt.", voiceText: "Bước 2. Hấp chín cá lóc 18 phút.", timerSeconds: 1080 },
      { text: "Rưới mỡ hành và đậu phộng rang lên cá, cuốn bánh tráng chấm mắm nêm.", voiceText: "Bước 3. Rưới mỡ hành và cuốn bánh tráng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún cá lóc đồng An Giang", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 125000, calories: 390, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Phi lê cá lóc đồng", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ngải bún, nghệ tươi & sả cây", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi, bông điên điển & rau muống bào", amount: 600, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng với sả đập dập và ngải bún 20 phút cho thơm nồng.", voiceText: "Bước 1. Nấu nước dùng ngải bún sả.", timerSeconds: 1200 },
      { text: "Xào sơ cá lóc với nghệ tươi cho lên màu vàng ươm.", voiceText: "Bước 2. Xào thơm cá lóc với nghệ.", timerSeconds: 240 },
      { text: "Trụng bún, xếp cá vàng và bông điên điển rồi chan nước nóng.", voiceText: "Bước 3. Chan nước dùng nóng vào tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu thập cẩm Bến Tre", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 440, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Xương ống heo, tôm, thịt nạc & chả lụa", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hủ tiếu dai tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ cải trắng, giá hẹ & tỏi phi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hầm xương heo với củ cải trắng 30 phút lấy nước dùng ngọt trong.", voiceText: "Bước 1. Hầm xương heo 30 phút.", timerSeconds: 1800 },
      { text: "Trụng hủ tiếu và giá hẹ vào tô, xếp tôm thịt chả lụa.", voiceText: "Bước 2. Trụng hủ tiếu và xếp topping.", timerSeconds: 180 },
      { text: "Chan nước dùng nóng, rắc tỏi phi và hành lá tiêu xay.", voiceText: "Bước 3. Chan nước dùng nóng hổi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá rô đồng bông súng", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 92000, calories: 215, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá rô đồng làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông súng tươi tước vỏ cắt khúc", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om & tỏi phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me chua thanh, thả cá rô đồng vào nấu 10 phút.", voiceText: "Bước 1. Nấu cá rô trong nước me.", timerSeconds: 600 },
      { text: "Thả cà chua và bông súng vào nấu thêm 2 phút cho vừa giòn.", voiceText: "Bước 2. Thả bông súng nấu 2 phút.", timerSeconds: 120 },
      { text: "Nêm chua ngọt, thêm ngò om và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh chua cá rô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt hầm sả ớt miền Tây", category: "Canh", emoji: "🍲", cookTime: 55, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 410, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng vừa", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả cây đập dập, ớt hiểm & nước dừa tươi", amount: 400, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Khoai môn hoặc củ cải trắng & bún tươi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chà sạch vịt với muối gừng rượu, ướp sả băm và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt vịt với sả băm.", timerSeconds: 1200 },
      { text: "Xào săn vịt, đổ nước dừa tươi hầm mềm 30 phút rồi thả khoai môn nấu 10 phút.", voiceText: "Bước 2. Hầm vịt sả ớt với nước dừa.", timerSeconds: 2400 },
      { text: "Dọn nóng nhúng rau và ăn kèm bún tươi.", voiceText: "Bước 3. Dùng nóng cùng bún tươi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi bông điên điển tép rong", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 85000, calories: 180, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông điên điển tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tép rong luộc chín", amount: 220, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tây, rau răm & đậu phộng rang", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch bông điên điển để ráo nước.", voiceText: "Bước 1. Rửa sạch bông điên điển.", timerSeconds: 120 },
      { text: "Pha nước mắm trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn nhẹ bông điên điển, tép rong, hành tây, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi bông điên điển.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bông súng xào tỏi miền Tây", category: "Chay", emoji: "🥬", cookTime: 12, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 32000, calories: 85, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cọng bông súng tươi tước vỏ cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào chay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch bông súng để ráo nước.", voiceText: "Bước 1. Rửa sạch bông súng.", timerSeconds: 120 },
      { text: "Phi thơm tỏi, đảo nhanh bông súng lửa lớn 2 phút cho giòn ngọt.", voiceText: "Bước 2. Xào nhanh bông súng với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành bông súng xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè khoai môn nước cốt dừa", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 48000, calories: 290, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khoai môn cao cắt khối", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gạo nếp & lá dứa", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa & đường trắng", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu mềm gạo nếp với lá dứa khoảng 20 phút.", voiceText: "Bước 1. Nấu mềm gạo nếp lá dứa.", timerSeconds: 1200 },
      { text: "Thả khoai môn vào nấu thêm 12 phút cho chín bùi.", voiceText: "Bước 2. Nấu chín bùi khoai môn.", timerSeconds: 720 },
      { text: "Nêm đường vừa ngọt, múc ra chén rưới nước cốt dừa béo ngậy.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  }
]);
