// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 1/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Bún thang Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 75, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 155000, calories: 420, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bún sợi nhỏ", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Ức gà ta luộc xé sợi", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giò lụa thái chỉ", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà tráng mỏng thái chỉ", amount: 3, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Tôm khô, nấm hương, củ cải khô", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh xương gà với tôm khô và nấm hương trong 45 phút, lọc nước dùng trong ngọt thanh.", voiceText: "Bước 1. Ninh nước dùng gà với tôm khô và nấm hương.", timerSeconds: 2700 },
      { text: "Thái chỉ gà luộc, giò lụa, trứng tráng mỏng và củ cải muối.", voiceText: "Bước 2. Thái chỉ gà, giò lụa và trứng tráng.", timerSeconds: 480 },
      { text: "Trụng bún, xếp đều các nguyên liệu lên mặt bát, chan nước dùng nóng và thêm chút hành răm.", voiceText: "Bước 3. Trình bày bát bún thang và chan nước dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả cá Lã Vọng", category: "Chiên/Nướng", emoji: "🐟", cookTime: 40, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 175000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Phi lê cá lăng hoặc cá lóc", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nghệ tươi, riềng băm, mẻ", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thì là & hành lá cắt khúc", amount: 2, unit: "bó", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & đậu phộng rang", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá với nghệ, riềng, mẻ, mắm tôm (hoặc nước mắm) và chút đường 20 phút.", voiceText: "Bước 1. Ướp cá với nghệ, riềng và mẻ 20 phút.", timerSeconds: 1200 },
      { text: "Áp chảo cá vàng hai mặt rồi cho thì là và hành lá vào đảo thơm trên lửa vừa.", voiceText: "Bước 2. Áp chảo cá và đảo cùng thì là, hành lá.", timerSeconds: 600 },
      { text: "Dọn nóng cùng bún tươi, đậu phộng rang và nước chấm pha vừa miệng.", voiceText: "Bước 3. Dọn nóng cùng bún và đậu phộng rang.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún ốc Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 120000, calories: 360, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ốc bươu / ốc nhồi", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cà chua chín", amount: 4, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Giấm bỗng & hành tím", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm sạch ốc, luộc chín rồi khều thịt, giữ lại phần nước luộc trong.", voiceText: "Bước 1. Luộc ốc và lọc lấy nước trong.", timerSeconds: 600 },
      { text: "Xào cà chua với hành tím cho lên màu đẹp, đổ nước luộc ốc vào đun sôi và nêm giấm bỗng.", voiceText: "Bước 2. Xào cà chua và nấu nước dùng giấm bỗng.", timerSeconds: 480 },
      { text: "Trụng bún, xếp ốc và chan nước dùng nóng, ăn kèm rau sống và ớt chưng.", voiceText: "Bước 3. Trình bày tô bún ốc và chan nước nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nem cua bể Hải Phòng", category: "Chiên/Nướng", emoji: "🥢", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 185000, calories: 410, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt cua biển tươi", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt nạc vai bằm & tôm bằm", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Miến dong, mộc nhĩ, nấm hương", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh đa nem & trứng gà", amount: 1, unit: "xấp", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn đều thịt cua, thịt heo bằm, tôm, miến ngâm cắt nhỏ, mộc nhĩ, nấm hương và trứng.", voiceText: "Bước 1. Trộn đều nhân nem cua bể.", timerSeconds: 480 },
      { text: "Gói nem thành hình vuông đặc trưng của Hải Phòng.", voiceText: "Bước 2. Gói nem hình vuông chắc tay.", timerSeconds: 600 },
      { text: "Chiên nem ngập dầu lửa vừa 12 phút đến khi vàng giòn rụm, cắt chéo 4 miếng ăn kèm nước mắm chua ngọt.", voiceText: "Bước 3. Chiên nem vàng giòn trong 12 phút.", timerSeconds: 720 }
    ]
  },
  {
    title: "Bánh đa cua Hải Phòng", category: "Bún/Phở/Mì", emoji: "🦀", cookTime: 55, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 430, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bánh đa đỏ Hải Phòng", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cua đồng xay lọc nước", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chả lá lốt & chả cá", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau muống & cà chua", amount: 300, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước cua đồng lửa vừa cho gạch cua đóng tảng rồi vớt nhẹ ra.", voiceText: "Bước 1. Nấu nước dùng cua đồng.", timerSeconds: 720 },
      { text: "Phi thơm hành khô với gạch cua và cà chua tạo màu đỏ cam hấp dẫn.", voiceText: "Bước 2. Chưng gạch cua với cà chua.", timerSeconds: 300 },
      { text: "Trụng bánh đa đỏ và rau muống, xếp chả lá lốt rồi chan nước dùng cua nóng.", voiceText: "Bước 3. Chan nước dùng nóng vào bát bánh đa cua.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún dọc mùng Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 125000, calories: 440, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non & mọc thịt heo", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dọc mùng (bạc hà)", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & cà chua", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, mùi tàu, nghệ", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Tước vỏ dọc mùng, bóp muối rồi rửa sạch vắt ráo để không bị ngứa.", voiceText: "Bước 1. Sơ chế dọc mùng sạch với muối.", timerSeconds: 420 },
      { text: "Hầm sườn non 25 phút với cà chua xào nghệ, thả viên mọc vào nấu chín nổi lên.", voiceText: "Bước 2. Hầm sườn và thả mọc chín.", timerSeconds: 1500 },
      { text: "Trụng dọc mùng, bún tươi, chan nước dùng nóng và rắc hành mùi.", voiceText: "Bước 3. Trình bày tô bún dọc mùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt đông miền Bắc", category: "Kho", emoji: "🥩", cookTime: 60, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 390, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt chân giò heo & tai heo", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mộc nhĩ & nấm hương khô", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tiêu đen hạt & nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sạch thịt chân giò và tai heo, thái miếng vừa ăn.", voiceText: "Bước 1. Chần sạch và thái thịt chân giò.", timerSeconds: 300 },
      { text: "Xào săn thịt với mộc nhĩ, nấm hương và nước mắm, đổ ngập nước ninh mềm 40 phút.", voiceText: "Bước 2. Ninh thịt lửa nhỏ 40 phút.", timerSeconds: 2400 },
      { text: "Để nguội rồi cất ngăn mát tủ lạnh 4 giờ cho đông trong, ăn kèm dưa hành.", voiceText: "Bước 3. Để nguội rồi làm lạnh cho thịt đông lại.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả mực Hạ Long", category: "Chiên/Nướng", emoji: "🦑", cookTime: 35, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 190000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực nang tươi dày thịt", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ gáy heo thái hạt lựu", amount: 80, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím, tỏi, thì là, tiêu", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Thấm thật khô mực, xay/giã sơ cùng mỡ heo, tiêu và nước mắm cho dẻo dai.", voiceText: "Bước 1. Giã dẻo mực với gia vị.", timerSeconds: 600 },
      { text: "Nặn thành miếng tròn dẹt vừa ăn.", voiceText: "Bước 2. Nặn chả mực tròn dẹt.", timerSeconds: 300 },
      { text: "Chiên vàng phồng hai mặt trong 8 phút rồi vớt ra giấy thấm dầu.", voiceText: "Bước 3. Chiên chả mực vàng phồng 8 phút.", timerSeconds: 480 }
    ]
  },
  {
    title: "Miến ngan Hà Nội", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 55, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 140000, calories: 370, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ngan (vịt xiêm)", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Miến dong khô", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Măng khô xé sợi & gừng nướng", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc chín ngan với gừng nướng và hành tím, vớt thịt ra chặt miếng.", voiceText: "Bước 1. Luộc chín ngan với gừng hành.", timerSeconds: 1800 },
      { text: "Xào măng khô với nước mắm rồi cho vào nồi nước luộc ngan ninh thêm 10 phút.", voiceText: "Bước 2. Nấu măng trong nước dùng ngan.", timerSeconds: 600 },
      { text: "Trụng miến dong, xếp thịt ngan, măng và hành răm rồi chan nước dùng nóng.", voiceText: "Bước 3. Trình bày tô miến ngan nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Phở cuốn Ngũ Xã", category: "Gỏi/Cuốn", emoji: "🌯", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 290, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bánh phở cuốn lá lớn", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xà lách, rau mùi, húng láng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào nhanh thịt bò với tỏi băm và dầu hào trên lửa lớn 2 phút.", voiceText: "Bước 1. Xào nhanh thịt bò với tỏi 2 phút.", timerSeconds: 120 },
      { text: "Trải lá phở, xếp xà lách, rau thơm và thịt bò rồi cuộn tròn chắc tay.", voiceText: "Bước 2. Cuộn tròn lá phở với rau và bò.", timerSeconds: 600 },
      { text: "Pha nước mắm chua ngọt kèm đu đủ cà rốt ngâm giấm để chấm.", voiceText: "Bước 3. Pha nước chấm chua ngọt và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh măng lưỡi lợn", category: "Canh", emoji: "🍲", cookTime: 70, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 130000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Xương sườn heo", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng lưỡi lợn khô (đã ngâm)", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá & hành tím", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc xả măng lưỡi lợn 2 lần cho hết vị chua chát, xé sợi to.", voiceText: "Bước 1. Luộc xả sạch măng khô.", timerSeconds: 900 },
      { text: "Xào sơ măng với nước mắm, cho vào nồi xương hầm lửa nhỏ 40 phút cho mềm.", voiceText: "Bước 2. Hầm măng với xương 40 phút.", timerSeconds: 2400 },
      { text: "Nêm lại vừa ăn, rắc hành lá cắt nhỏ rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và hoàn thành món canh măng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Xôi xéo Hà Nội", category: "Chay", emoji: "🍚", cookTime: 50, difficulty: "Trung bình", region: "Miền Bắc", isVeg: true,
    costVnd: 58000, calories: 380, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Gạo nếp cái hoa vàng (ngâm nước nghệ)", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh cà vỏ hấp chín", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tím phi vàng giòn", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đồ gạo nếp đã ngâm nước nghệ trong xửng hấp 30 phút cho hạt dẻo bóng.", voiceText: "Bước 1. Hấp xôi nếp nghệ trong 30 phút.", timerSeconds: 1800 },
      { text: "Giã nhuyễn đậu xanh hấp chín, nắm thành viên tròn chắc.", voiceText: "Bước 2. Nắm viên đậu xanh hấp.", timerSeconds: 300 },
      { text: "Xới xôi nóng, thái lát mỏng đậu xanh lên trên, rắc hành phi và rưới chút dầu hành.", voiceText: "Bước 3. Xéo đậu xanh lên xôi và rắc hành phi.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bún cá Nha Trang", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 120000, calories: 360, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thu chiên & hấp", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xương cá thu / cá cờ", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, cà chua, dứa", amount: 600, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh xương cá với dứa và cà chua 30 phút lấy nước dùng ngọt thanh không tanh.", voiceText: "Bước 1. Ninh nước dùng cá với dứa và cà chua.", timerSeconds: 1800 },
      { text: "Cắt lát chả cá chiên và chả cá hấp vừa ăn.", voiceText: "Bước 2. Cắt lát chả cá.", timerSeconds: 180 },
      { text: "Trụng bún, xếp chả cá, hành lá rồi chan nước dùng nóng, ăn kèm rau sống và mắm ruốc.", voiceText: "Bước 3. Chan nước dùng nóng vào tô bún cá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cao lầu Hội An", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 450, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Sợi mì cao lầu", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt nạc vai heo (xá xíu)", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giá đỗ & rau thơm Trà Quế", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, ngũ vị hương, tỏi", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt heo với nước tương, ngũ vị hương, tỏi và đường rồi rim mềm 30 phút.", voiceText: "Bước 1. Rim thịt xá xíu cao lầu 30 phút.", timerSeconds: 1800 },
      { text: "Trụng sợi cao lầu qua nước sôi, xếp giá đỗ và rau thơm vào tô.", voiceText: "Bước 2. Trụng mì cao lầu và xếp rau.", timerSeconds: 180 },
      { text: "Thái lát thịt xá xíu, rưới nước sốt thịt sóng sánh và thêm bánh đa chiên giòn.", voiceText: "Bước 3. Xếp thịt, rưới sốt và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm hến Huế", category: "Gia đình", emoji: "🍚", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 75000, calories: 330, spicy: 2, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt hến tươi", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cơm nguội tơi hạt", amount: 4, unit: "chén", aisle: "Gia vị & Đồ khô" },
      { name: "Dọc mùng, rau sống, đậu phộng rang", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mắm ruốc Huế, gừng, ớt", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào săn thịt hến với hành tỏi, gừng, chút mắm ruốc và ớt băm.", voiceText: "Bước 1. Xào thơm thịt hến với mắm ruốc và gừng.", timerSeconds: 300 },
      { text: "Đun nóng phần nước luộc hến với chút gừng làm nước canh ăn kèm.", voiceText: "Bước 2. Đun nước luộc hến nóng.", timerSeconds: 300 },
      { text: "Xới cơm nguội, xếp rau sống, hến xào, đậu phộng rang, da heo chiên giòn rồi chan nhẹ nước hến.", voiceText: "Bước 3. Trình bày tô cơm hến chuẩn vị Huế.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh bèo chén Huế", category: "Gia đình", emoji: "🥣", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 68000, calories: 250, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bột gạo tẻ & bột năng", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi băm nhuyễn (làm tôm chấy)", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ hành & bánh mì chiên giòn", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Khuấy bột gạo với nước và chút dầu ăn, để nghỉ 15 phút rồi đổ vào chén nhỏ hấp 8 phút.", voiceText: "Bước 1. Hấp bánh bèo chén trong 8 phút.", timerSeconds: 480 },
      { text: "Rang khô tôm băm trên chảo nhỏ lửa đến khi tơi bông màu cam đẹp.", voiceText: "Bước 2. Rang tôm chấy tơi bông.", timerSeconds: 420 },
      { text: "Rưới mỡ hành, tôm chấy, bánh mì giòn và chan nước mắm ngọt.", voiceText: "Bước 3. Phủ tôm chấy, mỡ hành và chan nước mắm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh canh chả cá Quy Nhơn", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 110000, calories: 390, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Sợi bánh canh bột gạo", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Chả cá chiên & hấp", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím, hành lá, tiêu xanh", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng từ đầu cá hoặc xương heo trong 25 phút, vớt bọt trong.", voiceText: "Bước 1. Ninh nước dùng bánh canh trong 25 phút.", timerSeconds: 1500 },
      { text: "Cho sợi bánh canh vào nấu mềm tới rồi nêm nước mắm và đường vừa ăn.", voiceText: "Bước 2. Nấu mềm sợi bánh canh.", timerSeconds: 300 },
      { text: "Múc ra tô, xếp chả cá cắt lát, rắc hành ngò và tiêu xay.", voiceText: "Bước 3. Xếp chả cá và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mì Quảng ếch Đà Nẵng", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 410, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ếch làm sạch chặt miếng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi mì Quảng tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nghệ tươi, sả băm, nén (hành tăm)", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu phộng rang & bánh tráng nướng", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ếch với nghệ, sả băm, hành tăm và nước mắm 15 phút.", voiceText: "Bước 1. Ướp thịt ếch với nghệ và sả.", timerSeconds: 900 },
      { text: "Xào săn ếch rồi thêm ít nước rim sền sệt 18 phút.", voiceText: "Bước 2. Kho rim thịt ếch 18 phút.", timerSeconds: 1080 },
      { text: "Xếp mì Quảng, rau sống, chan xấp xỉ nước ếch, rắc đậu phộng và bánh tráng.", voiceText: "Bước 3. Trình bày tô mì Quảng ếch.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nem lụi Huế", category: "Chiên/Nướng", emoji: "🍢", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 360, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Giò sống & thịt nạc vai xay", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả cây để quấn nem", amount: 10, unit: "cây", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng, rau sống, khế chua", amount: 1, unit: "phần", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trộn giò sống, thịt xay, tiêu, tỏi và chút nước mắm rồi quết đều quanh đầu cây sả.", voiceText: "Bước 1. Quết thịt quanh cây sả.", timerSeconds: 480 },
      { text: "Nướng nem lụi bằng nồi chiên không dầu hoặc bếp than 15 phút cho vàng thơm.", voiceText: "Bước 2. Nướng nem lụi 15 phút.", timerSeconds: 900 },
      { text: "Cuốn cùng bánh tráng, rau sống và chấm tương đậu phộng đặc.", voiceText: "Bước 3. Dọn kèm bánh tráng và tương chấm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún mắm nêm Đà Nẵng", category: "Bún/Phở/Mì", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 105000, calories: 380, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bún tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo quay giòn hoặc luộc", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mắm nêm pha sẵn & dứa băm", amount: 150, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Mít non luộc, rau sống, đậu phộng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Pha mắm nêm với dứa băm nhuyễn, tỏi, ớt, đường và chút chanh cho dịu mặn.", voiceText: "Bước 1. Pha mắm nêm với dứa, tỏi và ớt.", timerSeconds: 300 },
      { text: "Thái miếng thịt quay/luộc, trộn đều cùng mít non luộc và rau sống.", voiceText: "Bước 2. Thái thịt và chuẩn bị rau.", timerSeconds: 240 },
      { text: "Cho bún, thịt, đậu phộng rang vào tô rồi rưới mắm nêm trộn đều.", voiceText: "Bước 3. Rưới mắm nêm và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá nục hấp cuốn bánh tráng", category: "Gỏi/Cuốn", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 85000, calories: 260, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá nục tươi làm sạch", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím thái lát & gừng sợi", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng & rau sống tổng hợp", amount: 1, unit: "phần", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xếp cá nục vào đĩa với hành tím, gừng sợi và chút muối hạt, tiêu.", voiceText: "Bước 1. Ướp cá nục với hành và gừng.", timerSeconds: 240 },
      { text: "Hấp cách thủy 15 phút cho cá chín ngọt thịt.", voiceText: "Bước 2. Hấp cá nục trong 15 phút.", timerSeconds: 900 },
      { text: "Dọn nóng cuốn bánh tráng với rau sống và nước mắm ớt tỏi.", voiceText: "Bước 3. Cuốn bánh tráng và chấm mắm ớt tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè hạt sen nhãn lồng Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 75000, calories: 190, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Hạt sen tươi", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nhãn lồng bóc vỏ bỏ hạt", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đường phèn", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc hạt sen tươi 25 phút cho bở mềm nhưng không nát, vớt ra.", voiceText: "Bước 1. Luộc mềm hạt sen 25 phút.", timerSeconds: 1500 },
      { text: "Khéo léo lồng hạt sen vào bên trong cùi nhãn.", voiceText: "Bước 2. Lồng hạt sen vào trái nhãn.", timerSeconds: 480 },
      { text: "Đun sôi nhẹ nước đường phèn, thả nhãn bọc sen vào 2 phút rồi tắt bếp dùng mát.", voiceText: "Bước 3. Nấu nước đường phèn và thả nhãn.", timerSeconds: 120 }
    ]
  },
  {
    title: "Bún chả cá Đà Nẵng", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 370, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thu Đà Nẵng", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bí đỏ, bắp cải, măng tươi, cà chua", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & hành tím", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hầm bí đỏ, bắp cải, măng tươi và cà chua trong 25 phút cho nước ngọt tự nhiên.", voiceText: "Bước 1. Hầm rau củ lấy nước ngọt.", timerSeconds: 1500 },
      { text: "Nêm chút mắm ruốc pha loãng, nước mắm và đường cho đậm vị Đà Nẵng.", voiceText: "Bước 2. Nêm nếm nước dùng bún chả cá.", timerSeconds: 180 },
      { text: "Trụng bún, xếp chả cá và chan nước dùng nóng, ăn kèm hành tím ngâm giấm.", voiceText: "Bước 3. Chan nước nóng và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ um cà Huế", category: "Chay", emoji: "🍅", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 45000, calories: 220, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ trắng / chiên", amount: 4, unit: "miếng", aisle: "Rau củ & Nấm" },
      { name: "Cà chua chín & cà tím", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô, ớt & nước tương", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cắt đậu hũ và cà tím thành miếng vừa ăn, ngâm cà tím nước muối loãng.", voiceText: "Bước 1. Sơ chế đậu hũ và cà tím.", timerSeconds: 300 },
      { text: "Phi thơm boa-rô, xào cà chua mềm rồi cho cà tím và đậu hũ vào um lửa nhỏ 12 phút.", voiceText: "Bước 2. Um cà tím và đậu hũ 12 phút.", timerSeconds: 720 },
      { text: "Nêm nước tương, ớt và tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Nêm lại và dọn nóng.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Cơm tấm sườn bì chả", category: "Chiên/Nướng", emoji: "🍖", cookTime: 45, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 520, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Sườn cốt lết heo", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tấm (nấu cơm)", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả, tỏi, mật ong, nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đồ chua & mỡ hành", amount: 1, unit: "phần", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp sườn cốt lết với sả băm, tỏi, mật ong, dầu hào và nước mắm ít nhất 20 phút.", voiceText: "Bước 1. Ướp sườn cốt lết 20 phút.", timerSeconds: 1200 },
      { text: "Nướng sườn bằng nồi chiên không dầu hoặc bếp than 16 phút cho xém cạnh thơm lừng.", voiceText: "Bước 2. Nướng sườn vàng thơm 16 phút.", timerSeconds: 960 },
      { text: "Xới cơm tấm, xếp sườn, rưới mỡ hành, đồ chua và nước mắm kẹo chua ngọt.", voiceText: "Bước 3. Dọn đĩa cơm tấm sườn mỡ hành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh tráng cuốn thịt luộc Sài Gòn", category: "Gỏi/Cuốn", emoji: "🌯", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 110000, calories: 320, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ / chân giò heo", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng mỏng & bún tươi", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dưa leo, dứa, rau sống", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín thịt heo với hành tím và chút muối trong 22 phút rồi ngâm nước lạnh cho giòn bì.", voiceText: "Bước 1. Luộc thịt heo 22 phút.", timerSeconds: 1320 },
      { text: "Thái thịt lát mỏng đều tay.", voiceText: "Bước 2. Thái mỏng thịt luộc.", timerSeconds: 240 },
      { text: "Dọn kèm bánh tráng, bún, rau sống, dứa và nước chấm tỏi ớt.", voiceText: "Bước 3. Cuốn bánh tráng và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò né Sài Gòn", category: "Chiên/Nướng", emoji: "🍳", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 430, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái bản lớn", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà", amount: 4, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Pate gan & bơ lạt", amount: 100, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Bánh mì giòn & xà lách", amount: 4, unit: "ổ", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu đen 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Làm nóng chảo gang với bơ lạt, áp chảo bò chín tới, đập trứng và cho pate cạnh bên.", voiceText: "Bước 2. Áp chảo bò, trứng và pate trên chảo nóng.", timerSeconds: 300 },
      { text: "Dọn nóng chấm bánh mì giòn kèm salad dầu giấm.", voiceText: "Bước 3. Dọn kèm bánh mì và salad.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu sa tế Nai", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 150000, calories: 460, spicy: 2, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Hủ tiếu dai", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt bò / thịt nai thái mỏng", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sa tế, đậu phộng xay, mè rang", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Dưa leo, giá đỗ, hẹ", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào thơm sa tế với tỏi, sả, thêm nước dùng xương và đậu phộng xay đun sánh 15 phút.", voiceText: "Bước 1. Nấu nước dùng sa tế sánh thơm.", timerSeconds: 900 },
      { text: "Trụng hủ tiếu, giá hẹ và thịt thái mỏng.", voiceText: "Bước 2. Trụng hủ tiếu và thịt.", timerSeconds: 180 },
      { text: "Chan nước dùng sa tế nóng sệt, thêm dưa leo và chanh ớt.", voiceText: "Bước 3. Chan nước sa tế và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi ngó sen chay", category: "Chay", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 58000, calories: 190, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Ngó sen tươi cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ chiên thái sợi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà rốt, rau răm, đậu phộng rang", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm ngó sen với nước chanh pha loãng cho trắng giòn rồi để ráo.", voiceText: "Bước 1. Ngâm trắng ngó sen.", timerSeconds: 300 },
      { text: "Pha sốt trộn chay từ nước tương, chanh, đường và ớt băm.", voiceText: "Bước 2. Pha sốt trộn gỏi chay.", timerSeconds: 180 },
      { text: "Trộn đều ngó sen, cà rốt, đậu hũ, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi và rắc đậu phộng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá kèo kho rau răm", category: "Kho", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 105000, calories: 310, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá kèo tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm tươi", amount: 1, unit: "bó lớn", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, tiêu sọ", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch cá kèo bằng muối và chanh cho hết nhớt, ướp gia vị 15 phút.", voiceText: "Bước 1. Sơ chế sạch và ướp cá kèo.", timerSeconds: 900 },
      { text: "Kho cá kèo lửa nhỏ 15 phút cho nước sánh sệt.", voiceText: "Bước 2. Kho cá lửa nhỏ 15 phút.", timerSeconds: 900 },
      { text: "Cho rau răm và ớt vào đảo nhẹ tay rồi tắt bếp.", voiceText: "Bước 3. Thêm rau răm và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Sườn xào chua ngọt Sài Gòn", category: "Xào", emoji: "🍖", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 120000, calories: 410, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non chặt miếng", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa, cà chua, hành tây, ớt chuông", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tương cà, giấm, đường, nước mắm", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ sườn rồi chiên vàng các mặt trong 10 phút.", voiceText: "Bước 1. Chiên vàng sườn non 10 phút.", timerSeconds: 600 },
      { text: "Xào rau củ trên lửa lớn 2 phút rồi pha sốt chua ngọt đun sôi.", voiceText: "Bước 2. Xào rau củ và đun sốt chua ngọt.", timerSeconds: 300 },
      { text: "Cho sườn vào đảo đều 5 phút cho sốt áo bóng đẹp.", voiceText: "Bước 3. Đảo sườn cùng sốt 5 phút.", timerSeconds: 300 }
    ]
  },
  {
    title: "Bột chiên trứng Sài Gòn", category: "Chiên/Nướng", emoji: "🍳", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 55000, calories: 390, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Bột chiên cắt miếng vuông", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà", amount: 4, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Hành lá, đu đủ bào, nước tương", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên miếng bột với chút dầu cho xém giòn hai mặt trong 8 phút.", voiceText: "Bước 1. Chiên giòn hai mặt bột 8 phút.", timerSeconds: 480 },
      { text: "Đập trứng phủ đều quanh bột, rắc hành lá đợi trứng chín vàng.", voiceText: "Bước 2. Đập trứng và rắc hành lá.", timerSeconds: 240 },
      { text: "Ăn nóng với đu đủ bào sợi và nước tương chua ngọt.", voiceText: "Bước 3. Dọn kèm đu đủ bào và nước tương.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh khổ qua chay", category: "Chay", emoji: "🥒", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 48000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khổ qua (mướp đắng)", amount: 3, unit: "trái", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ trắng bóp nhuyễn", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm mèo & miến cắt nhỏ", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn đậu hũ nhuyễn với nấm mèo, miến, tiêu và chút hạt nêm chay.", voiceText: "Bước 1. Trộn nhân đậu hũ nấm mèo.", timerSeconds: 300 },
      { text: "Nhồi nhân vào khổ qua đã bỏ ruột, nấu với 1 lít nước lửa nhỏ 20 phút cho mềm.", voiceText: "Bước 2. Hầm canh khổ qua chay 20 phút.", timerSeconds: 1200 },
      { text: "Nêm vừa miệng, rắc hành ngò và tiêu rồi tắt bếp.", voiceText: "Bước 3. Nêm lại và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà hấp hành gừng Sài Gòn", category: "Gia đình", emoji: "🍗", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 330, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá & gừng tươi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu mè, nước mắm, tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với gừng đập dập, hạt nêm, tiêu và chút dầu mè 15 phút.", voiceText: "Bước 1. Ướp gà với gừng và dầu mè.", timerSeconds: 900 },
      { text: "Lót hành lá dưới đáy xửng, hấp gà 20 phút đến khi chín mọng.", voiceText: "Bước 2. Hấp gà với hành lá 20 phút.", timerSeconds: 1200 },
      { text: "Dọn nóng chấm muối tiêu chanh ớt.", voiceText: "Bước 3. Chấm muối tiêu chanh và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lẩu thái hải sản", category: "Canh", emoji: "🍲", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 185000, calories: 320, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Tôm tươi, mực, nghêu", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả cây, lá chanh, riềng, ớt", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm kim châm & rau nhúng lẩu", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt me & bún tươi", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm sả, riềng, cà chua, thêm 1.5 lít nước và lá chanh đun sôi.", voiceText: "Bước 1. Nấu nước lẩu thái chua cay.", timerSeconds: 600 },
      { text: "Nêm nước cốt me, nước mắm, đường cho vị chua cay hài hòa.", voiceText: "Bước 2. Nêm nếm nước lẩu chua cay.", timerSeconds: 180 },
      { text: "Thả hải sản, nấm và rau nhúng vào ăn nóng cùng bún tươi.", voiceText: "Bước 3. Nhúng hải sản, rau và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè sâm bổ lượng", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 65000, calories: 180, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Hạt sen, táo đỏ, nhãn nhục, phổ tai", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường phèn", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm nở các nguyên liệu khô rồi rửa sạch để ráo.", voiceText: "Bước 1. Ngâm nở hạt sen, táo đỏ và nhãn nhục.", timerSeconds: 600 },
      { text: "Nấu mềm hạt sen và táo đỏ 20 phút, thêm nhãn nhục và đường phèn nấu 5 phút.", voiceText: "Bước 2. Nấu chè với đường phèn.", timerSeconds: 1500 },
      { text: "Thả phổ tai vào rồi tắt bếp, dùng mát với đá.", voiceText: "Bước 3. Thêm phổ tai và thưởng thức mát.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà nướng cơm lam", category: "Chiên/Nướng", emoji: "🍗", cookTime: 60, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 165000, calories: 470, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta nguyên con (hoặc đùi gà)", amount: 900, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo nếp nương (nấu ống tre/hấp)", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả, mật ong, lá chanh, ớt", amount: 4, unit: "muỗng canh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp gà với sả băm, lá chanh, mật ong, muối và ớt 25 phút.", voiceText: "Bước 1. Ướp gà với sả và mật ong.", timerSeconds: 1500 },
      { text: "Nướng gà 28 phút ở 180°C cho da vàng giòn thơm lừng.", voiceText: "Bước 2. Nướng gà vàng giòn 28 phút.", timerSeconds: 1680 },
      { text: "Dọn kèm cơm lam nếp dẻo và muối ớt lá é.", voiceText: "Bước 3. Dọn kèm cơm lam và muối ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún đỏ Buôn Ma Thuột", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 105000, calories: 400, spicy: 1, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Bún sợi to", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cua đồng & giò sống (riêu cua)", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng cút luộc & cải ngọt", amount: 12, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Dầu điều tạo màu đỏ", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu nước dùng cua đồng với dầu điều tạo màu đỏ cam đặc trưng.", voiceText: "Bước 1. Nấu nước dùng bún đỏ.", timerSeconds: 900 },
      { text: "Thả viên riêu cua, trứng cút luộc và cải ngọt vào nấu chín.", voiceText: "Bước 2. Nấu riêu cua, trứng cút và cải.", timerSeconds: 480 },
      { text: "Trụng bún sợi to trong nước dùng cho ngấm màu đỏ đẹp rồi múc ra tô nóng.", voiceText: "Bước 3. Múc bún đỏ ra tô dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Phở khô Gia Lai", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 145000, calories: 450, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bánh phở khô sợi tròn nhỏ", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt bò tái & thịt heo bằm", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tương đen Gia Lai, hành phi, giá đỗ", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh nước dùng xương bò/gà ngọt trong khoảng 30 phút.", voiceText: "Bước 1. Ninh nước dùng phở khô.", timerSeconds: 1800 },
      { text: "Trụng bánh phở khô, trộn với chút dầu hành phi và tương đen, phủ thịt bằm xào thơm.", voiceText: "Bước 2. Trộn tô phở khô với thịt bằm.", timerSeconds: 300 },
      { text: "Phục vụ 2 tô riêng: tô phở khô trộn tương và tô nước dùng thịt bò tái nóng.", voiceText: "Bước 3. Dọn kèm tô nước dùng bò tái riêng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi lá Kon Tum", category: "Gỏi/Cuốn", emoji: "🥬", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 115000, calories: 290, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ luộc thái mỏng", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tôm đất rang chín", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau rừng, lá mơ, lá cải, đinh lăng", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch các loại lá ăn kèm, để thật ráo nước.", voiceText: "Bước 1. Rửa sạch và để ráo các loại lá.", timerSeconds: 360 },
      { text: "Luộc thịt ba chỉ thái mỏng, rang tôm đất săn thơm.", voiceText: "Bước 2. Luộc thịt và rang tôm đất.", timerSeconds: 900 },
      { text: "Cuốn lá thành phễu, kẹp thịt, tôm, chấm nước sốt hèm rượu nếp đặc sệt.", voiceText: "Bước 3. Cuốn gỏi lá và chấm nước sốt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lăng nấu măng chua", category: "Canh", emoji: "🍲", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 145000, calories: 240, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lăng cắt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng chua rừng", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, ngò gai, ớt hiểm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ măng chua và cà chua với hành tím cho dậy mùi thơm.", voiceText: "Bước 1. Xào sơ măng chua và cà chua.", timerSeconds: 300 },
      { text: "Đổ 1.2 lít nước sôi, thả cá lăng vào nấu chín 15 phút.", voiceText: "Bước 2. Nấu cá lăng với măng chua 15 phút.", timerSeconds: 900 },
      { text: "Nêm nước mắm, thả ngò gai và ớt hiểm rồi tắt bếp.", voiceText: "Bước 3. Nêm lại và thêm ngò gai.", timerSeconds: 0 }
    ]
  },
  {
    title: "Heo rẫy nướng ống tre", category: "Chiên/Nướng", emoji: "🥩", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 150000, calories: 410, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo rẫy (hoặc heo bản)", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, lá lốt, ớt xanh, mật ong", amount: 4, unit: "muỗng canh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Cắt thịt miếng vừa, ướp sả, lá lốt băm, ớt xanh và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt heo với gia vị núi rừng.", timerSeconds: 1200 },
      { text: "Nướng thịt vàng thơm cạnh trong 20 phút (hoặc áp chảo bọc giấy bạc).", voiceText: "Bước 2. Nướng thịt vàng thơm 20 phút.", timerSeconds: 1200 },
      { text: "Dọn nóng ăn kèm muối ớt xanh và rau rừng.", voiceText: "Bước 3. Dọn kèm muối ớt xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh cà đắng nấu cá khô", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 65000, calories: 165, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cà đắng (cà rừng)", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cá cơm khô / cá khô xé nhỏ", amount: 120, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả đập dập & ớt hiểm", amount: 2, unit: "cây", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đập dập hoặc cắt đôi cà đắng, rửa sạch với nước muối.", voiceText: "Bước 1. Sơ chế cà đắng.", timerSeconds: 240 },
      { text: "Nấu sôi nước với cá khô, sả và ớt hiểm rồi cho cà đắng vào nấu 12 phút.", voiceText: "Bước 2. Nấu cà đắng với cá khô 12 phút.", timerSeconds: 720 },
      { text: "Nêm muối, nước mắm vừa ăn, rắc rau thơm rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò một nắng muối kiến vàng", category: "Chiên/Nướng", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 180000, calories: 350, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Thịt bò một nắng (hoặc bò thăn ướp khô)", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối ớt chanh / muối kiến vàng", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nướng bò một nắng trên bếp than hoặc nồi chiên không dầu 10 phút đến khi xém thơm.", voiceText: "Bước 1. Nướng bò một nắng 10 phút.", timerSeconds: 600 },
      { text: "Xé sợi nhỏ theo thớ thịt.", voiceText: "Bước 2. Xé sợi thịt bò.", timerSeconds: 180 },
      { text: "Chấm cùng muối kiến vàng chua cay hoặc muối ớt chanh.", voiceText: "Bước 3. Dọn kèm muối chấm chua cay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lá mì xào tỏi Tây Nguyên", category: "Chay", emoji: "🥬", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 32000, calories: 130, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lá mì (lá sắn non)", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & cà đắng nhỏ (tùy chọn)", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương & dầu ăn", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Vò nát lá mì non rồi luộc kỹ qua nước sôi 8 phút, vắt ráo để loại nhựa.", voiceText: "Bước 1. Luộc kỹ lá mì non 8 phút rồi vắt ráo.", timerSeconds: 480 },
      { text: "Phi thơm tỏi, cho lá mì vào xào lửa vừa 4 phút.", voiceText: "Bước 2. Xào lá mì với tỏi 4 phút.", timerSeconds: 240 },
      { text: "Nêm nước tương vừa ăn rồi tắt bếp.", voiceText: "Bước 3. Nêm lại và dọn nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lẩu lá rừng Tây Nguyên", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 120000, calories: 250, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Thịt heo / gà chặt miếng", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau rừng, cải mèo, mướp hương", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm rơm & sả gừng", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh thịt với sả gừng trong 20 phút lấy nước ngọt tự nhiên.", voiceText: "Bước 1. Ninh nước dùng lẩu với sả gừng.", timerSeconds: 1200 },
      { text: "Thả nấm rơm và nêm vừa ăn.", voiceText: "Bước 2. Thả nấm rơm và nêm nếm.", timerSeconds: 240 },
      { text: "Nhúng rau rừng tươi ăn nóng cùng bún.", voiceText: "Bước 3. Nhúng rau rừng và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm cháy măng rừng", category: "Chay", emoji: "🍚", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 52000, calories: 340, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cơm nguội ép dẹt chiên giòn", amount: 4, unit: "chén", aisle: "Gia vị & Đồ khô" },
      { name: "Măng rừng tươi xé sợi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô, ớt & nước tương", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áp chảo cơm nguội ép mỏng đến khi giòn vàng hai mặt.", voiceText: "Bước 1. Áp chảo giòn cơm cháy.", timerSeconds: 600 },
      { text: "Xào măng rừng với boa-rô, nước tương và ớt cay.", voiceText: "Bước 2. Xào thơm măng rừng.", timerSeconds: 360 },
      { text: "Bẻ miếng cơm cháy chấm hoặc ăn kèm măng xào nóng.", voiceText: "Bước 3. Dọn cơm cháy cùng măng xào.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo gà bản nướng", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 50, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 120000, calories: 320, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Gạo tẻ pha chút nếp", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt gà ta nướng xé phay", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, gừng sợi, tiêu rừng", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rang sơ gạo rồi ninh với 1.6 lít nước trong 30 phút cho cháo sánh nhừ.", voiceText: "Bước 1. Ninh cháo gạo rang 30 phút.", timerSeconds: 1800 },
      { text: "Cho xương gà nướng vào ninh ngọt, vớt thịt nạc xé nhỏ.", voiceText: "Bước 2. Xé thịt gà nướng.", timerSeconds: 300 },
      { text: "Múc cháo nóng, xếp thịt gà, gừng sợi, hành lá và rắc tiêu.", voiceText: "Bước 3. Trình bày tô cháo nóng.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Bún mắm Sóc Trăng", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 50, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 165000, calories: 450, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Mắm cá linh & cá sặc", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi, mực, cá lóc, heo quay", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà tím, sả cây, rau đắng, bông súng", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu rã mắm cá linh và cá sặc với 1.5 lít nước rồi rây bỏ xương.", voiceText: "Bước 1. Nấu và lọc nước mắm cá.", timerSeconds: 900 },
      { text: "Cho sả đập dập, cà tím, cá lóc và tôm mực vào nấu chín.", voiceText: "Bước 2. Nấu nước lèo bún mắm với hải sản và cà tím.", timerSeconds: 720 },
      { text: "Trụng bún, xếp heo quay, rau đắng, bông súng rồi chan nước mắm nóng.", voiceText: "Bước 3. Chan nước dùng nóng vào tô bún mắm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu Mỹ Tho", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 55, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 140000, calories: 420, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Hủ tiếu Mỹ Tho sợi dai", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Xương ống heo, tôm, thịt bằm", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giá đỗ, hẹ, tỏi phi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hầm xương heo với củ cải trắng 40 phút lấy nước dùng trong ngọt.", voiceText: "Bước 1. Hầm nước dùng xương heo 40 phút.", timerSeconds: 2400 },
      { text: "Trụng hủ tiếu Mỹ Tho, giá hẹ và xếp tôm, thịt bằm.", voiceText: "Bước 2. Trụng hủ tiếu và xếp nhân.", timerSeconds: 180 },
      { text: "Chan nước dùng nóng, rắc tỏi phi thơm lừng.", voiceText: "Bước 3. Chan nước nóng và rắc tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lẩu mắm miền Tây", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 190000, calories: 390, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Mắm cá linh, cá sặc", amount: 220, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cá ba sa, tôm, mực, thịt ba chỉ", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông súng, điên điển, kèo nèo, cà tím", amount: 500, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Lọc lấy nước mắm trong, nấu sôi với sả đập dập và nước dừa tươi.", voiceText: "Bước 1. Nấu nước lẩu mắm với sả và nước dừa.", timerSeconds: 900 },
      { text: "Thả cà tím, thịt ba chỉ, cá và hải sản vào nấu chín.", voiceText: "Bước 2. Nấu cá và hải sản trong lẩu.", timerSeconds: 600 },
      { text: "Nhúng rau đồng miền Tây và ăn kèm bún tươi.", voiceText: "Bước 3. Nhúng rau và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá linh kho mía", category: "Kho", emoji: "🐟", cookTime: 45, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 98000, calories: 310, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá linh tươi (mùa nước nổi)", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mía lau chẻ thanh lót đáy nồi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước dừa tươi, nước mắm, tiêu", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lót thanh mía dưới đáy nồi, xếp cá linh lên trên.", voiceText: "Bước 1. Lót mía và xếp cá linh.", timerSeconds: 240 },
      { text: "Đổ nước dừa, nước mắm, đường và ớt hiểm, kho lửa nhỏ 35 phút cho mềm xương.", voiceText: "Bước 2. Kho cá linh lửa nhỏ 35 phút.", timerSeconds: 2100 },
      { text: "Rắc tiêu xay và hành lá rồi dùng nóng với cơm.", voiceText: "Bước 3. Rắc tiêu, hành lá và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá rô đồng kho tộ", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 92000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá rô đồng làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ cắt nhỏ", amount: 120, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước mắm, nước màu, tiêu, ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá rô với nước mắm, đường, nước màu, hành tím và tiêu 15 phút.", voiceText: "Bước 1. Ướp cá rô đồng 15 phút.", timerSeconds: 900 },
      { text: "Kho cá cùng thịt ba chỉ trong tộ đất lửa nhỏ 20 phút cho cạn sánh.", voiceText: "Bước 2. Kho cá lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Thêm ớt và hành lá rồi tắt bếp.", voiceText: "Bước 3. Thêm ớt, hành lá và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt nấu chao Cần Thơ", category: "Canh", emoji: "🍲", cookTime: 55, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 155000, calories: 440, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chao đỏ & chao trắng", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Khoai môn cao cắt khối", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước dừa tươi & rau muống", amount: 500, unit: "ml", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp vịt với chao tán nhuyễn, tỏi, hành tím và đường 20 phút.", voiceText: "Bước 1. Ướp thịt vịt với chao 20 phút.", timerSeconds: 1200 },
      { text: "Xào săn vịt, đổ nước dừa tươi ninh mềm 25 phút rồi thả khoai môn nấu thêm 10 phút.", voiceText: "Bước 2. Ninh vịt với nước dừa và khoai môn.", timerSeconds: 2100 },
      { text: "Dọn nóng nhúng rau muống và ăn kèm bún tươi.", voiceText: "Bước 3. Dọn kèm rau muống và bún.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bông điên điển xào tép", category: "Xào", emoji: "🍤", cookTime: 15, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 75000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông điên điển tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tép rong tươi", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm & nước mắm", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi, xào săn tép rong với chút nước mắm và đường 3 phút.", voiceText: "Bước 1. Xào săn tép rong.", timerSeconds: 180 },
      { text: "Cho bông điên điển vào đảo nhanh lửa lớn 1–2 phút cho giòn giữ màu vàng.", voiceText: "Bước 2. Đảo nhanh bông điên điển 2 phút.", timerSeconds: 120 },
      { text: "Rắc tiêu và tắt bếp ngay.", voiceText: "Bước 3. Rắc tiêu và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi củ hủ dừa tôm thịt", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 250, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Củ hủ dừa tươi thái sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm luộc & thịt ba chỉ luộc", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt, rau răm, đậu phộng rang", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm củ hủ dừa trong nước chanh đá 10 phút cho trắng giòn.", voiceText: "Bước 1. Ngâm giòn củ hủ dừa.", timerSeconds: 600 },
      { text: "Pha nước mắm trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 180 },
      { text: "Trộn đều củ hủ dừa, tôm thịt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún nước lèo Sóc Trăng", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 410, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Mắm bò hóc (hoặc mắm cá linh)", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cá lóc, tôm tươi, heo quay", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả cây & ngải bún", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & bắp chuối bào", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu rã mắm rồi lọc trong, thêm sả và ngải bún đun thơm 20 phút.", voiceText: "Bước 1. Nấu nước lèo với ngải bún và sả.", timerSeconds: 1200 },
      { text: "Luộc chín cá lóc gỡ thịt, luộc tôm bóc vỏ.", voiceText: "Bước 2. Sơ chế cá lóc và tôm.", timerSeconds: 480 },
      { text: "Trụng bún, xếp cá, tôm, heo quay, bắp chuối và chan nước lèo nóng.", voiceText: "Bước 3. Chan nước lèo nóng vào tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua bông so đũa cá lóc", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 98000, calories: 205, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc cắt khoanh", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông so đũa tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me, thả cá lóc vào nấu chín 10 phút và vớt bọt.", voiceText: "Bước 1. Nấu nước me với cá lóc.", timerSeconds: 600 },
      { text: "Cho cà chua và bông so đũa vào nấu thêm 3 phút cho vừa chín.", voiceText: "Bước 2. Thả bông so đũa nấu 3 phút.", timerSeconds: 180 },
      { text: "Nêm chua ngọt, thêm ngò om và ớt rồi tắt bếp.", voiceText: "Bước 3. Thêm ngò om và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ba khía trộn tỏi ớt", category: "Gỏi/Cuốn", emoji: "🦀", cookTime: 15, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 85000, calories: 160, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Ba khía muối (đã sơ chế)", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm, ớt hiểm, chanh, đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa nhẹ ba khía với nước ấm rồi tách bỏ phần mai và yếm, chặt đôi.", voiceText: "Bước 1. Sơ chế sạch ba khía muối.", timerSeconds: 300 },
      { text: "Trộn đều ba khía với đường, tỏi băm, ớt hiểm và nước cốt chanh.", voiceText: "Bước 2. Trộn đều với tỏi ớt chanh đường.", timerSeconds: 180 },
      { text: "Để thấm 10 phút rồi ăn kèm cơm nóng.", voiceText: "Bước 3. Để thấm gia vị và dùng với cơm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè bà ba miền Tây", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 62000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khoai lang, khoai môn, đậu xanh", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bột báng & nấm tuyết", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa & đường", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc riêng bột báng trong suốt rồi vớt ngâm nước lạnh.", voiceText: "Bước 1. Luộc bột báng trong suốt.", timerSeconds: 600 },
      { text: "Hầm đậu xanh, khoai lang và khoai môn mềm bở 20 phút.", voiceText: "Bước 2. Hầm khoai và đậu xanh 20 phút.", timerSeconds: 1200 },
      { text: "Đổ nước cốt dừa, đường, bột báng và chút muối, đun sôi nhẹ rồi tắt bếp.", voiceText: "Bước 3. Thêm nước cốt dừa và bột báng.", timerSeconds: 0 }
    ]
  }
]);
