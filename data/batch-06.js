// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 6/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Phở xào bò giòn Hà Nội", category: "Xào", emoji: "🍜", cookTime: 25, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 135000, calories: 480, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bánh phở tươi sợi lớn", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt thăn bò thái mỏng", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cải ngọt, giá đỗ, hành tây & tỏi băm", amount: 300, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Tách tơi bánh phở, áp chảo ít dầu lửa vừa đến khi vàng giòn hai mặt rồi vớt ra đĩa.", voiceText: "Bước 1. Chiên giòn hai mặt bánh phở.", timerSeconds: 480 },
      { text: "Xào nhanh thịt bò lửa lớn cho tái rồi trút ra để riêng.", voiceText: "Bước 2. Xào tái thịt bò lửa lớn.", timerSeconds: 120 },
      { text: "Xào cải ngọt, hành tây với dầu hào, đổ chút nước bột năng sánh nhẹ rồi cho bò vào rưới lên phở giòn.", voiceText: "Bước 3. Rưới xốt bò rau củ lên phở giòn.", timerSeconds: 240 }
    ]
  },
  {
    title: "Bún cá rô đồng Hải Dương", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 390, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Cá rô đồng phi lê", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi sợi nhỏ", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau cần (hoặc cải ngọt), cà chua, thì là & gừng", amount: 300, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh xương cá rô đồng với gừng nướng 25 phút lấy nước dùng trong ngọt rồi lọc xương.", voiceText: "Bước 1. Ninh xương cá rô lấy nước dùng.", timerSeconds: 1500 },
      { text: "Chiên vàng giòn phần thịt cá rô đã tẩm chút nghệ và bột chiên mỏng.", voiceText: "Bước 2. Chiên vàng giòn thịt cá rô.", timerSeconds: 480 },
      { text: "Xào cà chua thả vào nước dùng, trụng bún và rau cần, xếp cá giòn rồi chan nước nóng rắc thì là.", voiceText: "Bước 3. Trình bày tô bún cá rô đồng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả chìa Hạ Lũng Hải Phòng", category: "Chiên/Nướng", emoji: "🍖", cookTime: 35, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 135000, calories: 350, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Giò sống & thịt nạc vai bằm", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mực một nắng băm nhỏ", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mía lau chẻ thanh nhỏ & gia vị tiêu mắm", amount: 12, unit: "thanh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trộn đều giò sống, thịt bằm, mực băm, hành tím và tiêu xay cho dẻo mịn.", voiceText: "Bước 1. Trộn đều nhân chả chìa với mực.", timerSeconds: 360 },
      { text: "Bọc hỗn hợp thịt quanh từng thanh mía lau thành hình bầu dục chắc tay.", voiceText: "Bước 2. Bọc thịt quanh thanh mía lau.", timerSeconds: 480 },
      { text: "Hấp sơ 5 phút rồi chiên vàng đều trên lửa vừa 8–10 phút, ăn nóng kèm nước mắm chua ngọt.", voiceText: "Bước 3. Hấp sơ và chiên vàng chả chìa.", timerSeconds: 900 }
    ]
  },
  {
    title: "Canh dưa chua nấu sườn miền Bắc", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 105000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt miếng", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa cải muối chua vắt ráo", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua chín & hành lá", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non, xào săn rồi ninh lửa nhỏ 25 phút cho mềm.", voiceText: "Bước 1. Ninh mềm sườn non 25 phút.", timerSeconds: 1500 },
      { text: "Xào thơm dưa cải chua với cà chua và hành tím rồi trút vào nồi sườn nấu thêm 10 phút.", voiceText: "Bước 2. Xào dưa chua rồi nấu cùng sườn.", timerSeconds: 600 },
      { text: "Nêm vừa vị chua mặn hài hòa, rắc hành lá và tiêu xay.", voiceText: "Bước 3. Nêm nếm và múc canh ra tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà xào nấm hương mộc nhĩ", category: "Xào", emoji: "🍗", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 118000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi gà lọc xương hoặc ức gà", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nấm hương tươi & mộc nhĩ ngâm nở", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gừng thái sợi, hành tây & hành lá", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt gà với chút nước mắm, gừng băm và tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt gà với gừng tiêu.", timerSeconds: 600 },
      { text: "Xào săn gà trên lửa lớn rồi cho nấm hương, mộc nhĩ vào đảo đều 5 phút.", voiceText: "Bước 2. Xào gà cùng nấm hương và mộc nhĩ.", timerSeconds: 300 },
      { text: "Thêm hành tây, hành lá đảo nhanh 1 phút, rắc tiêu rồi tắt bếp.", voiceText: "Bước 3. Thêm hành tây và hoàn thành.", timerSeconds: 60 }
    ]
  },
  {
    title: "Cá chép kho riềng miền Bắc", category: "Kho", emoji: "🐟", cookTime: 55, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 120000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá chép tươi cắt khúc", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Riềng thái lát & thịt ba chỉ", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước hàng, nước mắm, tiêu & ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lót đáy nồi bằng riềng lát, xếp thịt ba chỉ rồi đến cá chép lên trên.", voiceText: "Bước 1. Lót riềng và xếp cá chép vào nồi.", timerSeconds: 240 },
      { text: "Chế nước mắm, nước hàng và nước sôi xâm xấp, kho lửa nhỏ 40 phút cho cá chắc đậm.", voiceText: "Bước 2. Kho cá chép lửa nhỏ 40 phút.", timerSeconds: 2400 },
      { text: "Nước kho cạn sánh bóng đẹp thì rắc hành lá và tiêu xay.", voiceText: "Bước 3. Hoàn thành cá chép kho riềng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh đúc nóng thịt băm Hà Nội", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 30, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 75000, calories: 340, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bột gạo tẻ pha bột năng", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt nạc vai bằm & mộc nhĩ", amount: 220, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu phụ rán, hành phi & rau mùi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào chín thơm thịt bằm với mộc nhĩ băm, nêm nước mắm và tiêu xay.", voiceText: "Bước 1. Xào nhân thịt bằm mộc nhĩ.", timerSeconds: 360 },
      { text: "Khuấy bột gạo và bột năng với nước trên lửa nhỏ liên tục đến khi trong dẻo mượt.", voiceText: "Bước 2. Khuấy bột bánh đúc dẻo mượt.", timerSeconds: 720 },
      { text: "Múc nóng ra bát, xếp nhân thịt, đậu phụ rán, hành phi, rau mùi và chan nước mắm ấm.", voiceText: "Bước 3. Trình bày bát bánh đúc nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bắp bò ngâm mắm chua ngọt", category: "Gỏi/Cuốn", emoji: "🥩", cookTime: 55, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 195000, calories: 280, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp bò hoa nguyên khối", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước mắm ngon, đường, giấm gạo", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Gừng, sả, hoa hồi, quế, tỏi & ớt", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc bắp bò với gừng, sả, quế hồi trong 40 phút cho chín mềm rồi ngâm nước đá.", voiceText: "Bước 1. Luộc chín bắp bò với quế hồi.", timerSeconds: 2400 },
      { text: "Nấu sôi nước mắm, đường, giấm tỉ lệ 1:1:0.5 rồi để thật nguội.", voiceText: "Bước 2. Nấu nước mắm ngâm chua ngọt.", timerSeconds: 360 },
      { text: "Xếp bắp bò vào hũ cùng tỏi ớt thái lát, đổ ngập nước mắm nguội ngâm tủ lạnh 2 ngày.", voiceText: "Bước 3. Ngâm bắp bò trong hũ thủy tinh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt ba chỉ luộc chấm tương bần", category: "Gia đình", emoji: "🥩", cookTime: 30, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 92000, calories: 390, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo tươi", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng, hành tím & chút muối", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tương bần, đường, gừng băm & ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc thịt ba chỉ với gừng, hành tím và chút muối khoảng 20 phút cho chín mềm.", voiceText: "Bước 1. Luộc chín thịt ba chỉ 20 phút.", timerSeconds: 1200 },
      { text: "Vớt thịt ngâm nước nguội 5 phút rồi thái lát mỏng vừa ăn.", voiceText: "Bước 2. Ngâm nguội và thái lát mỏng.", timerSeconds: 300 },
      { text: "Pha tương bần với gừng băm, chút đường và ớt rồi dọn kèm thịt luộc.", voiceText: "Bước 3. Pha tương bần và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nộm su hào cà rốt giòn", category: "Chay", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 38000, calories: 130, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Su hào & cà rốt bào sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Lạc rang giã dập & rau kinh giới", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương chay, chanh, đường & tỏi ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bóp nhẹ su hào và cà rốt với chút muối 10 phút rồi xả sạch vắt ráo cho giòn.", voiceText: "Bước 1. Bóp muối và vắt ráo su hào cà rốt.", timerSeconds: 600 },
      { text: "Pha nước trộn nộm chua ngọt chay hài hòa.", voiceText: "Bước 2. Pha nước trộn nộm chua ngọt.", timerSeconds: 120 },
      { text: "Trộn đều rau củ với rau kinh giới, rắc lạc rang rồi dùng ngay.", voiceText: "Bước 3. Trộn đều nộm su hào cà rốt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh rau ngót nấu thịt bằm", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 62000, calories: 140, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau ngót tươi tuốt lá", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt nạc heo bằm", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím & nước mắm ngon", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Vò nhẹ lá rau ngót cho mềm để khi nấu ngọt nước hơn.", voiceText: "Bước 1. Vò nhẹ lá rau ngót.", timerSeconds: 120 },
      { text: "Phi thơm hành tím, xào săn thịt bằm với chút nước mắm rồi đổ nước đun sôi.", voiceText: "Bước 2. Xào thịt bằm và đun sôi nước.", timerSeconds: 300 },
      { text: "Thả rau ngót vào nấu thêm 4 phút, nêm vừa miệng rồi tắt bếp.", voiceText: "Bước 3. Nấu rau ngót chín mềm.", timerSeconds: 240 }
    ]
  },
  {
    title: "Chè sắn nóng gừng Hà Nội", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 38000, calories: 255, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Sắn (khoai mì) tươi cắt khối vuông", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đường mật (hoặc đường vàng) & gừng tươi", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột sắn dây & dừa nạo sợi", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm sắn 2 giờ rồi luộc sơ bỏ nước đầu, sau đó nấu mềm 20 phút.", voiceText: "Bước 1. Nấu mềm sắn trong 20 phút.", timerSeconds: 1200 },
      { text: "Thêm đường mật và gừng thái sợi đun cho thấm ngọt ấm nồng.", voiceText: "Bước 2. Thêm đường mật và gừng sợi.", timerSeconds: 300 },
      { text: "Xuống ít bột sắn dây tạo độ sánh trong, múc nóng rắc dừa nạo sợi.", voiceText: "Bước 3. Tạo độ sánh và thưởng thức nóng.", timerSeconds: 120 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bún mắm nêm thịt heo quay Đà Nẵng", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 490, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt heo quay da giòn cắt miếng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi & mít non luộc", amount: 600, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mắm nêm pha dứa, rau sống & đậu phộng rang", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Pha mắm nêm với dứa băm, đường, chanh và tỏi ớt cay thơm vừa miệng.", voiceText: "Bước 1. Pha mắm nêm với dứa băm tỏi ớt.", timerSeconds: 180 },
      { text: "Rửa sạch rau sống, thái nhỏ dưa leo và mít non luộc.", voiceText: "Bước 2. Chuẩn bị rau sống và mít non.", timerSeconds: 240 },
      { text: "Xếp bún, rau sống, thịt heo quay da giòn, đậu phộng rang rồi chan mắm nêm trộn đều.", voiceText: "Bước 3. Trình bày tô bún mắm nêm heo quay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh canh cua rời Nha Trang", category: "Bún/Phở/Mì", emoji: "🦀", cookTime: 45, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 165000, calories: 410, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Thịt cua biển gỡ sẵn", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chả cá thu & xương heo ninh nước", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi bánh canh bột lọc & hành ngò", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hầm xương heo 30 phút lấy nước dùng ngọt thanh rồi nêm vừa miệng.", voiceText: "Bước 1. Hầm nước dùng xương heo 30 phút.", timerSeconds: 1800 },
      { text: "Phi thơm hành tím với dầu điều, xào săn thịt cua với tiêu xay.", voiceText: "Bước 2. Xào thơm thịt cua biển.", timerSeconds: 240 },
      { text: "Luộc chín bánh canh thả vào tô, xếp cua rời chả cá, chan nước dùng nóng và rắc hành ngò.", voiceText: "Bước 3. Chan nước dùng nóng vào tô bánh canh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi cá trích Phan Thiết", category: "Gỏi/Cuốn", emoji: "🐟", cookTime: 25, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 120000, calories: 235, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá trích tươi phi lê", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cơm dừa nạo sợi, hành tây & rau thơm", amount: 180, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt chanh, tỏi ớt & đậu phộng rang", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Tái chanh thịt cá trích khoảng 10 phút cho thịt trắng săn rồi vắt ráo.", voiceText: "Bước 1. Tái chanh thịt cá trích.", timerSeconds: 600 },
      { text: "Trộn cá với hành tây thái mỏng, rau thơm và dừa nạo sợi.", voiceText: "Bước 2. Trộn cá trích với hành tây và dừa.", timerSeconds: 180 },
      { text: "Rắc đậu phộng rang, cuốn bánh tráng chấm nước mắm me đậu phộng.", voiceText: "Bước 3. Cuốn bánh tráng thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá cam hấp cuốn bánh tráng miền Trung", category: "Gỏi/Cuốn", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 260, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá cam tươi làm sạch", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả, gừng, hành lá & hành tím", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng, rau sống & mắm nêm", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Khứa nhẹ thân cá cam, ướp chút muối tiêu và gừng sả 10 phút.", voiceText: "Bước 1. Ướp cá cam với gừng sả.", timerSeconds: 600 },
      { text: "Hấp cách thủy 15–18 phút cho cá chín mềm thơm ngọt.", voiceText: "Bước 2. Hấp chín cá cam trong 18 phút.", timerSeconds: 1080 },
      { text: "Gỡ thịt cá cuốn bánh tráng cùng rau sống chấm mắm nêm dứa băm.", voiceText: "Bước 3. Cuốn bánh tráng chấm mắm nêm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm cháy kho quẹt miền Trung", category: "Kho", emoji: "🍚", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 88000, calories: 410, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cơm nguội ép mỏng", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt ba chỉ cắt nhỏ & tôm khô", amount: 220, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh, ớt hiểm, nước mắm & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áp chảo cơm nguội ép mỏng trên lửa nhỏ đến khi vàng giòn rụm hai mặt.", voiceText: "Bước 1. Áp chảo cơm cháy vàng giòn.", timerSeconds: 720 },
      { text: "Thắng tóp mỡ ba chỉ, phi thơm hành tỏi rồi kho tôm khô với nước mắm đường tiêu ớt 10 phút.", voiceText: "Bước 2. Kho quẹt tôm khô tóp mỡ sánh kẹo.", timerSeconds: 600 },
      { text: "Chấm cơm cháy nóng giòn vào nồi kho quẹt cay thơm.", voiceText: "Bước 3. Dùng nóng cơm cháy kho quẹt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò kho mật mía Nghệ An", category: "Kho", emoji: "🥩", cookTime: 65, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 165000, calories: 410, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp bò hoặc nạm bò cắt khối", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mật mía Nghệ An", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Gừng, sả, củ nén & ngũ vị hương", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với mật mía, củ nén giã, gừng, ngũ vị hương và nước mắm 25 phút.", voiceText: "Bước 1. Ướp thịt bò với mật mía và củ nén.", timerSeconds: 1500 },
      { text: "Xào săn bò với sả cây rồi đổ nước xâm xấp kho nhỏ lửa 45 phút cho mềm bóng.", voiceText: "Bước 2. Kho bò mật mía lửa nhỏ 45 phút.", timerSeconds: 2700 },
      { text: "Nước kho sánh màu cánh gián đẹp thì tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành bò kho mật mía.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mì Quảng tôm thịt Đà Nẵng", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 450, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Tôm tươi & thịt ba chỉ heo", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi mì Quảng tươi", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ nén, dầu điều, bánh tráng nướng & đậu phộng", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp tôm thịt với củ nén, nước mắm, tiêu và chút dầu điều 15 phút.", voiceText: "Bước 1. Ướp tôm thịt với củ nén.", timerSeconds: 900 },
      { text: "Xào săn tôm thịt rồi đổ nước xâm xấp rim lửa vừa 15 phút làm nước nhưn.", voiceText: "Bước 2. Nấu nước nhưn tôm thịt xâm xấp.", timerSeconds: 900 },
      { text: "Xếp mì Quảng lên rau sống, chan ít nước nhưn, rắc đậu phộng và bẻ bánh tráng nướng ăn kèm.", voiceText: "Bước 3. Trình bày tô mì Quảng tôm thịt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả cá chiên sốt cà chua Quy Nhơn", category: "Kho", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 95000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá chiên Quy Nhơn thái miếng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín băm nhỏ", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, thì là & nước mắm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên sơ lại chả cá cho vàng thơm bên ngoài.", voiceText: "Bước 1. Chiên sơ chả cá.", timerSeconds: 240 },
      { text: "Xào nhừ cà chua với hành tím, nêm nước mắm đường tạo xốt đỏ sánh.", voiceText: "Bước 2. Nấu xốt cà chua đỏ sánh.", timerSeconds: 300 },
      { text: "Cho chả cá vào rim 6 phút cho thấm xốt, rắc hành lá và thì là.", voiceText: "Bước 3. Rim chả cá thấm xốt cà.", timerSeconds: 360 }
    ]
  },
  {
    title: "Canh chua cá dìa Huế", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 215, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá dìa tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa & măng chua", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò gai & ớt xanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ cà chua, dứa và măng chua với hành tím rồi đổ nước sôi đun 5 phút.", voiceText: "Bước 1. Nấu nước dùng chua thanh.", timerSeconds: 300 },
      { text: "Thả cá dìa vào nấu chín 10 phút, vớt bọt và nêm vừa miệng.", voiceText: "Bước 2. Nấu chín cá dìa 10 phút.", timerSeconds: 600 },
      { text: "Thêm hành ngò và ớt xanh rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm hành ngò và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ốc hút xào sả ớt Đà Nẵng", category: "Xào", emoji: "🐚", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 75000, calories: 195, spicy: 3, meals: ["Tối"],
    ingredients: [
      { name: "Ốc hút (ốc gạo) chặt đít ngâm sạch", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả cây đập dập, ớt bột & lá chanh", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & dừa nạo sợi", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm sả ớt với dầu điều cho vàng dậy mùi cay nồng.", voiceText: "Bước 1. Phi thơm sả ớt với dầu điều.", timerSeconds: 240 },
      { text: "Trút ốc hút vào đảo đều lửa lớn với nước mắm, đường và chút nước 10 phút.", voiceText: "Bước 2. Xào ốc thấm gia vị cay nồng.", timerSeconds: 600 },
      { text: "Thêm lá chanh thái chỉ và dừa nạo sợi đảo nhanh rồi dùng nóng.", voiceText: "Bước 3. Thêm lá chanh và dùng nóng.", timerSeconds: 60 }
    ]
  },
  {
    title: "Măng trộn vừng chay Huế", category: "Chay", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 45000, calories: 155, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Măng tươi luộc kỹ xé sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mè trắng rang giã dập & rau răm", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương chay, đường, chanh & ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Vắt ráo măng tươi luộc kỹ rồi xào sơ nhanh với chút hành boa-rô.", voiceText: "Bước 1. Xào sơ măng tươi xé sợi.", timerSeconds: 240 },
      { text: "Để nguội bớt rồi trộn nước tương chay, chanh, đường và ớt băm.", voiceText: "Bước 2. Trộn gia vị chua cay ngọt.", timerSeconds: 120 },
      { text: "Thêm rau răm và mè trắng rang thơm lừng, ăn kèm bánh tráng nướng.", voiceText: "Bước 3. Rắc mè rang và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè bột lọc bọc dừa Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: true,
    costVnd: 48000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột năng tinh khiết", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cơm dừa già cắt hạt lựu", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đường thốt nốt, gừng tươi & mè rang", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nhồi bột năng với nước sôi thật dẻo, bọc từng viên cơm dừa vào giữa rồi vo tròn.", voiceText: "Bước 1. Bọc dừa vào bột năng vo viên.", timerSeconds: 600 },
      { text: "Luộc viên bột lọc đến khi trong suốt nổi lên rồi vớt vào tô nước lạnh.", voiceText: "Bước 2. Luộc chín trong suốt viên bột lọc.", timerSeconds: 480 },
      { text: "Nấu nước đường thốt nốt với gừng thái sợi, thả viên chè vào đun ấm 5 phút rồi rắc mè rang.", voiceText: "Bước 3. Nấu cùng nước đường gừng ấm.", timerSeconds: 300 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Bún riêu giò heo Sài Gòn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 65, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 510, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Giò heo chặt khoanh & cua đồng xay", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu hũ chiên, huyết luộc & cà chua", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & rau sống bào", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hầm giò heo 40 phút cho mềm, vớt bọt lấy nước dùng ngọt.", voiceText: "Bước 1. Hầm mềm giò heo 40 phút.", timerSeconds: 2400 },
      { text: "Nấu riêu cua đồng chưng cà chua dầu điều rồi trút vào nồi nước dùng cùng đậu hũ huyết.", voiceText: "Bước 2. Nấu riêu cua và thả đậu hũ.", timerSeconds: 720 },
      { text: "Trụng bún, xếp giò heo, riêu cua chan nước nóng ăn kèm rau sống mắm tôm.", voiceText: "Bước 3. Trình bày tô bún riêu giò heo.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh mì chảo bò bằm pate", category: "Gia đình", emoji: "🍳", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 95000, calories: 480, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Thịt bò bằm & pate gan", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà tươi", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Bánh mì giòn, cà chua & xà lách dưa leo", amount: 3, unit: "ổ", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi, xào nhanh thịt bò bằm với xốt cà chua nhẹ cho sánh.", voiceText: "Bước 1. Xào thịt bò bằm với xốt cà.", timerSeconds: 300 },
      { text: "Làm nóng chảo gang, cho pate và trứng ốp la vào chiên vừa chín tới.", voiceText: "Bước 2. Chiên ốp la và áp nóng pate.", timerSeconds: 240 },
      { text: "Múc bò xốt lên chảo nóng, rắc hành lá tiêu rồi chấm bánh mì giòn.", voiceText: "Bước 3. Dọn bánh mì chảo nóng hổi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà chiên nước mắm bơ tỏi", category: "Chiên/Nướng", emoji: "🍗", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 120000, calories: 430, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cánh gà hoặc đùi gà cắt khúc", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bơ lạt & tỏi băm nhuyễn", amount: 40, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Nước mắm, đường & tương ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với chút muối tiêu rồi chiên vàng giòn đều hai mặt khoảng 12 phút.", voiceText: "Bước 1. Chiên gà vàng giòn 12 phút.", timerSeconds: 720 },
      { text: "Đun chảy bơ lạt, phi thơm tỏi băm rồi cho nước mắm, đường và tương ớt đun sôi kẹo.", voiceText: "Bước 2. Nấu xốt bơ tỏi nước mắm.", timerSeconds: 180 },
      { text: "Trút gà vào đảo nhanh tay cho lớp xốt bóng vàng phủ đều rồi dùng nóng.", voiceText: "Bước 3. Áo đều gà trong xốt bơ tỏi.", timerSeconds: 120 }
    ]
  },
  {
    title: "Cá lóc hấp bầu Nam Bộ", category: "Gia đình", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 235, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc nguyên con làm sạch", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Quả bầu non gọt vỏ cắt khoanh dày", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, gừng sợi, nấm mèo & bún tươi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Khứa nhẹ thân cá, ướp chút muối tiêu, hành tím và gừng sợi 10 phút.", voiceText: "Bước 1. Ướp cá lóc với gừng tiêu.", timerSeconds: 600 },
      { text: "Xếp bầu non quanh thân cá trong đĩa sâu lòng, rắc hành lá nấm mèo.", voiceText: "Bước 2. Xếp bầu non quanh cá lóc.", timerSeconds: 240 },
      { text: "Hấp cách thủy 18 phút cho cá chín ngọt nước bầu thanh mát, cuốn bánh tráng chấm mắm nêm.", voiceText: "Bước 3. Hấp chín cá lóc với bầu 18 phút.", timerSeconds: 1080 }
    ]
  },
  {
    title: "Tôm xào măng tây tỏi", category: "Xào", emoji: "🦐", cookTime: 18, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 155000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm sú tươi bóc vỏ chừa đuôi", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng tây xanh cắt khúc", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh măng tây qua nước sôi 1 phút rồi ngâm nước lạnh cho xanh giòn.", voiceText: "Bước 1. Chần nhanh măng tây.", timerSeconds: 60 },
      { text: "Phi thơm tỏi, xào nhanh tôm cho săn đỏ hồng.", voiceText: "Bước 2. Xào săn tôm với tỏi.", timerSeconds: 180 },
      { text: "Cho măng tây vào đảo đều với dầu hào và tiêu 2 phút rồi tắt bếp.", voiceText: "Bước 3. Đảo đều tôm với măng tây.", timerSeconds: 120 }
    ]
  },
  {
    title: "Bò xào hành cần cà chua", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, hành tây & cần tây", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút dầu ăn 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào tái thịt bò lửa lớn rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào cà chua, hành tây và cần tây chín tới rồi trộn bò lại 30 giây.", voiceText: "Bước 3. Trộn rau củ với thịt bò.", timerSeconds: 180 }
    ]
  },
  {
    title: "Thịt ba rọi chiên sả ớt", category: "Chiên/Nướng", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 95000, calories: 420, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba rọi heo thái miếng vừa", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm & ớt hiểm băm", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & tiêu xay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ba rọi với sả băm, ớt, nước mắm và chút đường 15 phút.", voiceText: "Bước 1. Ướp thịt ba rọi sả ớt.", timerSeconds: 900 },
      { text: "Chiên thịt trên lửa vừa 10–12 phút đến khi vàng giòn xém cạnh.", voiceText: "Bước 2. Chiên vàng giòn thịt ba rọi.", timerSeconds: 720 },
      { text: "Thấm bớt dầu rồi dùng nóng kèm cơm trắng và dưa leo.", voiceText: "Bước 3. Hoàn thành ba rọi chiên sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh sườn non nấu củ cải trắng", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 105000, calories: 250, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Củ cải trắng gọt vỏ cắt khoanh", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò rí & tiêu xay", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non, ninh lửa nhỏ 25 phút và vớt bọt kỹ.", voiceText: "Bước 1. Ninh mềm sườn non 25 phút.", timerSeconds: 1500 },
      { text: "Thả củ cải trắng vào nấu thêm 12 phút cho ngọt mềm thanh mát.", voiceText: "Bước 2. Nấu mềm củ cải trắng.", timerSeconds: 720 },
      { text: "Nêm vừa miệng, rắc hành ngò và tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và múc canh ra tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi ngó sen tai heo Sài Gòn", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 120000, calories: 245, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Ngó sen tươi cắt khúc chẻ sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tai heo luộc giòn thái mỏng", amount: 280, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt, rau răm, hành phi & đậu phộng rang", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm ngó sen trong nước chanh đá 10 phút cho trắng giòn rồi để ráo.", voiceText: "Bước 1. Ngâm giòn ngó sen.", timerSeconds: 600 },
      { text: "Pha nước trộn gỏi chua ngọt hài hòa từ nước mắm, đường, chanh và tỏi ớt.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều ngó sen, tai heo, cà rốt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi ngó sen tai heo.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ nhồi nấm hấp tương", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 55000, calories: 185, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ trắng miếng dày", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô, nấm mèo & cà rốt băm", amount: 180, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu mè & hành boa-rô", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Khoét nhẹ giữa bìa đậu, trộn nhân đậu nghiền với các loại nấm và cà rốt băm rồi nhồi lại.", voiceText: "Bước 1. Nhồi nhân nấm vào đậu hũ.", timerSeconds: 420 },
      { text: "Rưới nước tương và dầu mè lên mặt đậu.", voiceText: "Bước 2. Rưới nước tương và dầu mè.", timerSeconds: 60 },
      { text: "Hấp cách thủy 12 phút cho chín thơm, rắc hành boa-rô phi rồi dùng nóng.", voiceText: "Bước 3. Hấp chín đậu hũ trong 12 phút.", timerSeconds: 720 }
    ]
  },
  {
    title: "Bí đỏ xào tỏi chay", category: "Chay", emoji: "🎃", cookTime: 18, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 32000, calories: 135, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bí đỏ gọt vỏ thái lát vừa", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & hành lá", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hạt nêm chay & dầu ăn", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi băm trên lửa vừa rồi cho bí đỏ vào đảo 3 phút.", voiceText: "Bước 1. Phi thơm tỏi và xào bí đỏ.", timerSeconds: 180 },
      { text: "Thêm chút nước ấm đậy nắp om 6 phút cho bí đỏ chín bùi.", voiceText: "Bước 2. Om bí đỏ chín bùi 6 phút.", timerSeconds: 360 },
      { text: "Nêm vừa miệng, thêm hành lá và tiêu rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè thái sầu riêng", category: "Tráng miệng", emoji: "🍨", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 125000, calories: 350, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Múi sầu riêng chín xay nhuyễn", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mít, nhãn, thốt nốt & thạch dừa", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sữa tươi, sữa đặc & nước cốt dừa", amount: 350, unit: "ml", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Khuấy đều sữa tươi, sữa đặc, nước cốt dừa và thịt sầu riêng rồi làm mát.", voiceText: "Bước 1. Pha hỗn hợp sữa sầu riêng béo thơm.", timerSeconds: 240 },
      { text: "Cắt sợi mít chín, tách cùi nhãn và chuẩn bị thốt nốt, thạch dừa.", voiceText: "Bước 2. Chuẩn bị các loại trái cây.", timerSeconds: 360 },
      { text: "Múc trái cây ra ly, chan nước sữa sầu riêng mát lạnh và thêm đá bào.", voiceText: "Bước 3. Trình bày ly chè thái sầu riêng.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà nấu củ nén Tây Nguyên", category: "Canh", emoji: "🍗", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 335, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Củ nén (hành tăm) giã dập & nghệ", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ớt hiểm xanh & rau răm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp gà với củ nén giã, chút nghệ tươi và nước mắm 15 phút.", voiceText: "Bước 1. Ướp gà với củ nén nghệ.", timerSeconds: 900 },
      { text: "Phi thơm phần củ nén còn lại, xào săn gà rồi đổ nước nấu mềm 20 phút.", voiceText: "Bước 2. Nấu gà lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Thêm ớt hiểm xanh đập dập và rau răm rồi dùng nóng.", voiceText: "Bước 3. Thêm ớt xanh và rau răm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lăng kho tộ tiêu xanh", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 165000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lăng tươi cắt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh nhánh & ớt hiểm", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, nước màu, đường & hành tỏi", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá lăng với nước mắm, đường, nước màu và hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp cá lăng 15 phút.", timerSeconds: 900 },
      { text: "Xếp cá vào tộ đất cùng tiêu xanh, kho lửa nhỏ 20 phút cho nước sánh kẹo.", voiceText: "Bước 2. Kho cá lăng với tiêu xanh.", timerSeconds: 1200 },
      { text: "Rắc hành lá và tiêu đen rồi dùng nóng với cơm.", voiceText: "Bước 3. Hoàn thành cá lăng kho tộ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò gác bếp xào cần tỏi", category: "Xào", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 185000, calories: 295, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò gác bếp xé sợi dày", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cần tây, tỏi tây & hành tây", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hấp mềm bò gác bếp 10 phút rồi xé sợi vừa ăn.", voiceText: "Bước 1. Hấp mềm và xé sợi bò gác bếp.", timerSeconds: 600 },
      { text: "Phi thơm tỏi, xào cần tây, tỏi tây và hành tây trên lửa lớn.", voiceText: "Bước 2. Xào thơm cần tây và hành tây.", timerSeconds: 240 },
      { text: "Cho bò gác bếp vào đảo chung 2 phút với chút dầu hào rồi tắt bếp.", voiceText: "Bước 3. Đảo đều bò gác bếp và hoàn thành.", timerSeconds: 120 }
    ]
  },
  {
    title: "Sườn non nướng sả ớt Gia Lai", category: "Chiên/Nướng", emoji: "🍖", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 138000, calories: 410, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt miếng vừa", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, ớt hiểm & tỏi băm", amount: 70, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mật ong, nước mắm & dầu điều", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp sườn non với sả, ớt, tỏi, nước mắm, mật ong và dầu điều 25 phút.", voiceText: "Bước 1. Ướp sườn non với sả ớt.", timerSeconds: 1500 },
      { text: "Nướng sườn ở 190°C khoảng 18 phút đến khi vàng thơm xém cạnh.", voiceText: "Bước 2. Nướng sườn vàng thơm 18 phút.", timerSeconds: 1080 },
      { text: "Dọn nóng chấm muối ớt xanh kèm dưa leo.", voiceText: "Bước 3. Dọn kèm muối ớt xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh rau dớn nấu tôm khô", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 68000, calories: 125, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau dớn rừng non nhặt khúc", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm khô ngâm mềm giã sơ", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tím & chút nước mắm", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào sơ tôm khô cho dậy mùi.", voiceText: "Bước 1. Xào thơm tôm khô.", timerSeconds: 180 },
      { text: "Đổ nước đun sôi 5 phút rồi thả rau dớn vào nấu 3 phút cho xanh giòn.", voiceText: "Bước 2. Nấu rau dớn chín xanh.", timerSeconds: 480 },
      { text: "Nêm vừa miệng rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành canh rau dớn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Xà lách xoong trộn thịt bò Đà Lạt", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 130000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Xà lách xoong Đà Lạt tươi", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt bò thăn thái mỏng", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua bi, hành tây & dầu giấm", amount: 180, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào nhanh thịt bò với tỏi băm và tiêu trên lửa lớn cho mềm ngọt.", voiceText: "Bước 1. Xào nhanh thịt bò.", timerSeconds: 120 },
      { text: "Xếp xà lách xoong, cà chua bi và hành tây ngâm đá ra đĩa.", voiceText: "Bước 2. Bày xà lách xoong ra đĩa.", timerSeconds: 180 },
      { text: "Rưới dầu giấm chua ngọt rồi đặt thịt bò lên trên dùng ngay.", voiceText: "Bước 3. Rưới dầu giấm và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bắp cải xào trứng Đà Lạt", category: "Xào", emoji: "🥬", cookTime: 18, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 45000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp cải Đà Lạt thái sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Trứng gà tươi", amount: 3, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Tỏi băm, hành lá & nước mắm", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Đánh tan trứng gà rồi chiên tơi sơ trên chảo nóng, trút ra đĩa.", voiceText: "Bước 1. Chiên tơi sơ trứng gà.", timerSeconds: 180 },
      { text: "Phi thơm tỏi, xào bắp cải lửa lớn 4 phút cho chín giòn.", voiceText: "Bước 2. Xào giòn bắp cải.", timerSeconds: 240 },
      { text: "Đổ trứng vào đảo đều 1 phút, nêm nước mắm, rắc hành lá và tiêu.", voiceText: "Bước 3. Trộn trứng và hoàn thành.", timerSeconds: 60 }
    ]
  },
  {
    title: "Cải bó xôi xào tỏi Đà Lạt", category: "Chay", emoji: "🥬", cookTime: 12, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 38000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải bó xôi (rau chân vịt) tươi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu ăn", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Chút muối & dầu hào chay", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch cải bó xôi, cắt khúc vừa rồi để ráo.", voiceText: "Bước 1. Rửa sạch cải bó xôi.", timerSeconds: 120 },
      { text: "Phi thơm tỏi, cho rau vào đảo nhanh lửa lớn 2 phút cho vừa xẹp xanh mướt.", voiceText: "Bước 2. Xào nhanh cải bó xôi 2 phút.", timerSeconds: 120 },
      { text: "Nêm nhẹ gia vị rồi tắt bếp dùng nóng ngay.", voiceText: "Bước 3. Hoàn thành cải bó xôi xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nấm đùi gà kho tiêu đen", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 58000, calories: 165, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm đùi gà cắt khoanh dày khứa ca rô", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tiêu đen giã dập & hành boa-rô", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Nước tương, dầu hào chay & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áp chảo sơ nấm đùi gà vàng nhẹ hai mặt cho săn dai.", voiceText: "Bước 1. Áp chảo sơ nấm đùi gà.", timerSeconds: 300 },
      { text: "Phi thơm hành boa-rô, cho nước tương, dầu hào chay, đường và tiêu đen đun sôi.", voiceText: "Bước 2. Nấu xốt tiêu đen thơm nồng.", timerSeconds: 180 },
      { text: "Thả nấm vào kho lửa nhỏ 8 phút cho thấm bóng rồi tắt bếp.", voiceText: "Bước 3. Kho nấm thấm xốt tiêu.", timerSeconds: 480 }
    ]
  },
  {
    title: "Gà xào lá chanh ớt xiêm", category: "Xào", emoji: "🍗", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 120000, calories: 330, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng nhỏ", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá chanh non & ớt xiêm xanh đập dập", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & tiêu", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với nước mắm, tiêu và hành tỏi băm 10 phút.", voiceText: "Bước 1. Ướp thịt gà 10 phút.", timerSeconds: 600 },
      { text: "Xào săn gà trên lửa vừa 12 phút cho thịt chín mềm vàng cạnh.", voiceText: "Bước 2. Xào săn thịt gà.", timerSeconds: 720 },
      { text: "Cho ớt xiêm xanh và lá chanh thái chỉ đảo nhanh 1 phút rồi tắt bếp.", voiceText: "Bước 3. Thêm lá chanh ớt xiêm.", timerSeconds: 60 }
    ]
  },
  {
    title: "Cháo sườn bắp non Đà Lạt", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 50, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 98000, calories: 350, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt nhỏ", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hạt bắp mỹ tươi & gạo tẻ", amount: 280, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò rí & tiêu xay", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non rồi hầm với gạo tẻ trong 35 phút cho cháo nhừ.", voiceText: "Bước 1. Hầm sườn non với gạo 35 phút.", timerSeconds: 2100 },
      { text: "Thả hạt bắp mỹ tươi vào nấu thêm 8 phút cho cháo ngọt thanh tự nhiên.", voiceText: "Bước 2. Nấu hạt bắp ngọt thanh.", timerSeconds: 480 },
      { text: "Nêm vừa miệng, thêm hành ngò và tiêu xay rồi múc nóng.", voiceText: "Bước 3. Hoàn thành tô cháo sườn bắp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mứt dâu tây sữa chua Đà Lạt", category: "Tráng miệng", emoji: "🍓", cookTime: 15, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 65000, calories: 215, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Dâu tây Đà Lạt tươi cắt nhỏ", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sữa chua không đường", amount: 2, unit: "hũ", aisle: "Trứng & Sữa" },
      { name: "Đường trắng & granola giòn", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Sên nhanh dâu tây cắt nhỏ với chút đường lửa vừa 8 phút cho sệt thơm.", voiceText: "Bước 1. Sên mứt dâu tây nhanh.", timerSeconds: 480 },
      { text: "Để nguội bớt rồi múc lên lớp sữa chua mát lạnh.", voiceText: "Bước 2. Phủ mứt dâu lên sữa chua.", timerSeconds: 60 },
      { text: "Rắc granola giòn thưởng thức ngay.", voiceText: "Bước 3. Rắc granola và thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Lẩu cá linh me non miền Tây", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 130000, calories: 225, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá linh tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Me non giã dập & cà chua", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bông súng, điên điển & bún tươi", amount: 450, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước với me non lọc lấy vị chua thanh dịu và cà chua bổ múi cau.", voiceText: "Bước 1. Nấu nước lẩu me non chua thanh.", timerSeconds: 480 },
      { text: "Nêm nước mắm đường vừa miệng, rắc tỏi phi và ngò om thơm lừng.", voiceText: "Bước 2. Nêm nếm và thêm tỏi phi.", timerSeconds: 120 },
      { text: "Thả cá linh và nhúng rau đồng miền Tây ăn nóng kèm bún tươi.", voiceText: "Bước 3. Thả cá linh và nhúng rau.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá hú kho thơm (dứa)", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 98000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá hú cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa (thơm) chín cắt lát", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước màu, nước mắm, tiêu & ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá hú với nước mắm, đường, nước màu và hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp cá hú 15 phút.", timerSeconds: 900 },
      { text: "Xếp dứa dưới đáy nồi, đặt cá lên trên đổ nước xâm xấp kho lửa nhỏ 20 phút.", voiceText: "Bước 2. Kho cá hú với dứa 20 phút.", timerSeconds: 1200 },
      { text: "Nước kho sánh vị chua ngọt hài hòa thì rắc hành lá và tiêu.", voiceText: "Bước 3. Hoàn thành cá hú kho thơm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ốc bươu xào sả ớt miền Tây", category: "Xào", emoji: "🐚", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 88000, calories: 195, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Thịt ốc bươu làm sạch thái lát", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm & ớt hiểm băm", amount: 70, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & rau răm", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Bóp sạch nhớt ốc với chanh muối rồi chần sơ 2 phút cho giòn.", voiceText: "Bước 1. Sơ chế sạch và chần sơ ốc.", timerSeconds: 240 },
      { text: "Phi thơm sả ớt băm, cho thịt ốc vào đảo nhanh lửa lớn 4 phút.", voiceText: "Bước 2. Xào nhanh thịt ốc với sả ớt.", timerSeconds: 240 },
      { text: "Nêm nước mắm đường vừa miệng, thêm rau răm đảo đều rồi tắt bếp.", voiceText: "Bước 3. Thêm rau răm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm sú rang me miền Tây", category: "Xào", emoji: "🦐", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 155000, calories: 270, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm sú tươi cắt bớt râu", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước cốt me chín", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi băm, nước mắm, đường & hành lá", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên sơ tôm sú trên lửa lớn cho vỏ giòn đỏ hồng rồi vớt ra.", voiceText: "Bước 1. Chiên sơ tôm sú giòn vỏ.", timerSeconds: 240 },
      { text: "Phi thơm tỏi, nấu sôi nước cốt me với nước mắm và đường cho sánh kẹo.", voiceText: "Bước 2. Nấu xốt me chua ngọt sánh.", timerSeconds: 240 },
      { text: "Trút tôm vào đảo đều 3 phút cho xốt bám bóng, rắc hành lá rồi tắt bếp.", voiceText: "Bước 3. Rang tôm thấm đều xốt me.", timerSeconds: 180 }
    ]
  },
  {
    title: "Cá lóc đồng chiên giòn mắm xoài", category: "Chiên/Nướng", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 125000, calories: 360, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc đồng nguyên con khứa vảy", amount: 850, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xoài xanh bào sợi & ớt tỏi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm ngon, đường & rau sống", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm sạch thấm khô cá lóc rồi chiên ngập dầu lửa vừa 15 phút cho giòn rụm.", voiceText: "Bước 1. Chiên giòn cá lóc trong 15 phút.", timerSeconds: 900 },
      { text: "Pha nước mắm đường tỏi ớt rồi trộn đều với xoài xanh bào sợi.", voiceText: "Bước 2. Pha chén nước mắm xoài xanh.", timerSeconds: 180 },
      { text: "Rưới mắm xoài lên cá giòn hoặc chấm ăn nóng kèm cơm trắng.", voiceText: "Bước 3. Dọn cá chiên giòn kèm mắm xoài.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu xương heo Cần Thơ", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 55, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 125000, calories: 440, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Xương ống heo & thịt nạc luộc", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hủ tiếu dai Cần Thơ", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ cải trắng, giá hẹ & tỏi phi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần xương heo rồi ninh lửa nhỏ với củ cải trắng 40 phút lấy nước ngọt trong.", voiceText: "Bước 1. Hầm xương heo với củ cải trắng.", timerSeconds: 2400 },
      { text: "Trụng hủ tiếu và giá hẹ vào tô, xếp thịt luộc và xương.", voiceText: "Bước 2. Trụng hủ tiếu và xếp thịt.", timerSeconds: 180 },
      { text: "Chan nước dùng nóng hổi, rắc hành lá tiêu xay và tỏi phi.", voiceText: "Bước 3. Chan nước dùng nóng hổi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún mắm miền Tây thịt quay", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 50, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 165000, calories: 490, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mắm cá linh & cá sặc", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo quay, tôm & cá ba sa", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, cà tím, bông súng & rau đắng", amount: 700, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu rã mắm lọc trong rồi đun với sả cây đập dập, nước dừa và cà tím 20 phút.", voiceText: "Bước 1. Nấu nước lèo mắm với sả và cà tím.", timerSeconds: 1200 },
      { text: "Thả cá và tôm vào nấu chín tới.", voiceText: "Bước 2. Nấu chín cá và tôm.", timerSeconds: 360 },
      { text: "Trụng bún, xếp heo quay da giòn, tôm cá, chan nước mắm nóng ăn kèm rau đắng bông súng.", voiceText: "Bước 3. Trình bày tô bún mắm heo quay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá kèo bông điên điển", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 105000, calories: 210, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá kèo tươi sạch nhớt", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông điên điển tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om & tỏi phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me với cà chua, nêm chua ngọt vừa miệng.", voiceText: "Bước 1. Nấu nước me cà chua.", timerSeconds: 360 },
      { text: "Thả cá kèo vào nấu 5 phút rồi cho bông điên điển vào đảo nhanh 1 phút.", voiceText: "Bước 2. Nấu cá kèo và bông điên điển.", timerSeconds: 360 },
      { text: "Thêm ngò om, ớt và tỏi phi rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm ngò om và tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt khìa nước dừa miền Tây", category: "Kho", emoji: "🍗", cookTime: 55, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 440, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi vịt hoặc thịt vịt chặt miếng lớn", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi", amount: 500, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Ngũ vị hương, tỏi băm, nước tương & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chà sạch vịt với muối gừng rượu, ướp ngũ vị hương, tỏi, nước tương và đường 25 phút.", voiceText: "Bước 1. Ướp thịt vịt với ngũ vị hương.", timerSeconds: 1500 },
      { text: "Áp chảo vịt cho xém vàng đều hai mặt.", voiceText: "Bước 2. Áp chảo vàng đều thịt vịt.", timerSeconds: 480 },
      { text: "Đổ ngập nước dừa tươi khìa lửa nhỏ 35 phút cho nước sánh bóng ôm lấy thịt.", voiceText: "Bước 3. Khìa vịt với nước dừa 35 phút.", timerSeconds: 2100 }
    ]
  },
  {
    title: "Gỏi bưởi khô mực miền Tây", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 155000, calories: 225, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tép bưởi Năm Roi tách múi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Khô mực nướng xé sợi", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, cà rốt, đậu phộng rang & hành phi", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nướng chín thơm khô mực rồi đập mềm xé sợi vừa ăn.", voiceText: "Bước 1. Nướng và xé sợi khô mực.", timerSeconds: 360 },
      { text: "Pha nước mắm trộn gỏi chua ngọt tỏi ớt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn nhẹ tép bưởi, khô mực, cà rốt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi bưởi khô mực.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bông so đũa xào tỏi", category: "Chay", emoji: "🥬", cookTime: 12, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 38000, calories: 95, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông so đũa tươi bỏ nhụy", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu ăn", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút đường muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nhặt sạch nhụy bông so đũa, rửa nhẹ rồi để ráo nước.", voiceText: "Bước 1. Nhặt sạch nhụy bông so đũa.", timerSeconds: 180 },
      { text: "Phi thơm tỏi, đảo nhanh bông so đũa lửa lớn 2 phút cho vừa chín giòn.", voiceText: "Bước 2. Xào nhanh bông so đũa với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Nêm nếm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh da lợn đậu xanh lá dứa", category: "Tráng miệng", emoji: "🍨", cookTime: 50, difficulty: "Trung bình", region: "Miền Tây", isVeg: true,
    costVnd: 62000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột năng & bột gạo", amount: 220, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh cà vỏ hấp chín xay nhuyễn", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt lá dứa, nước cốt dừa & đường", amount: 350, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chia bột thành 2 phần: một phần pha nước cốt lá dứa, một phần pha đậu xanh xay nhuyễn.", voiceText: "Bước 1. Pha 2 lớp bột lá dứa và đậu xanh.", timerSeconds: 480 },
      { text: "Đổ từng lớp mỏng xen kẽ vào khuôn, hấp mỗi lớp 5 phút cho se mặt rồi đổ lớp tiếp theo.", voiceText: "Bước 2. Hấp xen kẽ từng lớp bánh.", timerSeconds: 1800 },
      { text: "Hấp thêm 10 phút lớp cuối, để nguội hẳn rồi cắt miếng hình thoi.", voiceText: "Bước 3. Để nguội và cắt bánh thưởng thức.", timerSeconds: 600 }
    ]
  }
]);
