// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 9/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Bún chả cá lăng Hà Nội", category: "Bún/Phở/Mì", emoji: "🐟", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 165000, calories: 390, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Phi lê cá lăng tươi", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nghệ tươi, riềng xay & mẻ lọc", amount: 70, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi, thì là, hành lá & đậu phộng rang", amount: 650, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá lăng với nghệ, riềng, mẻ lọc và chút nước mắm 20 phút.", voiceText: "Bước 1. Ướp cá lăng với nghệ riềng mẻ.", timerSeconds: 1200 },
      { text: "Áp chảo cá lăng vàng hai mặt rồi cho hành lá và thì là vào đảo thơm.", voiceText: "Bước 2. Áp chảo cá lăng với thì là.", timerSeconds: 600 },
      { text: "Bày cá ra bát bún tươi, rắc đậu phộng rang và chan nước mắm chua ngọt.", voiceText: "Bước 3. Dọn bún chả cá lăng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà hấp lá sen Hà Nội", category: "Gia đình", emoji: "🍗", cookTime: 50, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 155000, calories: 350, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta nguyên con hoặc chặt đôi", amount: 1, unit: "kg", aisle: "Thịt & Cá" },
      { name: "Lá sen tươi bản to", amount: 2, unit: "lá", aisle: "Rau củ & Nấm" },
      { name: "Hạt sen tươi, nấm hương & gừng", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xát muối tiêu, gừng băm lên gà rồi nhét hạt sen và nấm hương vào bụng gà.", voiceText: "Bước 1. Ướp gà với hạt sen nấm hương.", timerSeconds: 480 },
      { text: "Gói kín gà trong lá sen tươi đã lau sạch.", voiceText: "Bước 2. Gói kín gà bằng lá sen.", timerSeconds: 240 },
      { text: "Hấp cách thủy 35 phút cho thịt gà chín mềm dậy mùi hương sen dịu nhẹ.", voiceText: "Bước 3. Hấp gà lá sen trong 35 phút.", timerSeconds: 2100 }
    ]
  },
  {
    title: "Cá diếc rán giòn chấm mắm tỏi", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 82000, calories: 295, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá diếc tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng, tỏi, ớt băm & chanh", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm ngon & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thấm thật khô cá diếc rồi khứa nhẹ hai bên thân.", voiceText: "Bước 1. Thấm khô và khứa nhẹ cá diếc.", timerSeconds: 180 },
      { text: "Rán cá ngập dầu lửa vừa 12 phút đến khi vàng giòn rụm có thể ăn cả xương nhỏ.", voiceText: "Bước 2. Rán giòn cá diếc 12 phút.", timerSeconds: 720 },
      { text: "Pha chén nước mắm tỏi ớt gừng chanh để chấm ăn nóng.", voiceText: "Bước 3. Chấm cá rán với mắm tỏi ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt đông tai heo mộc nhĩ", category: "Kho", emoji: "🥩", cookTime: 65, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 118000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tai heo & thịt chân giò làm sạch", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mộc nhĩ & nấm hương khô ngâm nở", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tiêu đen hạt, hành tím & nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sạch tai heo và chân giò với gừng rồi thái miếng vừa ăn.", voiceText: "Bước 1. Chần sạch và thái thịt.", timerSeconds: 360 },
      { text: "Xào săn thịt với mộc nhĩ, nấm hương, nước mắm rồi ninh nhỏ lửa 45 phút cho nhừ.", voiceText: "Bước 2. Ninh thịt lửa nhỏ 45 phút.", timerSeconds: 2700 },
      { text: "Để nguội rồi làm lạnh 4 giờ cho đông trong, ăn kèm dưa hành muối.", voiceText: "Bước 3. Làm lạnh cho thịt đông lại.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh sườn nấu dọc mùng", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 105000, calories: 255, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dọc mùng tước vỏ cắt vát", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, sấu/me & hành lá mùi tàu", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Bóp muối dọc mùng rồi xả sạch vắt ráo để hết ngứa.", voiceText: "Bước 1. Sơ chế sạch dọc mùng.", timerSeconds: 360 },
      { text: "Ninh mềm sườn non 25 phút với cà chua và sấu/me chua thanh.", voiceText: "Bước 2. Ninh mềm sườn non với cà chua.", timerSeconds: 1500 },
      { text: "Thả dọc mùng vào nấu sôi thêm 3 phút, thêm hành mùi rồi tắt bếp.", voiceText: "Bước 3. Thả dọc mùng và hoàn thành.", timerSeconds: 180 }
    ]
  },
  {
    title: "Bò xào hành răm Hà Nội", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 138000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tây, hành lá & rau răm", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, nước mắm & tiêu xay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, nước mắm và tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào tái thịt bò lửa lớn rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào hành tây chín tới rồi trộn bò, hành lá và rau răm đảo đều 30 giây.", voiceText: "Bước 3. Trộn hành răm với thịt bò.", timerSeconds: 120 }
    ]
  },
  {
    title: "Miến lươn trộn Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 30, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 135000, calories: 380, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Lươn đồng chiên giòn", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Miến dong ngâm mềm", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Giá đỗ, dưa chuột, rau răm & lạc rang", amount: 180, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần nhanh miến dong và giá đỗ rồi để ráo.", voiceText: "Bước 1. Chần nhanh miến và giá đỗ.", timerSeconds: 180 },
      { text: "Pha xốt trộn chua ngọt mặn hài hòa từ xì dầu, giấm, đường và tỏi ớt.", voiceText: "Bước 2. Pha xốt trộn miến lươn.", timerSeconds: 120 },
      { text: "Trộn đều miến, dưa chuột, rau răm, xếp lươn giòn và rắc lạc rang hành phi.", voiceText: "Bước 3. Trình bày tô miến lươn trộn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả trứng thịt bằm rán vàng", category: "Chiên/Nướng", emoji: "🍳", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 68000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai bằm", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà tươi", amount: 3, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Hành lá, mộc nhĩ băm & tiêu", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đánh tan trứng gà rồi trộn đều cùng thịt bằm, mộc nhĩ băm, hành lá, nước mắm và tiêu.", voiceText: "Bước 1. Trộn đều trứng với thịt bằm.", timerSeconds: 240 },
      { text: "Đổ hỗn hợp vào chảo dầu nóng vừa, đậy nắp rán lửa nhỏ 7 phút cho chín đều.", voiceText: "Bước 2. Rán chín vàng một mặt.", timerSeconds: 420 },
      { text: "Lật mặt rán thêm 4 phút cho vàng thơm rồi cắt miếng vừa ăn.", voiceText: "Bước 3. Lật mặt rán vàng đều.", timerSeconds: 240 }
    ]
  },
  {
    title: "Cháo trai Hải Phòng", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 75000, calories: 310, spicy: 1, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Thịt trai tươi làm sạch", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tẻ xay vỡ (hoặc gạo thường)", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau răm, hành lá, hành phi & quẩy giòn", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc trai lấy nước ngọt trong, gỡ ruột làm sạch thái nhỏ.", voiceText: "Bước 1. Luộc trai và lọc lấy nước trong.", timerSeconds: 480 },
      { text: "Ninh gạo trong nước luộc trai 30 phút cho cháo nhừ sánh.", voiceText: "Bước 2. Ninh cháo trong nước luộc trai.", timerSeconds: 1800 },
      { text: "Xào thơm thịt trai với hành tím, múc lên tô cháo nóng kèm rau răm hành phi và quẩy.", voiceText: "Bước 3. Trình bày tô cháo trai nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh cải xanh nấu gừng thịt bằm", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 58000, calories: 135, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải xanh tươi cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi & hành tím", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn thịt bằm với chút nước mắm rồi đổ nước đun sôi.", voiceText: "Bước 1. Xào thịt bằm và đun sôi nước.", timerSeconds: 300 },
      { text: "Thả cải xanh và gừng sợi vào nấu thêm 3 phút cho chín xanh.", voiceText: "Bước 2. Nấu cải xanh với gừng sợi.", timerSeconds: 180 },
      { text: "Nêm vừa miệng rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành nồi canh ấm bụng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu phụ kho tương gừng chay", category: "Chay", emoji: "🥢", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 40000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ chiên cắt miếng", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Tương bần & gừng thái sợi", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành boa-rô & chút đường", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô và gừng sợi.", voiceText: "Bước 1. Phi thơm hành boa-rô và gừng.", timerSeconds: 180 },
      { text: "Cho đậu phụ, tương bần, chút đường và nước ấm vào kho nhỏ lửa 12 phút.", voiceText: "Bước 2. Kho đậu phụ với tương bần.", timerSeconds: 720 },
      { text: "Nước kho sệt bóng thì tắt bếp dùng với cơm nóng.", voiceText: "Bước 3. Hoàn thành đậu phụ kho tương.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè trôi tàu Hà Nội", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Trung bình", region: "Miền Bắc", isVeg: true,
    costVnd: 58000, calories: 295, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Bột nếp dẻo", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh hấp & mè đen rang giã nhỏ", amount: 160, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường đỏ, gừng tươi & dừa nạo sợi", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm 2 loại nhân tròn: nhân đậu xanh ngọt và nhân mè đen béo thơm.", voiceText: "Bước 1. Vo viên 2 loại nhân.", timerSeconds: 480 },
      { text: "Bọc kín nhân bằng bột nếp dẻo rồi luộc chín nổi lên.", voiceText: "Bước 2. Bọc và luộc chín viên bánh.", timerSeconds: 720 },
      { text: "Nấu nước đường đỏ với gừng tươi đập dập, thả bánh đun ấm rồi rắc dừa nạo.", voiceText: "Bước 3. Chan nước đường gừng nóng.", timerSeconds: 300 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bánh căn Phan Rang", category: "Chiên/Nướng", emoji: "🥞", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 110000, calories: 360, spicy: 1, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Bột gạo tẻ pha chút cơm nguội xay", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi, mực cắt nhỏ & trứng cút", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ hành, xoài xanh bào & mắm nêm", amount: 180, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Làm nóng khuôn bánh căn, đổ bột rồi thêm tôm mực hoặc trứng cút lên mặt.", voiceText: "Bước 1. Đổ bột bánh căn vào khuôn nóng.", timerSeconds: 600 },
      { text: "Đậy nắp 3 phút đến khi bánh chín phồng giòn đáy rồi lấy ra.", voiceText: "Bước 2. Đậy nắp nướng chín bánh căn.", timerSeconds: 360 },
      { text: "Phết mỡ hành, ăn nóng kèm xoài bào và mắm nêm pha hoặc nước mắm chua ngọt.", voiceText: "Bước 3. Phết mỡ hành và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún cá sứa Nha Trang", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 345, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Sứa biển giòn & chả cá thu", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cá cờ hoặc cá thu nấu nước dùng", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, dứa, cà chua & rau sống", amount: 650, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh cá biển với dứa và cà chua 25 phút lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Ninh nước dùng cá ngọt thanh.", timerSeconds: 1500 },
      { text: "Thả chả cá thái lát vào nấu nóng 5 phút.", voiceText: "Bước 2. Nấu nóng chả cá.", timerSeconds: 300 },
      { text: "Trụng bún, xếp sứa giòn chả cá rồi chan nước dùng nóng ăn kèm rau sống.", voiceText: "Bước 3. Trình bày tô bún cá sứa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá nục hấp hành gừng cuốn bánh tráng", category: "Gỏi/Cuốn", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 92000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá nục tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, gừng sợi & hành tím", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng, rau sống & mắm nêm", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp cá nục với chút muối tiêu, gừng sợi và hành tím 10 phút.", voiceText: "Bước 1. Ướp cá nục với gừng tiêu.", timerSeconds: 600 },
      { text: "Hấp cách thủy 12 phút cho cá chín ngọt rồi thêm hành lá cắt khúc.", voiceText: "Bước 2. Hấp chín cá nục trong 12 phút.", timerSeconds: 720 },
      { text: "Cuốn cá hấp cùng bánh tráng rau sống chấm mắm nêm cay thơm.", voiceText: "Bước 3. Cuốn bánh tráng chấm mắm nêm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm gà nướng sả Hội An", category: "Chiên/Nướng", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 490, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi gà góc tư", amount: 3, unit: "cái", aisle: "Thịt & Cá" },
      { name: "Sả băm, nghệ tươi & mật ong", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cơm dẻo nóng & đồ chua rau răm", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp đùi gà với sả băm, nghệ, mật ong và nước mắm 25 phút.", voiceText: "Bước 1. Ướp đùi gà sả nghệ mật ong.", timerSeconds: 1500 },
      { text: "Nướng gà ở 190°C khoảng 20 phút cho da vàng giòn bóng đẹp.", voiceText: "Bước 2. Nướng đùi gà vàng giòn.", timerSeconds: 1200 },
      { text: "Dọn gà cùng cơm nóng, đồ chua và nước mắm tỏi ớt.", voiceText: "Bước 3. Trình bày đĩa cơm gà nướng sả.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả ram bắp Bình Định", category: "Chiên/Nướng", emoji: "🥢", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 52000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp nếp non bào mỏng", amount: 3, unit: "bắp", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, hành lá & tiêu xay", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng gạo mỏng Bình Định", amount: 1, unit: "xấp", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn bắp bào với hành tím, hành lá băm, hạt nêm chay và tiêu xay.", voiceText: "Bước 1. Trộn nhân bắp nếp non.", timerSeconds: 240 },
      { text: "Cuốn chặt từng cuốn nhỏ gọn bằng bánh tráng mỏng.", voiceText: "Bước 2. Cuốn chả ram bắp.", timerSeconds: 480 },
      { text: "Chiên ngập dầu lửa vừa 10 phút cho vàng giòn rụm.", voiceText: "Bước 3. Chiên giòn chả ram bắp.", timerSeconds: 600 }
    ]
  },
  {
    title: "Gỏi sứa dưa leo miền Trung", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 95000, calories: 165, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sứa biển ăn liền rửa sạch", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa leo, xoài xanh & cà rốt bào sợi", amount: 280, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, đậu phộng rang & nước mắm ớt", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xả sạch sứa rồi vắt ráo để giữ độ giòn sần sật.", voiceText: "Bước 1. Xả sạch và vắt ráo sứa.", timerSeconds: 180 },
      { text: "Pha nước mắm trộn gỏi chua cay ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều sứa, dưa leo, xoài xanh, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi sứa dưa leo.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá hố miền Trung", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 88000, calories: 205, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá hố tươi cắt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa & me chín", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ngò gai, hành lá & ớt xanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào sơ cà chua và dứa với hành tím rồi đổ nước me đun sôi.", voiceText: "Bước 1. Nấu nước me cà chua dứa.", timerSeconds: 360 },
      { text: "Thả cá hố vào nấu chín 10 phút và vớt bọt.", voiceText: "Bước 2. Nấu chín cá hố.", timerSeconds: 600 },
      { text: "Nêm vừa miệng, thêm ngò gai hành lá và ớt xanh.", voiceText: "Bước 3. Hoàn thành canh chua cá hố.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt kho củ nén nghệ", category: "Kho", emoji: "🥩", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 95000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo cắt miếng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Củ nén (hành tăm) & nghệ tươi giã", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt với củ nén, nghệ tươi, nước mắm và đường 15 phút.", voiceText: "Bước 1. Ướp thịt với củ nén và nghệ.", timerSeconds: 900 },
      { text: "Xào săn thịt rồi kho lửa nhỏ 20 phút cho cạn sệt vàng ươm.", voiceText: "Bước 2. Kho thịt lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Rắc tiêu xay rồi dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành thịt kho củ nén.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò nhúng ớt hiểm miền Trung", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 175000, calories: 330, spicy: 3, meals: ["Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ớt hiểm xanh đập dập & sả cây", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm bào ngư, cải xanh & bún tươi", amount: 500, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng từ xương hoặc nước dừa với sả đập dập và ớt hiểm xanh.", voiceText: "Bước 1. Nấu nước lẩu ớt hiểm cay thơm.", timerSeconds: 600 },
      { text: "Bày thịt bò, nấm bào ngư, cải xanh và bún tươi.", voiceText: "Bước 2. Bày thịt bò và rau nhúng.", timerSeconds: 180 },
      { text: "Nhúng bò tái ăn nóng kèm bún tươi và muối ớt xanh.", voiceText: "Bước 3. Nhúng bò và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mực xào hành tây dứa", category: "Xào", emoji: "🦑", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 138000, calories: 225, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực ống tươi cắt khoanh", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa (thơm), hành tây & cà chua", amount: 280, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, cần tây & nước mắm", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần nhanh mực ống 30 giây cho giòn và ráo nước.", voiceText: "Bước 1. Chần nhanh mực ống.", timerSeconds: 30 },
      { text: "Phi thơm tỏi, xào dứa, hành tây và cà chua 3 phút.", voiceText: "Bước 2. Xào thơm dứa và hành tây.", timerSeconds: 180 },
      { text: "Trút mực và cần tây vào đảo nhanh lửa lớn 1 phút rồi tắt bếp.", voiceText: "Bước 3. Đảo đều mực và hoàn thành.", timerSeconds: 60 }
    ]
  },
  {
    title: "Đậu hũ sốt me chay", category: "Chay", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 42000, calories: 215, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ trắng cắt khối", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt me chín, đường & nước tương", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành boa-rô & ớt băm", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên đậu hũ vàng giòn các mặt rồi vớt ra đĩa.", voiceText: "Bước 1. Chiên vàng giòn đậu hũ.", timerSeconds: 480 },
      { text: "Nấu xốt me chua ngọt với đường, nước tương và hành boa-rô.", voiceText: "Bước 2. Nấu xốt me chua ngọt.", timerSeconds: 240 },
      { text: "Đảo đều đậu hũ trong xốt me 3 phút cho thấm bóng rồi dùng nóng.", voiceText: "Bước 3. Áo đều đậu hũ trong xốt me.", timerSeconds: 180 }
    ]
  },
  {
    title: "Chè trôi nước gừng Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Trung bình", region: "Miền Trung", isVeg: true,
    costVnd: 52000, calories: 280, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Bột nếp dẻo", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh cà vỏ hấp chín", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường vàng, gừng tươi & mè trắng rang", amount: 160, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Sên đậu xanh tán nhuyễn với chút muối đường rồi vo viên nhân tròn.", voiceText: "Bước 1. Vo viên nhân đậu xanh.", timerSeconds: 420 },
      { text: "Bọc nhân bằng bột nếp dẻo rồi luộc chín nổi lên.", voiceText: "Bước 2. Luộc chín viên chè trôi nước.", timerSeconds: 720 },
      { text: "Nấu nước đường vàng với gừng sợi, thả viên chè đun ấm rồi rắc mè rang.", voiceText: "Bước 3. Nấu nước đường gừng ấm.", timerSeconds: 300 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Bún bò xào Nam Bộ", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 130000, calories: 460, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, giá đỗ & xà lách rau thơm", amount: 600, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả băm, đậu phộng rang & đồ chua", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với sả tỏi băm, nước mắm, đường và chút dầu hào 15 phút.", voiceText: "Bước 1. Ướp thịt bò sả tỏi.", timerSeconds: 900 },
      { text: "Xào nhanh thịt bò lửa lớn 2–3 phút cho chín mềm thơm lừng.", voiceText: "Bước 2. Xào nhanh thịt bò lửa lớn.", timerSeconds: 180 },
      { text: "Xếp rau sống, bún tươi, bò xào, đồ chua, đậu phộng rang và chan nước mắm chua ngọt.", voiceText: "Bước 3. Trình bày tô bún bò xào.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh hỏi heo quay Sài Gòn", category: "Gỏi/Cuốn", emoji: "🍖", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 480, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Thịt heo quay da giòn chặt miếng", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh hỏi tươi & mỡ hành lá", amount: 450, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau sống, đồ chua & nước mắm ngọt", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Làm mỡ hành lá xanh bóng trên chảo ấm.", voiceText: "Bước 1. Làm mỡ hành xanh thơm.", timerSeconds: 120 },
      { text: "Phết mỡ hành lên từng vắt bánh hỏi rồi xếp ra đĩa.", voiceText: "Bước 2. Phết mỡ hành lên bánh hỏi.", timerSeconds: 180 },
      { text: "Xếp heo quay da giòn, rau sống và đồ chua ăn kèm nước mắm chua ngọt.", voiceText: "Bước 3. Dọn bánh hỏi heo quay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà rim mật ong gừng tỏi", category: "Kho", emoji: "🍗", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 120000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi gà hoặc cánh gà chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mật ong, gừng thái sợi & tỏi băm", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước tương & tiêu xay", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với gừng, tỏi, mật ong và nước tương 15 phút.", voiceText: "Bước 1. Ướp gà với mật ong gừng tỏi.", timerSeconds: 900 },
      { text: "Áp chảo sơ gà cho vàng cạnh rồi rim lửa nhỏ 18 phút cho nước sệt bóng.", voiceText: "Bước 2. Rim gà sệt bóng 18 phút.", timerSeconds: 1080 },
      { text: "Rắc mè rang và hành lá rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành gà rim mật ong.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lóc chiên sốt cà chua", category: "Chiên/Nướng", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 118000, calories: 330, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín băm nhỏ", amount: 4, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, thì là & nước mắm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên cá lóc vàng giòn đều hai mặt rồi vớt ra.", voiceText: "Bước 1. Chiên vàng giòn cá lóc.", timerSeconds: 600 },
      { text: "Xào nhừ cà chua với hành tím, nêm nước mắm đường tạo xốt đỏ sánh.", voiceText: "Bước 2. Nấu xốt cà chua đỏ sánh.", timerSeconds: 300 },
      { text: "Thả cá vào rim 6 phút cho thấm xốt, rắc hành thì là.", voiceText: "Bước 3. Rim cá thấm xốt cà.", timerSeconds: 360 }
    ]
  },
  {
    title: "Tôm nướng bơ tỏi phô mai", category: "Chiên/Nướng", emoji: "🦐", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 195000, calories: 310, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Tôm sú tươi size lớn chẻ đôi lưng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bơ lạt, tỏi băm & phô mai mozzarella", amount: 120, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Ngò rí thái nhỏ & tiêu xay", amount: 20, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun chảy bơ lạt trộn cùng tỏi băm và chút muối tiêu.", voiceText: "Bước 1. Pha bơ tỏi thơm.", timerSeconds: 180 },
      { text: "Phết bơ tỏi lên lưng tôm đã chẻ đôi rồi phủ phô mai mozzarella.", voiceText: "Bước 2. Phết bơ tỏi và phủ phô mai.", timerSeconds: 300 },
      { text: "Nướng ở 200°C khoảng 10 phút cho phô mai tan chảy vàng thơm.", voiceText: "Bước 3. Nướng tôm phô mai 10 phút.", timerSeconds: 600 }
    ]
  },
  {
    title: "Bò xào ớt chuông hành tây", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 140000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ớt chuông xanh đỏ vàng & hành tây", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào tái thịt bò lửa lớn rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào giòn ớt chuông hành tây rồi trộn bò vào đảo đều 30 giây.", voiceText: "Bước 3. Trộn bò với ớt chuông.", timerSeconds: 180 }
    ]
  },
  {
    title: "Sườn non rim nước dừa", category: "Kho", emoji: "🍖", cookTime: 40, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 130000, calories: 400, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc vừa", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi băm, nước mắm, đường & tiêu", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ sườn non rồi ướp nước mắm, đường và hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp sườn non 15 phút.", timerSeconds: 900 },
      { text: "Đảo săn sườn rồi đổ nước dừa tươi rim lửa nhỏ 25 phút cho cạn sánh.", voiceText: "Bước 2. Rim sườn với nước dừa.", timerSeconds: 1500 },
      { text: "Rắc tiêu và hành lá rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành sườn rim nước dừa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh nấm thập cẩm thịt bằm", category: "Canh", emoji: "🍄", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 75000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm rơm, nấm đông cô & nấm kim châm", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, ngò rí & tiêu", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn thịt bằm rồi đổ nước đun sôi.", voiceText: "Bước 1. Xào thịt bằm và đun nước.", timerSeconds: 240 },
      { text: "Thả các loại nấm vào nấu thêm 5 phút cho ngọt nước.", voiceText: "Bước 2. Nấu ngọt các loại nấm.", timerSeconds: 300 },
      { text: "Nêm vừa miệng, thêm hành ngò và tiêu rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh nấm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi bưởi tôm nướng Sài Gòn", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 145000, calories: 225, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tép bưởi da xanh tách múi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm tươi nướng chín bóc vỏ", amount: 280, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm, cà rốt & đậu phộng rang", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nướng tôm ở 190°C khoảng 8 phút rồi bóc vỏ.", voiceText: "Bước 1. Nướng chín tôm tươi.", timerSeconds: 480 },
      { text: "Pha nước mắm trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn nhẹ tép bưởi, tôm nướng, cà rốt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi bưởi tôm nướng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ xào giá hẹ chay", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 35000, calories: 165, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên cắt thanh", amount: 3, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Giá đỗ & hẹ lá cắt khúc", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô & nước tương", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, đảo nhẹ đậu hũ với chút nước tương.", voiceText: "Bước 1. Xào thơm đậu hũ.", timerSeconds: 180 },
      { text: "Cho giá đỗ và hẹ lá vào đảo nhanh lửa lớn 2 phút.", voiceText: "Bước 2. Đảo nhanh giá hẹ 2 phút.", timerSeconds: 120 },
      { text: "Rắc tiêu và tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành đậu hũ xào giá hẹ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Su su xào nấm đông cô chay", category: "Chay", emoji: "🍄", cookTime: 18, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 45000, calories: 115, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Quả su su thái sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô tươi thái lát", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào chay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi, xào nấm đông cô 3 phút cho thơm.", voiceText: "Bước 1. Xào thơm nấm đông cô.", timerSeconds: 180 },
      { text: "Cho su su vào đảo nhanh lửa lớn 3 phút cho vừa giòn.", voiceText: "Bước 2. Xào giòn su su.", timerSeconds: 180 },
      { text: "Nêm dầu hào chay rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành món xào chay.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè sương sa hạt lựu", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Trung bình", region: "Miền Nam", isVeg: true,
    costVnd: 58000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Củ năng cắt hạt lựu & bột năng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thạch sương sa lá dứa cắt sợi", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh hấp, nước cốt dừa & đường", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áo củ năng với bột năng rồi luộc trong suốt giòn sần sật làm hạt lựu.", voiceText: "Bước 1. Luộc trong suốt hạt lựu.", timerSeconds: 600 },
      { text: "Nấu nước cốt dừa với đường và chút muối cho béo thanh.", voiceText: "Bước 2. Nấu nước cốt dừa ngọt béo.", timerSeconds: 300 },
      { text: "Xếp hạt lựu, sương sa, đậu xanh vào ly, chan nước cốt dừa thêm đá mát lạnh.", voiceText: "Bước 3. Trình bày ly chè sương sa hạt lựu.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà kho tiêu xanh Tây Nguyên", category: "Kho", emoji: "🍗", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 350, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh nhánh & hành tím", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường & nước màu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với nước mắm, nước màu, hành tím và tiêu xanh đập dập 15 phút.", voiceText: "Bước 1. Ướp gà với tiêu xanh.", timerSeconds: 900 },
      { text: "Kho gà lửa vừa 20 phút cho nước sánh kẹo bám đều.", voiceText: "Bước 2. Kho gà tiêu xanh 20 phút.", timerSeconds: 1200 },
      { text: "Thêm hành lá rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành gà kho tiêu xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lăng hấp xì dầu gừng", category: "Gia đình", emoji: "🐟", cookTime: 28, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 175000, calories: 250, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lăng cắt khoanh dày", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi, hành lá & hành tây", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Xì dầu (nước tương), dầu hào & dầu mè", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá lăng với chút muối và gừng sợi 10 phút.", voiceText: "Bước 1. Ướp cá lăng với gừng.", timerSeconds: 600 },
      { text: "Hấp cách thủy 15 phút cho thịt cá chín ngọt mềm.", voiceText: "Bước 2. Hấp chín cá lăng 15 phút.", timerSeconds: 900 },
      { text: "Rưới xốt xì dầu nóng, xếp hành gừng thái chỉ lên rồi dọn nóng.", voiceText: "Bước 3. Rưới xốt xì dầu thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Heo bản nướng sả mật ong", category: "Chiên/Nướng", emoji: "🥩", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 140000, calories: 420, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo bản dày", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, tỏi băm & mật ong rừng", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm & tiêu xay", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt với sả tỏi, mật ong và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt với sả mật ong.", timerSeconds: 1200 },
      { text: "Nướng ở 190°C khoảng 20 phút, trở mặt đều cho vàng bóng.", voiceText: "Bước 2. Nướng thịt vàng bóng 20 phút.", timerSeconds: 1200 },
      { text: "Thái lát vừa ăn chấm muối ớt xanh.", voiceText: "Bước 3. Thái lát và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá suối măng rừng", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 95000, calories: 210, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá suối tươi làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng rừng chua & cà chua", amount: 280, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ngò gai, hành lá & ớt hiểm", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào thơm cà chua và măng rừng chua rồi đổ nước đun sôi.", voiceText: "Bước 1. Nấu nước măng chua.", timerSeconds: 360 },
      { text: "Thả cá suối vào nấu chín 10 phút, vớt bọt sạch.", voiceText: "Bước 2. Nấu chín cá suối.", timerSeconds: 600 },
      { text: "Nêm vừa miệng, thêm ngò gai hành lá và ớt.", voiceText: "Bước 3. Hoàn thành canh chua cá suối.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào ớt xiêm xanh", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 140000, calories: 265, spicy: 3, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ớt xiêm xanh đập dập & hành tây", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, nước mắm & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, nước mắm và tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Phi thơm ớt xiêm xanh đập dập và hành tây trên lửa lớn.", voiceText: "Bước 2. Phi thơm ớt xiêm và hành tây.", timerSeconds: 180 },
      { text: "Cho thịt bò vào đảo nhanh 1–2 phút lửa lớn rồi tắt bếp.", voiceText: "Bước 3. Xào nhanh thịt bò và tắt bếp.", timerSeconds: 120 }
    ]
  },
  {
    title: "Cơm cháy muối vừng Tây Nguyên", category: "Chay", emoji: "🍚", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 35000, calories: 330, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Cơm nguội ép mỏng", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mè trắng & đậu phộng rang giã muối", amount: 70, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Chút dầu ăn", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áp chảo cơm nguội ép mỏng trên lửa nhỏ 12 phút cho vàng giòn hai mặt.", voiceText: "Bước 1. Áp chảo cơm cháy vàng giòn.", timerSeconds: 720 },
      { text: "Trộn đều mè trắng, đậu phộng rang giã dập với chút muối.", voiceText: "Bước 2. Trộn muối vừng đậu phộng.", timerSeconds: 120 },
      { text: "Bẻ cơm cháy nóng chấm muối vừng thơm bùi.", voiceText: "Bước 3. Dùng nóng cơm cháy muối vừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Súp bí đỏ hạt điều Đà Lạt", category: "Chay", emoji: "🥣", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 75000, calories: 260, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Bí đỏ hồ lô cắt khối", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hạt điều tươi ngâm mềm", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tây & chút dầu ô liu", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu mềm bí đỏ, hành tây và hạt điều trong nước khoảng 18 phút.", voiceText: "Bước 1. Nấu mềm bí đỏ và hạt điều.", timerSeconds: 1080 },
      { text: "Xay nhuyễn hỗn hợp cho béo mịn tự nhiên.", voiceText: "Bước 2. Xay nhuyễn súp bí đỏ hạt điều.", timerSeconds: 180 },
      { text: "Nêm chút muối tiêu, đun ấm lại rồi múc ra tô.", voiceText: "Bước 3. Hoàn thành súp bí đỏ hạt điều.", timerSeconds: 120 }
    ]
  },
  {
    title: "Rau dớn luộc chấm kho quẹt chay", category: "Chay", emoji: "🥬", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 45000, calories: 145, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau dớn non nhặt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô băm & tiêu xanh", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, đường & ớt hiểm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc nhanh rau dớn qua nước sôi có chút muối 2 phút rồi vớt ráo.", voiceText: "Bước 1. Luộc chín xanh rau dớn.", timerSeconds: 120 },
      { text: "Kho nấm đông cô băm với nước tương, đường, tiêu xanh và ớt cho kẹo sánh.", voiceText: "Bước 2. Nấu kho quẹt chay.", timerSeconds: 420 },
      { text: "Chấm rau dớn luộc vào chén kho quẹt chay đậm vị.", voiceText: "Bước 3. Dọn rau luộc chấm kho quẹt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nấm hương kho tiêu xanh chay", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 65000, calories: 145, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm hương tươi cắt khứa", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tiêu xanh nhánh & hành boa-rô", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước tương, dầu hào chay & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, cho nấm hương và tiêu xanh vào đảo đều.", voiceText: "Bước 1. Phi thơm nấm hương và tiêu xanh.", timerSeconds: 240 },
      { text: "Nêm nước tương, dầu hào chay và đường kho lửa nhỏ 10 phút cho thấm bóng.", voiceText: "Bước 2. Kho nấm hương 10 phút.", timerSeconds: 600 },
      { text: "Tắt bếp dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành nấm kho tiêu xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi rau càng cua bò tái", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 130000, calories: 250, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau càng cua tươi nhặt sạch", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt thăn bò thái mỏng", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua bi, hành phi & dầu giấm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào nhanh thịt bò lửa lớn với tỏi và tiêu cho tái mềm.", voiceText: "Bước 1. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Pha dầu giấm chua ngọt với chút tiêu xay.", voiceText: "Bước 2. Pha xốt dầu giấm.", timerSeconds: 120 },
      { text: "Trộn rau càng cua, cà chua bi, dầu giấm rồi xếp bò tái và hành phi lên trên.", voiceText: "Bước 3. Trình bày gỏi rau càng cua.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo đậu xanh sườn non Đà Lạt", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 50, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 98000, calories: 345, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt nhỏ", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tẻ & đậu xanh cà vỏ", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, ngò rí & tiêu xay", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sườn non rồi hầm với gạo tẻ và đậu xanh 35 phút cho mềm nhừ.", voiceText: "Bước 1. Hầm sườn non với gạo đậu xanh.", timerSeconds: 2100 },
      { text: "Nêm vừa miệng với chút nước mắm ngon.", voiceText: "Bước 2. Nêm nếm vừa miệng.", timerSeconds: 120 },
      { text: "Múc nóng ra tô rắc hành ngò và tiêu xay.", voiceText: "Bước 3. Hoàn thành tô cháo nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Sữa chua phô mai Đà Lạt", category: "Tráng miệng", emoji: "🍨", cookTime: 30, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: true,
    costVnd: 65000, calories: 230, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Sữa tươi không đường & sữa đặc", amount: 600, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Phô mai con bò cười", amount: 4, unit: "miếng", aisle: "Trứng & Sữa" },
      { name: "Sữa chua cái không đường", amount: 1, unit: "hũ", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Đun ấm sữa tươi, hòa tan phô mai và sữa đặc rồi lọc mịn.", voiceText: "Bước 1. Nấu ấm hỗn hợp sữa và phô mai.", timerSeconds: 480 },
      { text: "Để hỗn hợp ấm tay (khoảng 40°C) rồi khuấy đều sữa chua cái.", voiceText: "Bước 2. Pha sữa chua cái.", timerSeconds: 240 },
      { text: "Rót ra hũ, ủ ấm 7–8 giờ rồi cất ngăn mát tủ lạnh.", voiceText: "Bước 3. Ủ sữa chua và làm mát.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Lẩu cá diêu hồng nấu ngót", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 115000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá diêu hồng làm sạch cắt khoanh", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa, cần tây & hành lá", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & nước mắm ớt", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào sơ cà chua và dứa rồi đổ nước sôi nấu 5 phút.", voiceText: "Bước 1. Nấu nước lẩu cà chua dứa.", timerSeconds: 300 },
      { text: "Thả cá diêu hồng vào nấu chín 10 phút, vớt bọt.", voiceText: "Bước 2. Nấu chín cá diêu hồng.", timerSeconds: 600 },
      { text: "Thêm cần tây, hành lá rồi nhúng ăn nóng kèm bún tươi.", voiceText: "Bước 3. Dùng nóng cùng bún tươi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá kèo kho tộ nước dừa", category: "Kho", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 105000, calories: 310, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá kèo tươi sạch nhớt", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi & thịt ba chỉ", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, nước màu, tiêu & ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá kèo với nước mắm, nước màu, đường và tiêu 15 phút.", voiceText: "Bước 1. Ướp cá kèo 15 phút.", timerSeconds: 900 },
      { text: "Kho cá với thịt ba chỉ và nước dừa tươi lửa nhỏ 18 phút cho cạn sánh.", voiceText: "Bước 2. Kho cá kèo với nước dừa.", timerSeconds: 1080 },
      { text: "Rắc hành lá và ớt hiểm rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành cá kèo kho tộ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ốc bươu hấp sả gừng", category: "Gia đình", emoji: "🐚", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 82000, calories: 165, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Ốc bươu tươi ngâm sạch", amount: 1, unit: "kg", aisle: "Thịt & Cá" },
      { name: "Sả cây đập dập, gừng & lá chanh", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm gừng ớt chấm kèm", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lót sả, gừng và lá chanh dưới đáy nồi, xếp ốc bươu lên trên.", voiceText: "Bước 1. Xếp sả gừng và ốc vào nồi.", timerSeconds: 180 },
      { text: "Đậy kín nắp hấp lửa lớn 10 phút đến khi ốc bung vảy thơm nồng.", voiceText: "Bước 2. Hấp chín ốc bươu 10 phút.", timerSeconds: 600 },
      { text: "Khều thịt chấm nước mắm gừng ớt chua cay.", voiceText: "Bước 3. Chấm ốc với nước mắm gừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm sú xào bông điên điển", category: "Xào", emoji: "🦐", cookTime: 18, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 215, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm sú tươi bóc vỏ", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông điên điển tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, nước mắm & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi, xào săn tôm sú đỏ hồng với chút nước mắm.", voiceText: "Bước 1. Xào săn tôm sú với tỏi.", timerSeconds: 180 },
      { text: "Cho bông điên điển vào đảo nhanh lửa lớn 1–2 phút cho giữ màu vàng giòn.", voiceText: "Bước 2. Đảo nhanh bông điên điển.", timerSeconds: 120 },
      { text: "Rắc tiêu và tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành món xào miền Tây.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá tra chiên sả ớt", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 92000, calories: 350, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá tra cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, ớt hiểm & bột nghệ", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Chút muối & dầu ăn", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá tra với sả băm, ớt, nghệ và muối 15 phút.", voiceText: "Bước 1. Ướp cá tra sả ớt.", timerSeconds: 900 },
      { text: "Chiên cá trên lửa vừa 10–12 phút cho vàng giòn hai mặt.", voiceText: "Bước 2. Chiên vàng giòn cá tra.", timerSeconds: 720 },
      { text: "Dọn nóng ăn kèm cơm trắng và canh chua.", voiceText: "Bước 3. Hoàn thành cá tra chiên sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún mắm cá linh Đồng Tháp", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 165000, calories: 440, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mắm cá linh nguyên chất", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi, cá lóc & cà tím", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, bông súng & rau đắng", amount: 650, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu rã mắm cá linh lọc trong, đun sôi với sả đập dập và nước dừa 15 phút.", voiceText: "Bước 1. Nấu nước lèo mắm cá linh.", timerSeconds: 900 },
      { text: "Thả cà tím, cá lóc và tôm vào nấu chín tới.", voiceText: "Bước 2. Nấu cà tím, cá và tôm.", timerSeconds: 480 },
      { text: "Trụng bún, chan nước mắm nóng ăn kèm bông súng và rau đắng.", voiceText: "Bước 3. Trình bày tô bún mắm cá linh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu sa tế bò viên", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 480, spicy: 2, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò & bò viên cắt đôi", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sốt sa tế đậu phộng & sả băm", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hủ tiếu dai, dưa leo & rau quế", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu nước dùng bò với sả cây, quế hồi và sốt sa tế đậu phộng cho sánh thơm.", voiceText: "Bước 1. Nấu nước dùng sa tế đậu phộng.", timerSeconds: 1500 },
      { text: "Thả bò viên vào nấu nóng rồi trụng chín thịt bò tái.", voiceText: "Bước 2. Nấu bò viên và thịt bò tái.", timerSeconds: 300 },
      { text: "Trụng hủ tiếu, chan nước dùng sa tế nóng ăn kèm dưa leo rau quế.", voiceText: "Bước 3. Chan nước sa tế nóng vào tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá trê bắp chuối", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 92000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá trê vàng cắt khúc sạch nhớt", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bắp chuối bào & giá đỗ", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, ngò om & tỏi phi", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me chua thanh, thả cá trê vào nấu 10 phút và vớt bọt.", voiceText: "Bước 1. Nấu cá trê trong nước me.", timerSeconds: 600 },
      { text: "Thả bắp chuối bào và giá đỗ vào nấu thêm 3 phút.", voiceText: "Bước 2. Thả bắp chuối và giá đỗ.", timerSeconds: 180 },
      { text: "Nêm chua ngọt, thêm ngò om và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Hoàn thành canh chua cá trê.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt nấu măng chua miền Tây", category: "Canh", emoji: "🍲", cookTime: 55, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 390, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng vừa", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng chua vắt ráo", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi, gừng & nước mắm gừng", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chà sạch vịt với muối gừng rượu, chặt miếng vừa rồi ninh mềm 30 phút.", voiceText: "Bước 1. Ninh mềm thịt vịt 30 phút.", timerSeconds: 1800 },
      { text: "Xào sơ măng chua với hành tím trút vào nồi nấu thêm 12 phút.", voiceText: "Bước 2. Nấu măng chua với nước vịt.", timerSeconds: 720 },
      { text: "Chan nóng lên bún tươi, chấm kèm nước mắm gừng.", voiceText: "Bước 3. Dọn nóng cùng bún và mắm gừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi củ hủ dừa tai heo", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 125000, calories: 255, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Củ hủ dừa tươi thái sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tai heo luộc giòn thái mỏng", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt, rau răm & đậu phộng rang", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm củ hủ dừa trong nước chanh đá 10 phút cho trắng giòn.", voiceText: "Bước 1. Ngâm giòn củ hủ dừa.", timerSeconds: 600 },
      { text: "Pha nước trộn gỏi chua ngọt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều củ hủ dừa, tai heo, cà rốt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi củ hủ dừa tai heo.", timerSeconds: 0 }
    ]
  },
  {
    title: "Kèo nèo xào tỏi miền Tây", category: "Chay", emoji: "🥬", cookTime: 12, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 35000, calories: 90, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau kèo nèo tươi cắt khúc", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm đập dập", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút đường muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch rau kèo nèo, ngắt khúc vừa ăn rồi để ráo.", voiceText: "Bước 1. Rửa sạch rau kèo nèo.", timerSeconds: 120 },
      { text: "Phi thơm tỏi, đảo nhanh rau kèo nèo lửa lớn 2 phút cho giòn xanh.", voiceText: "Bước 2. Xào nhanh kèo nèo với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay rồi tắt bếp ngay.", voiceText: "Bước 3. Hoàn thành kèo nèo xào tỏi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh tằm khoai mì dừa nạo", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Trung bình", region: "Miền Tây", isVeg: true,
    costVnd: 48000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khoai mì tươi mài nhuyễn vắt ráo", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cơm dừa nạo sợi & mè rang", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt lá dứa, đường & chút muối", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn khoai mì với đường, nước cốt dừa và chia màu lá dứa rồi hấp chín 20 phút.", voiceText: "Bước 1. Hấp chín khoai mì lá dứa.", timerSeconds: 1200 },
      { text: "Cắt thành sợi dài vừa ăn rồi lăn đều qua cơm dừa nạo sợi.", voiceText: "Bước 2. Cắt sợi và lăn cơm dừa.", timerSeconds: 300 },
      { text: "Rắc muối mè đường rang thơm lừng khi thưởng thức.", voiceText: "Bước 3. Rắc muối mè và thưởng thức.", timerSeconds: 0 }
    ]
  }
]);
