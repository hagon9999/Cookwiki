// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 2/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Bún chả Hà Nội", category: "Chiên/Nướng", emoji: "🍖", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 135000, calories: 480, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ & nạc vai bằm", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi sợi nhỏ", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đu đủ xanh & cà rốt tỉa hoa", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, giấm, hành tỏi băm", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ba chỉ thái miếng và thịt bằm với hành tím, tỏi, nước mắm, nước hàng và chút mật ong 25 phút.", voiceText: "Bước 1. Ướp thịt nướng với hành tỏi, nước mắm và mật ong.", timerSeconds: 1500 },
      { text: "Nướng chả miếng và chả viên trên lửa vừa đến khi cháy cạnh thơm lừng.", voiceText: "Bước 2. Nướng chả miếng và chả viên vàng thơm.", timerSeconds: 900 },
      { text: "Pha nước chấm chua ngọt ấm nóng, thả đu đủ cà rốt ngâm giấm và chả nướng vào, ăn kèm bún và rau sống.", voiceText: "Bước 3. Pha nước chấm nóng và dọn cùng bún tươi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún riêu cua đồng Hà Nội", category: "Bún/Phở/Mì", emoji: "🦀", cookTime: 50, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 130000, calories: 410, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Cua đồng xay lọc nước", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu phụ chiên vàng & cà chua", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Giấm bỗng, hành khô & mắm tôm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Khuấy nhẹ nước cua đồng với chút muối trên lửa vừa cho gạch cua đóng mảng, vớt nhẹ để riêng.", voiceText: "Bước 1. Nấu nước cua đồng cho gạch đóng mảng.", timerSeconds: 720 },
      { text: "Phi thơm hành khô với gạch cua và cà chua bổ múi cau rồi trút vào nồi nước dùng, nêm giấm bỗng.", voiceText: "Bước 2. Chưng cà chua gạch cua và nêm giấm bỗng.", timerSeconds: 480 },
      { text: "Thả đậu phụ chiên vào, trụng bún rồi chan nước riêu nóng, ăn kèm rau sống thái nhỏ.", voiceText: "Bước 3. Chan nước riêu nóng vào tô bún.", timerSeconds: 0 }
    ]
  },
  {
    title: "Phở bò tái chín Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 90, difficulty: "Khó", region: "Miền Bắc", isVeg: false,
    costVnd: 175000, calories: 450, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Xương ống bò & nạm bò", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt thăn bò tái thái mỏng", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh phở tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Gừng, hành tây nướng, quế, hồi, thảo quả", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sạch xương bò, hầm lửa nhỏ cùng gừng, hành nướng và túi gia vị quế hồi thảo quả trong 60 phút.", voiceText: "Bước 1. Hầm nước dùng xương bò thơm mùi quế hồi.", timerSeconds: 3600 },
      { text: "Vớt nạm bò đã mềm thái mỏng, nêm nước dùng vừa miệng với nước mắm ngon.", voiceText: "Bước 2. Thái nạm bò và nêm nước dùng.", timerSeconds: 300 },
      { text: "Trụng bánh phở, xếp bò tái và nạm chín, rắc hành lá mùi tàu rồi chan nước dùng sôi sùng sục.", voiceText: "Bước 3. Chan nước dùng sôi ngập bát phở bò.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả rươi Tứ Kỳ", category: "Chiên/Nướng", emoji: "🍳", cookTime: 30, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 165000, calories: 340, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rươi tươi làm sạch", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt nạc vai bằm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà ta", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Vỏ quýt hôi, thì là, lá lốt, hành lá", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa nhẹ rươi qua nước ấm rồi đánh nhuyễn cùng thịt bằm, trứng gà, vỏ quýt băm và lá gia vị.", voiceText: "Bước 1. Đánh đều rươi với thịt, trứng và vỏ quýt.", timerSeconds: 420 },
      { text: "Múc từng muỗng rươi vào chảo dầu nóng già, rán lửa vừa đến khi vàng đều hai mặt.", voiceText: "Bước 2. Rán chả rươi vàng giòn hai mặt.", timerSeconds: 600 },
      { text: "Dọn nóng ăn kèm bún tươi, rau sống và nước mắm chanh tỏi ớt.", voiceText: "Bước 3. Dọn chả rươi nóng cùng nước chấm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà tần thuốc bắc Hà Nội", category: "Canh", emoji: "🍗", cookTime: 65, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 390, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ác hoặc đùi gà ta", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gói gia vị thuốc bắc (táo tàu, kỷ tử, đẳng sâm)", amount: 1, unit: "gói", aisle: "Gia vị & Đồ khô" },
      { name: "Ngải cứu tươi", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hạt sen tươi hoặc khô", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Sơ chế gà sạch, ướp nhẹ với chút muối, tiêu và gừng băm trong 15 phút.", voiceText: "Bước 1. Ướp gà với gừng muối trong 15 phút.", timerSeconds: 900 },
      { text: "Xếp ngải cứu, hạt sen, vị thuốc bắc và gà vào tô sứ hoặc nồi, đổ ngập nước rồi hầm cách thủy 45 phút.", voiceText: "Bước 2. Hầm gà thuốc bắc trong 45 phút.", timerSeconds: 2700 },
      { text: "Múc nóng ra bát, nêm vừa miệng và thưởng thức khi còn ấm.", voiceText: "Bước 3. Múc gà tần nóng ra bát.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá kho làng Vũ Đại", category: "Kho", emoji: "🐟", cookTime: 90, difficulty: "Khó", region: "Miền Bắc", isVeg: false,
    costVnd: 160000, calories: 370, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá trắm đen cắt khúc dày", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ heo", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Riềng thái lát & giã nhuyễn", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gừng, nước tương cua, nước mắm, nước cốt chanh", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lót đáy nồi đất bằng riềng lát và gừng, xếp thịt ba chỉ rồi đến cá trắm lên trên.", voiceText: "Bước 1. Lót riềng gừng và xếp cá trắm vào nồi đất.", timerSeconds: 360 },
      { text: "Chế nước mắm, nước hàng, nước cốt chanh và nước sôi xâm xấp mặt cá, kho liu riu lửa nhỏ 70 phút.", voiceText: "Bước 2. Kho cá lửa nhỏ liu riu trong 70 phút.", timerSeconds: 4200 },
      { text: "Đợi nước kho cạn sánh, mặt cá nâu bóng đẹp rồi tắt bếp dùng với cơm nóng.", voiceText: "Bước 3. Hoàn thành nồi cá kho đậm vị.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh cuốn Thanh Trì", category: "Gỏi/Cuốn", emoji: "🥢", cookTime: 35, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 85000, calories: 290, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bột bánh cuốn pha sẵn", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt nạc vai bằm & mộc nhĩ", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chả quế hoặc chả lụa", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành phi giòn & rau thơm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào chín thịt bằm với mộc nhĩ băm nhỏ, nêm nước mắm và tiêu xay.", voiceText: "Bước 1. Xào nhân thịt bằm mộc nhĩ.", timerSeconds: 420 },
      { text: "Tráng lớp bột thật mỏng trên chảo chống dính có nắp 40 giây cho chín trong, lấy ra cuộn nhân.", voiceText: "Bước 2. Tráng bánh mỏng và cuộn nhân.", timerSeconds: 900 },
      { text: "Xếp bánh ra đĩa, rắc hành phi vàng giòn, ăn kèm chả quế và nước mắm pha nhạt.", voiceText: "Bước 3. Rắc hành phi và dọn kèm chả quế.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún mọc Hà Nội", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 50, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 420, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giò sống trộn mộc nhĩ băm", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nấm hương tươi & dọc mùng", amount: 180, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi sợi nhỏ", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sườn non rồi ninh lửa vừa 30 phút với hành nướng và nấm hương lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Ninh sườn non với nấm hương 30 phút.", timerSeconds: 1800 },
      { text: "Viên tròn giò sống mộc nhĩ thả vào nồi nấu chín đến khi viên mọc nổi lên mặt nước.", voiceText: "Bước 2. Thả viên mọc vào nấu chín nổi lên.", timerSeconds: 480 },
      { text: "Trụng bún, xếp sườn và mọc, thêm hành lá rau mùi rồi chan nước dùng nóng.", voiceText: "Bước 3. Trình bày bát bún mọc nóng hổi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nộm hoa chuối tai heo", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 95000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tai heo luộc thái mỏng", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hoa chuối bào mỏng", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà rốt, giá đỗ, rau húng láng", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Lạc rang giã dập & chanh tỏi ớt", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm hoa chuối bào trong nước pha chanh muối 10 phút cho trắng giòn rồi vắt ráo.", voiceText: "Bước 1. Ngâm hoa chuối cho trắng giòn.", timerSeconds: 600 },
      { text: "Pha nước trộn nộm chua cay mặn ngọt từ nước mắm, đường, chanh và tỏi ớt băm.", voiceText: "Bước 2. Pha nước trộn nộm chua ngọt.", timerSeconds: 180 },
      { text: "Trộn đều tai heo, hoa chuối, cà rốt, rau húng và rắc lạc rang trước khi ăn.", voiceText: "Bước 3. Trộn đều nộm và rắc lạc rang.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh cua mồng tơi mướp", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 75000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cua đồng xay lọc nước", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau mồng tơi & rau đay", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mướp hương gọt vỏ cắt miếng", amount: 1, unit: "quả", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun nước lọc cua với chút muối lửa vừa đến khi riêu cua đóng bánh nổi lên.", voiceText: "Bước 1. Nấu nước cua cho riêu đóng bánh.", timerSeconds: 480 },
      { text: "Gạt nhẹ riêu sang bên, thả rau mồng tơi và mướp hương vào nấu thêm 4 phút cho chín xanh.", voiceText: "Bước 2. Thả rau mồng tơi và mướp vào nấu chín.", timerSeconds: 240 },
      { text: "Nêm vừa miệng, tắt bếp dùng nóng kèm cà pháo muối giòn.", voiceText: "Bước 3. Nêm nếm và múc canh ra tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu phụ tẩm hành Hà Nội", category: "Chay", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 42000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ trắng cắt miếng vuông", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Hành lá thái nhỏ", amount: 1, unit: "bó", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm chay & dầu ăn", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên đậu phụ vàng giòn đều các mặt trên lửa vừa rồi vớt ra đĩa.", voiceText: "Bước 1. Chiên đậu phụ vàng giòn đều.", timerSeconds: 600 },
      { text: "Pha hỗn hợp nước mắm chay, chút nước ấm và hành lá thái nhỏ.", voiceText: "Bước 2. Pha nước mắm hành lá.", timerSeconds: 120 },
      { text: "Nhúng từng miếng đậu nóng giòn vào bát nước hành rồi xếp ra đĩa.", voiceText: "Bước 3. Nhúng đậu nóng vào bát nước hành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè cốm làng Vòng", category: "Tráng miệng", emoji: "🍨", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 65000, calories: 250, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cốm xanh tươi", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột sắn dây & lá dứa", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường phèn & nước cốt dừa", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu sôi nước với lá dứa và đường phèn cho thơm dịu.", voiceText: "Bước 1. Nấu nước lá dứa đường phèn.", timerSeconds: 420 },
      { text: "Hòa tan bột sắn dây đổ từ từ vào nồi khuấy đều cho sánh trong.", voiceText: "Bước 2. Xuống bột sắn dây tạo độ sánh.", timerSeconds: 240 },
      { text: "Tắt bếp rồi rắc cốm xanh vào khuấy nhẹ cho hạt cốm giữ màu xanh, ăn ấm hoặc lạnh.", voiceText: "Bước 3. Rắc cốm xanh vào và thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bún bò Huế", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 90, difficulty: "Khó", region: "Miền Trung", isVeg: false,
    costVnd: 165000, calories: 510, spicy: 2, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bắp bò & giò heo khoanh", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún sợi to", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả cây đập dập & hành tím", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mắm ruốc Huế, ớt sa tế & dầu điều", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hầm giò heo và bắp bò với sả cây đập dập trong 60 phút, vớt bọt thường xuyên.", voiceText: "Bước 1. Hầm giò heo và bắp bò với sả.", timerSeconds: 3600 },
      { text: "Hòa loãng mắm ruốc lọc lấy nước trong cho vào nồi nước dùng, thêm dầu điều và sa tế sả ớt.", voiceText: "Bước 2. Nêm mắm ruốc, dầu điều và sa tế.", timerSeconds: 600 },
      { text: "Trụng bún sợi to, xếp giò heo, bắp bò thái lát và chan nước dùng nóng cay nồng.", voiceText: "Bước 3. Trình bày tô bún bò Huế cay thơm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh xèo miền Trung", category: "Chiên/Nướng", emoji: "🥞", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 390, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột gạo pha bột nghệ", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi & thịt ba chỉ thái mỏng", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giá đỗ & hành lá", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng & rau sống ăn kèm", amount: 1, unit: "bó", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hòa bột gạo với nước, bột nghệ, chút muối và hành lá cắt nhỏ để nghỉ 15 phút.", voiceText: "Bước 1. Pha bột bánh xèo và để nghỉ.", timerSeconds: 900 },
      { text: "Xào sơ tôm thịt trong chảo nhỏ nóng, đổ lớp bột mỏng xoay đều, thêm giá đậy nắp 2 phút rồi chiên giòn.", voiceText: "Bước 2. Đổ bánh xèo giòn rụm trên chảo nhỏ.", timerSeconds: 900 },
      { text: "Cuốn bánh xèo nóng cùng rau sống và bánh tráng, chấm nước mắm chua cay hoặc nước lèo đậu phộng.", voiceText: "Bước 3. Cuốn bánh xèo với rau sống.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh bột lọc Huế", category: "Gỏi/Cuốn", emoji: "🥟", cookTime: 45, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 95000, calories: 280, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột năng tinh khiết", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm đất nhỏ & thịt ba chỉ", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá, dầu điều & nước mắm ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rim tôm đất và thịt ba chỉ cắt nhỏ với nước mắm, đường, tiêu và dầu điều cho săn đỏ.", voiceText: "Bước 1. Rim nhân tôm thịt đậm đà.", timerSeconds: 480 },
      { text: "Nhồi bột năng với nước sôi thật dẻo, cán mỏng rồi gói nhân tôm thịt thành hình bán nguyệt.", voiceText: "Bước 2. Nhồi bột năng và gói nhân tôm thịt.", timerSeconds: 900 },
      { text: "Luộc bánh trong nước sôi đến khi bột trong suốt nổi lên, vớt trộn mỡ hành ăn kèm nước mắm ớt.", voiceText: "Bước 3. Luộc chín bánh bột lọc trong suốt.", timerSeconds: 480 }
    ]
  },
  {
    title: "Bánh nậm Huế", category: "Gia đình", emoji: "🍃", cookTime: 50, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 88000, calories: 260, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Bột gạo tẻ & chút bột năng", amount: 220, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi băm & thịt ba chỉ băm", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá chuối tươi lau sạch", amount: 1, unit: "xấp", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào chín nhân tôm thịt băm với hành tím, dầu điều và tiêu xay.", voiceText: "Bước 1. Xào chín nhân tôm thịt băm.", timerSeconds: 420 },
      { text: "Khuấy bột gạo với nước trên lửa nhỏ cho hơi sệt, phết lên lá chuối, rắc nhân rồi gói dẹt chữ nhật.", voiceText: "Bước 2. Trải bột, thêm nhân và gói lá chuối.", timerSeconds: 1200 },
      { text: "Hấp cách thủy 15 phút cho bánh chín mềm, chan nước mắm ngọt ớt xanh.", voiceText: "Bước 3. Hấp chín bánh nậm trong 15 phút.", timerSeconds: 900 }
    ]
  },
  {
    title: "Mì Quảng gà ta", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 460, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi mì Quảng vàng tươi", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nén (hành tăm), nghệ tươi & dầu phộng", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng nướng & đậu phộng rang", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà ta với củ nén giã, nghệ tươi, nước mắm, tiêu 20 phút.", voiceText: "Bước 1. Ướp gà ta với củ nén và nghệ.", timerSeconds: 1200 },
      { text: "Phi thơm nén với dầu phộng, xào săn gà rồi đổ nước xâm xấp kho chín mềm.", voiceText: "Bước 2. Nấu nước nhưn gà xâm xấp đậm vị.", timerSeconds: 1200 },
      { text: "Xếp mì Quảng lên rau sống, chan ít nước nhưn gà, rắc đậu phộng rang và bẻ bánh tráng nướng ăn kèm.", voiceText: "Bước 3. Trình bày tô mì Quảng gà.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá bống sông Trà kho tiêu", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 95000, calories: 290, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá bống sông tươi làm sạch", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh & tiêu đen giã dập", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm ngon, đường, ớt hiểm & hành tím", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá bống với nước mắm, đường thắng nước màu, hành tím và tiêu trong 15 phút.", voiceText: "Bước 1. Ướp cá bống với tiêu và nước mắm.", timerSeconds: 900 },
      { text: "Kho cá trong nồi đất lửa nhỏ 20 phút cho cá săn cứng và nước cạn sệt.", voiceText: "Bước 2. Kho cá lửa nhỏ cho cạn sệt.", timerSeconds: 1200 },
      { text: "Rắc thêm ớt hiểm và tiêu đen, dùng nóng với cơm trắng hoặc cháo trắng.", voiceText: "Bước 3. Hoàn thành cá bống kho tiêu.", timerSeconds: 0 }
    ]
  },
  {
    title: "Don sông Trà Quảng Ngãi", category: "Canh", emoji: "🥣", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 75000, calories: 210, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Con don (hoặc hến tươi)", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng gạo nướng giòn", amount: 2, unit: "cái", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tây, hành lá, ớt xanh", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm rửa sạch don, luộc lửa vừa cho mở miệng rồi đãi lấy ruột, giữ nước luộc trong ngọt.", voiceText: "Bước 1. Luộc don và gạn lấy nước trong.", timerSeconds: 600 },
      { text: "Phi thơm hành tím xào sơ ruột don, nêm nước mắm và chút tiêu.", voiceText: "Bước 2. Xào thơm ruột don.", timerSeconds: 240 },
      { text: "Đun nóng lại nước luộc, thả don và hành tây thái mỏng, ăn kèm bánh tráng bẻ nhỏ.", voiceText: "Bước 3. Chan nước don nóng ăn cùng bánh tráng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo lươn Nghệ An", category: "Bún/Phở/Mì", emoji: "🍲", cookTime: 50, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 125000, calories: 360, spicy: 2, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Lươn đồng làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tẻ pha chút nếp", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ nén (hành tăm), nghệ, ớt bột", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm & hành lá", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh gạo với nước luộc xương lươn trong 35 phút cho cháo nhừ sánh.", voiceText: "Bước 1. Ninh cháo nhừ với nước xương lươn.", timerSeconds: 2100 },
      { text: "Phi thơm củ nén và nghệ, xào thịt lươn đã gỡ xương với ớt bột và nước mắm cho đậm đà.", voiceText: "Bước 2. Xào thịt lươn với củ nén và nghệ.", timerSeconds: 480 },
      { text: "Múc cháo nóng ra tô, đặt thịt lươn xào lên trên, rắc rau răm và hành lá.", voiceText: "Bước 3. Hoàn thành tô cháo lươn nóng hổi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Súp lươn xứ Nghệ", category: "Canh", emoji: "🍲", cookTime: 40, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 320, spicy: 2, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Thịt lươn đồng rút xương", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Củ nén, nghệ tươi & ớt cay", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, hành lá & bánh mì ăn kèm", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng từ xương lươn đập dập với sả và gừng trong 20 phút, lọc trong.", voiceText: "Bước 1. Ninh xương lươn lấy nước dùng ngọt.", timerSeconds: 1200 },
      { text: "Xào săn thịt lươn cùng củ nén, nghệ và ớt bột rồi trút nước dùng vào đun sôi nhẹ.", voiceText: "Bước 2. Xào lươn cay thơm và chan nước dùng.", timerSeconds: 420 },
      { text: "Múc ra tô rắc nhiều rau răm, hành lá, ăn nóng cùng bánh mì hoặc bánh mướt.", voiceText: "Bước 3. Dọn súp lươn nóng cùng bánh mì.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà nướng muối ớt Nha Trang", category: "Chiên/Nướng", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 410, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cánh gà hoặc đùi gà ta", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối hột, ớt xiêm xanh, tỏi, sả", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dầu điều & mật ong", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Giã nhuyễn muối hột, ớt xiêm, sả tỏi rồi trộn dầu điều mật ong ướp gà 25 phút.", voiceText: "Bước 1. Ướp gà với hỗn hợp muối ớt sả.", timerSeconds: 1500 },
      { text: "Nướng gà ở 190°C trong 20 phút, trở mặt đều để da giòn rụm và vàng đỏ.", voiceText: "Bước 2. Nướng gà vàng giòn trong 20 phút.", timerSeconds: 1200 },
      { text: "Dọn nóng ăn kèm muối ớt xanh và dưa leo.", voiceText: "Bước 3. Dọn gà nướng kèm muối ớt xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mít non trộn chay Huế", category: "Chay", emoji: "🥗", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 58000, calories: 195, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mít non luộc chín xé nhỏ", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô hoặc đậu hũ chiên", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, đậu phộng rang & hành boa-rô", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào thơm hành boa-rô với mít non và đậu hũ cắt sợi, nêm nước tương và đường.", voiceText: "Bước 1. Xào thấm mít non với đậu hũ.", timerSeconds: 480 },
      { text: "Để nguội bớt rồi trộn rau răm, ớt băm và chút nước cốt chanh.", voiceText: "Bước 2. Trộn rau răm và chanh ớt.", timerSeconds: 180 },
      { text: "Rắc đậu phộng rang giã dập, xúc ăn kèm bánh tráng mè nướng.", voiceText: "Bước 3. Rắc đậu phộng rang và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè bắp Cồn Hến Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 48000, calories: 230, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp nếp non bào mỏng", amount: 3, unit: "bắp", aisle: "Rau củ & Nấm" },
      { name: "Lá dứa, đường trắng & chút muối", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột năng & nước cốt dừa", amount: 200, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc cùi bắp với lá dứa 15 phút lấy nước ngọt thơm rồi vớt cùi ra.", voiceText: "Bước 1. Luộc cùi bắp lấy nước ngọt.", timerSeconds: 900 },
      { text: "Thả hạt bắp bào vào nấu mềm, thêm đường và bột năng pha loãng khuấy sánh.", voiceText: "Bước 2. Nấu mềm bắp và tạo độ sánh.", timerSeconds: 600 },
      { text: "Múc ra chén rưới nước cốt dừa béo ngậy lên trên.", voiceText: "Bước 3. Rưới nước cốt dừa lên chén chè.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Bò kho bánh mì Sài Gòn", category: "Kho", emoji: "🍲", cookTime: 80, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 165000, calories: 470, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Nạm bò & gân bò cắt khối", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt cắt khúc", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gói gia vị bò kho, sả cây, gừng", amount: 1, unit: "gói", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh mì giòn & húng quế", amount: 4, unit: "ổ", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với gia vị bò kho, gừng tỏi băm và chút nước mắm 25 phút.", voiceText: "Bước 1. Ướp thịt bò với gia vị bò kho.", timerSeconds: 1500 },
      { text: "Xào săn bò với sả cây, đổ nước dừa tươi và nước lọc ninh mềm 50 phút.", voiceText: "Bước 2. Ninh bò kho lửa nhỏ 50 phút.", timerSeconds: 3000 },
      { text: "Thả cà rốt nấu thêm 12 phút, tạo độ sánh nhẹ rồi chấm bánh mì nóng kèm rau quế.", voiceText: "Bước 3. Thả cà rốt và dọn kèm bánh mì.", timerSeconds: 720 }
    ]
  },
  {
    title: "Bánh khọt Vũng Tàu", category: "Chiên/Nướng", emoji: "🥞", cookTime: 40, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 120000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột gạo pha nước cốt dừa", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi bóc vỏ chừa đuôi", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tôm khô giã bông & mỡ hành", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau sống & đồ chua cà rốt", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Pha bột gạo với nước cốt dừa, chút nghệ và nước ấm để nghỉ 15 phút.", voiceText: "Bước 1. Pha bột bánh khọt với nước cốt dừa.", timerSeconds: 900 },
      { text: "Quét dầu vào khuôn bánh khọt nóng, đổ bột, đặt tôm tươi rồi đậy nắp chiên giòn vàng đáy.", voiceText: "Bước 2. Đổ khuôn bánh khọt giòn rụm.", timerSeconds: 900 },
      { text: "Phết mỡ hành và tôm chấy lên mặt, ăn kèm rau sống và nước mắm chua ngọt.", voiceText: "Bước 3. Phết mỡ hành và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà kho sả ớt Nam Bộ", category: "Kho", emoji: "🍗", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 115000, calories: 360, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm nhuyễn & ớt hiểm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, nước màu & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với sả băm, tỏi, nước mắm, đường và nước màu 15 phút.", voiceText: "Bước 1. Ướp gà với sả băm và nước mắm.", timerSeconds: 900 },
      { text: "Phi thơm phần sả còn lại với ớt, cho gà vào đảo săn rồi kho lửa vừa 20 phút cho nước sánh lại.", voiceText: "Bước 2. Kho gà sả ớt 20 phút cho săn.", timerSeconds: 1200 },
      { text: "Rắc tiêu và dùng nóng với cơm trắng.", voiceText: "Bước 3. Rắc tiêu và hoàn thành món gà kho.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt kho hột vịt nước dừa", category: "Kho", emoji: "🍖", cookTime: 65, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 480, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo cắt khối lớn", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng vịt luộc bóc vỏ", amount: 5, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Nước dừa tươi", amount: 500, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi, hành tím, nước mắm & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt ba chỉ với tỏi, hành tím, nước mắm và đường 20 phút.", voiceText: "Bước 1. Ướp thịt ba chỉ 20 phút.", timerSeconds: 1200 },
      { text: "Cho thịt vào nồi đảo săn, đổ ngập nước dừa tươi đun sôi vớt bọt rồi kho lửa nhỏ 35 phút.", voiceText: "Bước 2. Kho thịt với nước dừa tươi.", timerSeconds: 2100 },
      { text: "Thả trứng vịt vào kho thêm 15 phút cho thấm màu vàng óng, ăn kèm dưa giá.", voiceText: "Bước 3. Thả trứng vịt và kho thêm 15 phút.", timerSeconds: 900 }
    ]
  },
  {
    title: "Canh bí đỏ nấu thịt bằm", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 68000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bí đỏ gọt vỏ cắt miếng", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá & ngò gai", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào sơ thịt bằm với chút nước mắm và tiêu.", voiceText: "Bước 1. Xào thơm thịt bằm.", timerSeconds: 240 },
      { text: "Đổ nước vào đun sôi, thả bí đỏ nấu lửa vừa 12 phút đến khi bí mềm bùi.", voiceText: "Bước 2. Nấu bí đỏ mềm trong 12 phút.", timerSeconds: 720 },
      { text: "Nêm vừa miệng, thêm hành lá và ngò gai rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và rắc rau thơm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm chiên dương châu Sài Gòn", category: "Xào", emoji: "🍚", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 98000, calories: 470, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Cơm nguội hạt tơi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Lạp xưởng, chả lụa, tôm cắt hạt lựu", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng gà", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Đậu Hà Lan & cà rốt hạt lựu", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trộn đều cơm nguội với lòng đỏ trứng để hạt cơm vàng óng tơi rời.", voiceText: "Bước 1. Trộn cơm nguội với trứng.", timerSeconds: 180 },
      { text: "Xào chín lạp xưởng, chả lụa, tôm và rau củ hạt lựu rồi trút ra để riêng.", voiceText: "Bước 2. Xào nhân thập cẩm hạt lựu.", timerSeconds: 360 },
      { text: "Đảo cơm trên lửa lớn cho săn hạt, cho nhân vào trộn đều với nước tương và hành lá.", voiceText: "Bước 3. Chiên cơm săn hạt cùng nhân.", timerSeconds: 420 }
    ]
  },
  {
    title: "Mì xào giòn thập cẩm", category: "Xào", emoji: "🍜", cookTime: 30, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 490, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mì trứng tươi", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm, mực, thịt bò thái lát", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cải ngọt, bông cải xanh, cà rốt, nấm đông cô", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trụng sơ mì để ráo rồi chiên giòn vàng trong chảo dầu, vớt ra giấy thấm dầu.", voiceText: "Bước 1. Chiên mì trứng vàng giòn.", timerSeconds: 420 },
      { text: "Xào nhanh hải sản và thịt bò lửa lớn, sau đó xào rau củ với dầu hào và nước dùng.", voiceText: "Bước 2. Xào thập cẩm với rau củ.", timerSeconds: 480 },
      { text: "Xuống ít bột năng tạo xốt sánh mượt, rưới nóng lên đĩa mì giòn.", voiceText: "Bước 3. Rưới xốt sánh lên mì giòn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Phá lấu bò Sài Gòn", category: "Kho", emoji: "🍲", cookTime: 75, difficulty: "Khó", region: "Miền Nam", isVeg: false,
    costVnd: 155000, calories: 440, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lòng bò (tổ ong, lá sách, phèo) làm sạch", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi & nước cốt dừa", amount: 600, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Ngũ vị hương, quế, hồi, gừng & tỏi", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chà sạch lòng bò với muối và gừng rượu, chần nước sôi rồi cắt miếng vừa.", voiceText: "Bước 1. Sơ chế sạch và chần lòng bò.", timerSeconds: 900 },
      { text: "Ướp lòng bò với ngũ vị hương, tỏi băm, nước tương và đường rồi xào săn.", voiceText: "Bước 2. Ướp ngũ vị hương và xào săn.", timerSeconds: 600 },
      { text: "Đổ nước dừa tươi nấu mềm 45 phút, thêm nước cốt dừa đun sệt rồi ăn kèm bánh mì và nước mắm tắc.", voiceText: "Bước 3. Ninh phá lấu mềm béo với nước dừa.", timerSeconds: 2700 }
    ]
  },
  {
    title: "Gỏi gà bắp cải rau răm", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 110000, calories: 255, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà luộc xé phay", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bắp cải trắng & tím bào mỏng", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tây, rau răm, đậu phộng rang", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm hành tây thái mỏng với nước đá pha giấm đường cho bớt hăng và giòn.", voiceText: "Bước 1. Ngâm hành tây giòn bớt hăng.", timerSeconds: 480 },
      { text: "Pha nước trộn gỏi từ nước mắm, đường, chanh, tỏi ớt băm nhuyễn.", voiceText: "Bước 2. Pha nước trộn gỏi chua ngọt.", timerSeconds: 180 },
      { text: "Trộn gà xé, bắp cải, hành tây, rau răm rồi rắc hành phi và đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi gà bắp cải.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ kho nấm rơm tiêu xanh", category: "Chay", emoji: "🍄", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 62000, calories: 220, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên cắt khối", amount: 3, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Nấm rơm búp rửa sạch", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tiêu xanh & nước tương", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, cho nấm rơm vào đảo nhanh trên lửa vừa.", voiceText: "Bước 1. Xào thơm nấm rơm.", timerSeconds: 240 },
      { text: "Thêm đậu hũ, nước tương, đường, chút nước lọc và nhánh tiêu xanh kho liu riu 12 phút.", voiceText: "Bước 2. Kho đậu hũ nấm rơm với tiêu xanh.", timerSeconds: 720 },
      { text: "Nước kho sánh lại thì tắt bếp, dùng nóng với cơm.", voiceText: "Bước 3. Tắt bếp và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Rau muống xào chao", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 35000, calories: 140, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau muống tươi nhặt khúc", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Chao trắng & ít nước chao", amount: 3, unit: "viên", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi băm & ớt cắt lát", amount: 1, unit: "muỗng canh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần nhanh rau muống qua nước sôi có chút muối rồi vớt ra nước lạnh cho xanh giòn.", voiceText: "Bước 1. Chần nhanh rau muống giữ màu xanh.", timerSeconds: 120 },
      { text: "Tán nhuyễn chao với chút đường và nước ấm.", voiceText: "Bước 2. Tán nhuyễn chao làm xốt.", timerSeconds: 90 },
      { text: "Phi thơm tỏi, cho rau muống vào đảo nhanh lửa lớn với xốt chao và ớt rồi tắt bếp.", voiceText: "Bước 3. Xào rau muống với chao lửa lớn.", timerSeconds: 180 }
    ]
  },
  {
    title: "Chè trôi nước gừng nóng", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Trung bình", region: "Miền Nam", isVeg: true,
    costVnd: 55000, calories: 295, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Bột nếp dẻo", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh cà vỏ hấp chín", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường thốt nốt, gừng tươi & nước cốt dừa", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Sên đậu xanh tán nhuyễn với chút muối và hành phi (hoặc đường), vo thành viên nhân tròn.", voiceText: "Bước 1. Làm nhân đậu xanh vo viên.", timerSeconds: 480 },
      { text: "Nhồi bột nếp với nước ấm cho dẻo mịn, bọc kín viên nhân rồi luộc chín đến khi nổi lên.", voiceText: "Bước 2. Bọc nhân và luộc viên chè trôi nước.", timerSeconds: 900 },
      { text: "Nấu nước đường thốt nốt với gừng thái sợi, thả viên chè vào đun nhẹ 5 phút, rưới nước cốt dừa và mè rang.", voiceText: "Bước 3. Nấu cùng nước đường gừng ấm.", timerSeconds: 300 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Cá chép om măng rừng", category: "Canh", emoji: "🐟", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 135000, calories: 290, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá chép tươi làm sạch", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng rừng chua thái sợi", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, thì là, hành lá & ớt hiểm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chiên sơ cá chép cho săn thịt và khử mùi tanh.", voiceText: "Bước 1. Chiên sơ cá chép vàng nhẹ.", timerSeconds: 420 },
      { text: "Xào thơm cà chua và măng rừng chua, đổ nước vào đun sôi rồi thả cá chép om 20 phút.", voiceText: "Bước 2. Om cá chép với măng rừng chua.", timerSeconds: 1200 },
      { text: "Nêm vừa miệng, thêm thì là, hành lá và ớt hiểm rồi tắt bếp.", voiceText: "Bước 3. Thêm thì là và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà xào sả ớt Đắk Lắk", category: "Xào", emoji: "🍗", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 120000, calories: 345, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng nhỏ", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả cây băm & lá chanh thái chỉ", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ớt hiểm đỏ, nghệ & nước mắm", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với sả băm, nghệ, nước mắm và tiêu 15 phút.", voiceText: "Bước 1. Ướp thịt gà với sả và nghệ.", timerSeconds: 900 },
      { text: "Phi thơm sả ớt trên chảo nóng, cho gà vào đảo săn lửa vừa 15 phút cho thịt chín mềm vàng đều.", voiceText: "Bước 2. Xào gà sả ớt 15 phút.", timerSeconds: 900 },
      { text: "Rắc lá chanh thái chỉ đảo nhanh rồi tắt bếp.", voiceText: "Bước 3. Rắc lá chanh thái chỉ thơm lừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Heo đồng bào nướng mắc khén", category: "Chiên/Nướng", emoji: "🥩", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 155000, calories: 420, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo bản thái lát dày", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hạt mắc khén rang giã nhỏ", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Sả, tỏi, ớt hiểm & mật ong", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt heo với mắc khén, sả tỏi ớt băm, nước mắm và chút mật ong 25 phút.", voiceText: "Bước 1. Ướp thịt heo với mắc khén.", timerSeconds: 1500 },
      { text: "Nướng thịt ở 195°C trong 18–20 phút đến khi xém cạnh vàng ươm.", voiceText: "Bước 2. Nướng thịt heo vàng giòn.", timerSeconds: 1200 },
      { text: "Thái miếng vừa ăn, chấm muối ớt chanh xanh.", voiceText: "Bước 3. Thái miếng và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào măng tươi Tây Nguyên", category: "Xào", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 140000, calories: 295, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng tươi luộc kỹ thái lát", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, cần tây & hành lá", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò nhanh 10 phút.", timerSeconds: 600 },
      { text: "Xào nhanh thịt bò trên lửa lớn cho tái rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò lửa lớn.", timerSeconds: 120 },
      { text: "Xào săn măng tươi rồi cho bò và cần tây hành lá vào đảo đều 1 phút, tắt bếp.", voiceText: "Bước 3. Xào măng và trộn cùng thịt bò.", timerSeconds: 240 }
    ]
  },
  {
    title: "Canh măng chua nấu sườn", category: "Canh", emoji: "🍲", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 110000, calories: 270, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng chua rừng vắt ráo", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua & hành ngò", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sườn non, ninh mềm trong 25 phút với chút muối và hành tím.", voiceText: "Bước 1. Ninh mềm sườn non 25 phút.", timerSeconds: 1500 },
      { text: "Xào sơ măng chua với cà chua rồi trút vào nồi sườn nấu thêm 10 phút.", voiceText: "Bước 2. Nấu măng chua với nước sườn.", timerSeconds: 600 },
      { text: "Nêm chua mặn hài hòa, rắc hành ngò và dùng nóng.", voiceText: "Bước 3. Nêm nếm và hoàn thành nồi canh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm lam muối vừng", category: "Chay", emoji: "🍚", cookTime: 50, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: true,
    costVnd: 58000, calories: 330, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Gạo nếp nương ngâm 4 giờ", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Ống tre/nứa sạch & lá chuối", amount: 4, unit: "ống", aisle: "Gia vị & Đồ khô" },
      { name: "Mè trắng rang & đậu phộng rang giã muối", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn gạo nếp với chút muối, cho vào ống tre cùng nước vừa xâm xấp rồi bịt miệng bằng lá chuối.", voiceText: "Bước 1. Cho nếp vào ống tre và bịt lá chuối.", timerSeconds: 480 },
      { text: "Nướng ống tre trên lửa vừa, xoay đều tay 40 phút đến khi nếp chín dẻo thơm mùi tre.", voiceText: "Bước 2. Nướng cơm lam trong 40 phút.", timerSeconds: 2400 },
      { text: "Chẻ bỏ lớp vỏ tre ngoài, cắt khúc chấm muối vừng đậu phộng.", voiceText: "Bước 3. Tước vỏ tre và dùng với muối vừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Măng le xào thịt ba chỉ", category: "Xào", emoji: "🥢", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 95000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Măng le tươi luộc sơ thái lát", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt ba chỉ heo thái mỏng", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm, ớt hiểm & hành lá", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đảo thịt ba chỉ trên chảo nóng cho xém cạnh và ra bớt mỡ.", voiceText: "Bước 1. Xào thịt ba chỉ xém cạnh.", timerSeconds: 360 },
      { text: "Cho tỏi băm và măng le vào xào chung 8 phút, nêm nước mắm, tiêu và chút đường.", voiceText: "Bước 2. Xào măng le thấm gia vị.", timerSeconds: 480 },
      { text: "Thêm ớt và hành lá đảo nhanh rồi tắt bếp.", voiceText: "Bước 3. Thêm hành lá và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá suối chiên giòn cuốn rau rừng", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 105000, calories: 320, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá suối nhỏ làm sạch", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bột chiên giòn mỏng", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau rừng / rau sống & bánh tráng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Thấm ráo cá suối, ướp chút muối tiêu rồi áo lớp bột mỏng.", voiceText: "Bước 1. Ướp và áo bột mỏng cho cá suối.", timerSeconds: 300 },
      { text: "Chiên ngập dầu lửa vừa 8–10 phút đến khi cá vàng giòn rụm có thể ăn cả xương.", voiceText: "Bước 2. Chiên cá suối vàng giòn 10 phút.", timerSeconds: 600 },
      { text: "Cuốn cá nóng cùng rau rừng, bánh tráng và chấm mắm me chua cay.", voiceText: "Bước 3. Cuốn cá suối với rau rừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi bơ Đà Lạt tôm luộc", category: "Gỏi/Cuốn", emoji: "🥑", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bơ sáp Đà Lạt chín tới cắt khối", amount: 2, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Tôm tươi luộc bóc vỏ", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua bi, xà lách & dầu giấm chanh leo", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc nhanh tôm với chút gừng rồi ngâm nước lạnh cho giòn ngọt.", voiceText: "Bước 1. Luộc tôm và ngâm nước lạnh.", timerSeconds: 300 },
      { text: "Pha xốt chanh leo với dầu ô liu, chút mật ong và muối tiêu.", voiceText: "Bước 2. Pha xốt chanh leo chua thanh.", timerSeconds: 120 },
      { text: "Trộn nhẹ xà lách, cà chua bi, bơ sáp và tôm rồi rưới xốt ngay trước khi ăn.", voiceText: "Bước 3. Trộn nhẹ gỏi bơ và rưới xốt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Atiso hầm giò heo Đà Lạt", category: "Canh", emoji: "🍲", cookTime: 70, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 145000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông atiso tươi chẻ tư bỏ nhụy", amount: 2, unit: "bông", aisle: "Rau củ & Nấm" },
      { name: "Giò heo khoanh sạch", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt & hành ngò", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch giò heo, đổ nước ninh lửa nhỏ 40 phút và vớt bọt.", voiceText: "Bước 1. Ninh giò heo trong 40 phút.", timerSeconds: 2400 },
      { text: "Cho bông atiso và cà rốt vào hầm thêm 20 phút cho nước ngọt thanh mát.", voiceText: "Bước 2. Hầm bông atiso và cà rốt 20 phút.", timerSeconds: 1200 },
      { text: "Nêm nhẹ gia vị, rắc hành ngò và tiêu xay rồi múc nóng.", voiceText: "Bước 3. Nêm nếm và múc canh ra tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lẩu gà lá é Đà Lạt", category: "Canh", emoji: "🍲", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 165000, calories: 360, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá é tươi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm bào ngư, măng tươi & ớt xiêm xanh", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi ăn kèm", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Giã dập ớt xiêm xanh với chút lá é, sả và tỏi để tạo mùi thơm đặc trưng.", voiceText: "Bước 1. Giã ớt xiêm xanh với lá é và sả.", timerSeconds: 180 },
      { text: "Xào săn gà rồi đổ nước nấu cùng măng tươi 25 phút cho nước ngọt đậm.", voiceText: "Bước 2. Nấu nước lẩu gà với măng tươi.", timerSeconds: 1500 },
      { text: "Thả nấm bào ngư và lá é tươi vào ngay khi ăn kèm bún tươi.", voiceText: "Bước 3. Nhúng lá é và nấm ăn nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Măng rừng xào nấm chay", category: "Chay", emoji: "🍄", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 65000, calories: 165, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Măng rừng luộc kỹ xé sợi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm hương tươi & nấm đùi gà", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô & nước tương", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, cho nấm đùi gà và nấm hương vào xào lửa lớn 4 phút.", voiceText: "Bước 1. Xào thơm các loại nấm.", timerSeconds: 240 },
      { text: "Cho măng rừng vào đảo chung 5 phút, nêm nước tương, hạt nêm chay và chút tiêu.", voiceText: "Bước 2. Đảo măng rừng thấm gia vị.", timerSeconds: 300 },
      { text: "Tắt bếp dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành món măng xào nấm.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Cá lóc nướng trui", category: "Chiên/Nướng", emoji: "🐟", cookTime: 40, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 310, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc đồng nguyên con làm sạch", amount: 900, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ hành & đậu phộng rang giã dập", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng, bún tươi & rau sống", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xiên cây tre dọc thân cá lóc, nướng đều đến khi lớp vảy cháy đen tỏa mùi thơm.", voiceText: "Bước 1. Nướng cá lóc chín đều hai mặt.", timerSeconds: 1800 },
      { text: "Cạo sạch lớp vỏ cháy bên ngoài để lộ thớ thịt cá trắng ngọt bốc khói.", voiceText: "Bước 2. Cạo sạch lớp vỏ cháy bên ngoài.", timerSeconds: 240 },
      { text: "Rưới mỡ hành, rắc đậu phộng rang rồi cuốn bánh tráng ăn kèm rau sống và mắm nêm.", voiceText: "Bước 3. Rưới mỡ hành và cuốn bánh tráng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lẩu cá kèo lá giang", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 255, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá kèo tươi sống", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá giang tươi vò nhẹ", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau đắng, rau muống bào & bún tươi", amount: 450, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch nhớt cá kèo bằng muối và chanh rồi để ráo.", voiceText: "Bước 1. Rửa sạch nhớt cá kèo.", timerSeconds: 300 },
      { text: "Đun sôi nước với sả đập dập và cà chua, thả lá giang vò nhẹ vào nấu cho ra vị chua thanh.", voiceText: "Bước 2. Nấu nước lẩu lá giang chua thanh.", timerSeconds: 600 },
      { text: "Khi ăn thả cá kèo vào nấu chín khoảng 4 phút, nhúng rau đắng và ăn kèm bún.", voiceText: "Bước 3. Thả cá kèo và nhúng rau ăn nóng.", timerSeconds: 240 }
    ]
  },
  {
    title: "Bánh xèo miền Tây", category: "Chiên/Nướng", emoji: "🥞", cookTime: 40, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 125000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bột gạo pha nước cốt dừa & bột nghệ", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi, thịt ba chỉ & củ sắn thái sợi", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu xanh hấp chín & giá đỗ", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau rừng, cải xanh, lá cách", amount: 300, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Khuấy bột gạo với nước cốt dừa, chút bia, bột nghệ và hành lá để nghỉ 15 phút.", voiceText: "Bước 1. Pha bột bánh xèo miền Tây.", timerSeconds: 900 },
      { text: "Xào sơ tôm thịt, đổ bột tráng mỏng chảo lớn, rắc đậu xanh, củ sắn, giá đỗ rồi chiên giòn vành.", voiceText: "Bước 2. Tráng bánh lớn giòn vành.", timerSeconds: 1080 },
      { text: "Gập đôi bánh xèo nóng giòn, cuốn cải xanh rau rừng chấm nước mắm chua ngọt.", voiceText: "Bước 3. Cuốn bánh xèo cùng rau rừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá tai tượng chiên xù", category: "Chiên/Nướng", emoji: "🐟", cookTime: 35, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 165000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá tai tượng nguyên con giữ vảy", amount: 1, unit: "kg", aisle: "Thịt & Cá" },
      { name: "Mỡ hành & đậu phộng rang", amount: 70, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng, bún tươi, khế, chuối chát & rau sống", amount: 450, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Làm sạch mang và ruột cá tai tượng nhưng giữ nguyên vảy, thấm thật khô nước.", voiceText: "Bước 1. Làm sạch và thấm khô cá.", timerSeconds: 360 },
      { text: "Chiên ngập dầu lửa vừa 15–18 phút cho vảy xù giòn vàng đều hai mặt.", voiceText: "Bước 2. Chiên cá ngập dầu cho vảy xù giòn.", timerSeconds: 1080 },
      { text: "Dựng đứng cá trên đĩa, rưới mỡ hành đậu phộng, cuốn cùng bánh tráng bún và chấm mắm nêm.", voiceText: "Bước 3. Trình bày cá tai tượng chiên xù.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lẩu cá linh bông điên điển", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá linh tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông điên điển & bông súng", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om & tỏi phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun nước lọc me chua thanh với cà chua bổ múi cau, nêm nước mắm đường vừa miệng.", voiceText: "Bước 1. Nấu nước lẩu me chua thanh.", timerSeconds: 480 },
      { text: "Rắc tỏi phi và ngò om lên mặt nồi lẩu cho dậy mùi thơm.", voiceText: "Bước 2. Thêm tỏi phi và ngò om.", timerSeconds: 120 },
      { text: "Khi ăn thả cá linh và nhúng bông điên điển, bông súng giòn ngọt.", voiceText: "Bước 3. Thả cá linh và bông điên điển.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tép đồng rang dừa", category: "Xào", emoji: "🍤", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 88000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tép đồng (tép bạc) tươi", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cơm dừa rám cắt lát mỏng", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt dừa, hành lá, nước mắm & đường", amount: 100, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch tép cắt bớt râu, ướp chút đường và nước mắm 10 phút.", voiceText: "Bước 1. Ướp tép đồng 10 phút.", timerSeconds: 600 },
      { text: "Xào săn tép với cơm dừa thái lát và chút tỏi phi trên lửa vừa.", voiceText: "Bước 2. Rang tép cùng cơm dừa.", timerSeconds: 420 },
      { text: "Đổ nước cốt dừa vào rim đến khi kẹo bóng vàng đẹp, thêm hành lá rồi tắt bếp.", voiceText: "Bước 3. Rim bóng với nước cốt dừa.", timerSeconds: 360 }
    ]
  },
  {
    title: "Ốc bươu nướng tiêu xanh", category: "Chiên/Nướng", emoji: "🐚", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 98000, calories: 210, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Ốc bươu tươi ngâm sạch", amount: 1, unit: "kg", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh & tiêu đen giã dập", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường, tỏi ớt & sả cây", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc sơ ốc bươu với sả đập dập khoảng 5 phút cho hé miệng rồi vớt ra.", voiceText: "Bước 1. Luộc sơ ốc bươu với sả.", timerSeconds: 300 },
      { text: "Pha hỗn hợp nước mắm, tiêu xanh, tiêu đen, đường, tỏi ớt rồi rưới vào từng miệng ốc.", voiceText: "Bước 2. Rưới nước mắm tiêu xanh vào ốc.", timerSeconds: 300 },
      { text: "Nướng ốc 8–10 phút đến khi nước bên trong sôi sục thơm nồng.", voiceText: "Bước 3. Nướng ốc sôi thơm mùi tiêu.", timerSeconds: 600 }
    ]
  },
  {
    title: "Lươn um lá nhàu", category: "Kho", emoji: "🍲", cookTime: 40, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 130000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lươn đồng làm sạch cắt khúc", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá nhàu non thái nhỏ", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt dừa & sả băm nghệ", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp lươn với sả băm, nghệ, nước mắm và đường 15 phút.", voiceText: "Bước 1. Ướp lươn với sả nghệ.", timerSeconds: 900 },
      { text: "Lót lá nhàu dưới đáy nồi, xếp lươn lên rồi đổ nước cốt dừa dảo um lửa nhỏ 20 phút.", voiceText: "Bước 2. Um lươn với lá nhàu và nước dừa.", timerSeconds: 1200 },
      { text: "Thêm nước cốt dừa đặc nấu thêm 3 phút cho béo thơm rồi tắt bếp.", voiceText: "Bước 3. Thêm nước cốt dừa đặc.", timerSeconds: 180 }
    ]
  },
  {
    title: "Canh chua cá hú bắp chuối", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 245, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá hú cắt khoanh", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bắp chuối bào & giá đỗ", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om & tỏi phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me, thả cá hú vào nấu 10 phút và vớt sạch bọt.", voiceText: "Bước 1. Nấu cá hú trong nước me.", timerSeconds: 600 },
      { text: "Thả cà chua, bắp chuối bào và giá đỗ vào nấu thêm 3 phút cho vừa chín.", voiceText: "Bước 2. Thả bắp chuối và giá đỗ.", timerSeconds: 180 },
      { text: "Nêm chua ngọt, rắc ngò om, ớt và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Rắc ngò om và tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún kèn Phú Quốc", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 430, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Phi lê cá nhồng hoặc cá lóc", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước cốt dừa & bột ngũ vị hương / cà ri", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Bún tươi, đu đủ bào & rau thơm", amount: 600, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín cá, gỡ thịt rồi xào tơi với sả ớt băm, ngũ vị hương và chút bột cà ri.", voiceText: "Bước 1. Luộc cá và xào tơi với sả ớt.", timerSeconds: 720 },
      { text: "Cho nước luộc cá và nước cốt dừa vào nấu sôi lăn tăn cho sánh béo vàng đẹp.", voiceText: "Bước 2. Nấu nước lèo kèn béo thơm.", timerSeconds: 600 },
      { text: "Trụng bún tươi, thêm đu đủ bào rau thơm rồi chan nước kèn nóng.", voiceText: "Bước 3. Chan nước kèn nóng lên tô bún.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi bồn bồn tôm thịt", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 120000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bồn bồn tươi hoặc muối chua xé sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm luộc & thịt ba chỉ luộc", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt, rau răm, đậu phộng rang", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch bồn bồn, vắt nhẹ cho ráo nước.", voiceText: "Bước 1. Rửa sạch và vắt ráo bồn bồn.", timerSeconds: 180 },
      { text: "Pha nước trộn gỏi chua ngọt hài hòa từ nước mắm, đường, chanh và tỏi ớt.", voiceText: "Bước 2. Pha nước trộn gỏi chua ngọt.", timerSeconds: 180 },
      { text: "Trộn đều bồn bồn, tôm thịt, cà rốt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi bồn bồn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè chuối chưng nước cốt dừa", category: "Tráng miệng", emoji: "🍨", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 45000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chuối sứ chín cắt khoanh", amount: 6, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt dừa & bột báng", amount: 350, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu phộng rang & chút đường muối", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp chuối với chút đường và muối 10 phút cho chắc trái.", voiceText: "Bước 1. Ướp chuối với đường muối.", timerSeconds: 600 },
      { text: "Ngâm nở bột báng, nấu chín trong suốt rồi đổ nước cốt dừa và chuối vào đun lửa nhỏ 10 phút.", voiceText: "Bước 2. Nấu chuối với bột báng và nước cốt dừa.", timerSeconds: 600 },
      { text: "Múc ra chén rắc đậu phộng rang vàng thơm.", voiceText: "Bước 3. Rắc đậu phộng rang lên chén chè.", timerSeconds: 0 }
    ]
  }
]);
