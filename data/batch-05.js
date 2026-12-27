// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 5/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Bánh chưng rán giòn Hà Nội", category: "Chiên/Nướng", emoji: "🟩", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 65000, calories: 460, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bánh chưng truyền thống cắt miếng", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dưa hành muối chua", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu ăn & nước tương ớt", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cắt bánh chưng thành miếng vuông hoặc tam giác dày khoảng 2 cm.", voiceText: "Bước 1. Cắt bánh chưng thành miếng vừa ăn.", timerSeconds: 180 },
      { text: "Rán bánh trên chảo chống dính với ít dầu lửa vừa 12 phút, trở đều đến khi vỏ ngoài vàng giòn rụm.", voiceText: "Bước 2. Rán bánh chưng vàng giòn hai mặt.", timerSeconds: 720 },
      { text: "Thấm bớt dầu, dọn nóng ăn kèm dưa hành muối giòn và nước tương ớt.", voiceText: "Bước 3. Dọn kèm dưa hành muối chua.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả cá thác lác thì là Hà Nội", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thác lác tươi", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thì là & hành lá băm nhỏ", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, tiêu xay & dầu ăn", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Quết chả cá thác lác với thì là, hành lá băm, nước mắm và tiêu xay khoảng 5 phút cho dai mịn.", voiceText: "Bước 1. Quết dai chả cá với thì là.", timerSeconds: 300 },
      { text: "Nặn thành từng miếng tròn dẹt vừa ăn.", voiceText: "Bước 2. Nặn chả cá tròn dẹt.", timerSeconds: 180 },
      { text: "Rán vàng đều hai mặt trong 10 phút rồi dùng nóng kèm cơm hoặc bún.", voiceText: "Bước 3. Rán vàng chả cá trong 10 phút.", timerSeconds: 600 }
    ]
  },
  {
    title: "Bún ngan măng tiết Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 60, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 430, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ngan làm sạch", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng khô ngâm luộc kỹ & tiết luộc", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bún tươi, gừng nướng & hành mùi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc chín ngan với gừng và hành nướng trong 35 phút rồi vớt ra chặt hoặc lọc thịt.", voiceText: "Bước 1. Luộc ngan lấy nước dùng ngọt.", timerSeconds: 2100 },
      { text: "Xào sơ măng khô với hành tím rồi trút vào nồi nước dùng cùng tiết luộc nấu 15 phút.", voiceText: "Bước 2. Nấu măng khô và tiết trong nước dùng.", timerSeconds: 900 },
      { text: "Trụng bún, xếp thịt ngan, măng tiết rồi chan nước dùng nóng ăn kèm măng ớt.", voiceText: "Bước 3. Chan nước dùng nóng vào tô bún ngan.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh bầu nấu cua đồng miền Bắc", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 72000, calories: 130, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cua đồng xay lọc nước", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Quả bầu non gọt vỏ thái sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá & thì là", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun nước lọc cua lửa vừa với chút muối đến khi gạch cua đóng tảng nổi lên.", voiceText: "Bước 1. Nấu nước cua cho gạch đóng tảng.", timerSeconds: 480 },
      { text: "Thả bầu thái sợi vào nấu thêm 4 phút cho chín mềm ngọt mát.", voiceText: "Bước 2. Nấu bầu chín ngọt.", timerSeconds: 240 },
      { text: "Thêm hành lá và thì là rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm hành thì là và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ốc om chuối đậu miền Bắc", category: "Canh", emoji: "🐚", cookTime: 45, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 135000, calories: 360, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ốc bươu / ốc nhồi", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chuối xanh tước vỏ & đậu phụ chiên", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt ba chỉ, mẻ, nghệ, tía tô & lá lốt", amount: 250, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Chần sơ chuối xanh với nghệ, xào săn thịt ba chỉ và ốc với mẻ lọc.", voiceText: "Bước 1. Sơ chế chuối xanh và xào săn ốc.", timerSeconds: 600 },
      { text: "Đổ nước xâm xấp om chuối xanh và đậu phụ chiên lửa nhỏ 20 phút cho sánh bùi.", voiceText: "Bước 2. Om chuối đậu lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Cho ốc trở lại nấu 2 phút, thả lá lốt và tía tô thái nhỏ rồi tắt bếp.", voiceText: "Bước 3. Thêm lá lốt tía tô và hoàn thành.", timerSeconds: 120 }
    ]
  },
  {
    title: "Gà hấp lá chanh muối hột", category: "Gia đình", emoji: "🍗", cookTime: 40, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 155000, calories: 350, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta nguyên con (hoặc nửa con)", amount: 1, unit: "kg", aisle: "Thịt & Cá" },
      { name: "Muối hột rang & sả cây đập dập", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Lá chanh tươi & gừng", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Lót muối hột dưới đáy nồi dày, xếp sả cây, gừng và lá chanh lên trên.", voiceText: "Bước 1. Lót muối hột, sả và lá chanh.", timerSeconds: 240 },
      { text: "Đặt gà đã lau khô lên lớp sả lá chanh, đậy kín nắp hấp lửa nhỏ 30 phút không đổ nước.", voiceText: "Bước 2. Hấp muối kín nắp trong 30 phút.", timerSeconds: 1800 },
      { text: "Để nguội bớt rồi chặt miếng, da gà vàng giòn thịt ngọt đậm.", voiceText: "Bước 3. Chặt miếng và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt chân giò luộc chấm mắm tép", category: "Gia đình", emoji: "🥩", cookTime: 45, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 115000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt chân giò heo rút xương bó chặt", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng, hành tím & chút muối", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mắm tép, chanh, tỏi ớt & rau sống", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bó chặt thịt chân giò bằng chỉ, chần sơ nước sôi rồi luộc lửa nhỏ với gừng hành 35 phút.", voiceText: "Bước 1. Luộc chín thịt chân giò 35 phút.", timerSeconds: 2100 },
      { text: "Vớt thịt ngâm nước đá lạnh 10 phút cho bì giòn và không thâm.", voiceText: "Bước 2. Ngâm nước đá cho thịt giòn.", timerSeconds: 600 },
      { text: "Thái lát mỏng, dọn kèm rau sống và mắm tép pha chanh tỏi ớt.", voiceText: "Bước 3. Thái lát và chấm mắm tép.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá diếc kho tương bần", category: "Kho", emoji: "🐟", cookTime: 55, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 92000, calories: 295, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá diếc tươi làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tương bần truyền thống", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt ba chỉ, riềng lát & gừng", amount: 180, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Lót đáy nồi bằng riềng lát và gừng, xếp thịt ba chỉ và cá diếc lên trên.", voiceText: "Bước 1. Lót riềng gừng và xếp cá diếc.", timerSeconds: 240 },
      { text: "Rưới tương bần, chút nước hàng và nước sôi xâm xấp, kho lửa nhỏ 40 phút cho mềm xương.", voiceText: "Bước 2. Kho cá với tương bần 40 phút.", timerSeconds: 2400 },
      { text: "Nước kho cạn sệt thơm nồng thì tắt bếp dùng với cơm nóng.", voiceText: "Bước 3. Hoàn thành cá diếc kho tương bần.", timerSeconds: 0 }
    ]
  },
  {
    title: "Nộm sứa dưa chuột cà rốt", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 95000, calories: 165, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sứa biển ăn liền rửa sạch", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa chuột & cà rốt bào sợi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau kinh giới, húng láng & lạc rang", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xả sạch sứa với nước nguội, chần nhanh qua nước ấm rồi vắt ráo để giòn.", voiceText: "Bước 1. Sơ chế sạch và để ráo sứa.", timerSeconds: 240 },
      { text: "Pha nước trộn nộm chua ngọt hài hòa từ nước mắm, đường, chanh và tỏi ớt.", voiceText: "Bước 2. Pha nước trộn nộm chua ngọt.", timerSeconds: 120 },
      { text: "Trộn đều sứa, dưa chuột, cà rốt, rau thơm và rắc lạc rang ngay trước khi ăn.", voiceText: "Bước 3. Trộn đều nộm sứa giòn mát.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh măng khô hầm móng giò", category: "Canh", emoji: "🍲", cookTime: 75, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 145000, calories: 410, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Móng giò heo chặt khoanh", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng khô ngâm nở luộc kỹ", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, rau mùi & tiêu xay", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch móng giò rồi hầm lửa nhỏ 40 phút cho mềm nhừ và nước dùng ngọt.", voiceText: "Bước 1. Hầm mềm móng giò 40 phút.", timerSeconds: 2400 },
      { text: "Xào sơ măng khô với hành tím và chút nước mắm rồi trút vào nồi hầm thêm 20 phút.", voiceText: "Bước 2. Hầm măng khô với móng giò 20 phút.", timerSeconds: 1200 },
      { text: "Nêm vừa miệng, thêm hành lá và rau mùi rồi múc nóng.", voiceText: "Bước 3. Thêm hành mùi và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu phụ non sốt nấm hương chay", category: "Chay", emoji: "🍄", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 52000, calories: 160, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ non cắt miếng", amount: 2, unit: "hộp", aisle: "Rau củ & Nấm" },
      { name: "Nấm hương tươi & cà rốt cắt hạt lựu", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu hào chay & bột năng", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trụng nhẹ đậu phụ non qua nước ấm có chút muối rồi xếp ra đĩa.", voiceText: "Bước 1. Trụng nhẹ đậu phụ non.", timerSeconds: 120 },
      { text: "Xào thơm nấm hương và cà rốt với nước tương, dầu hào chay và chút nước lọc.", voiceText: "Bước 2. Nấu xốt nấm hương đậm vị.", timerSeconds: 300 },
      { text: "Xuống ít bột năng tạo độ sánh mượt rồi rưới nóng lên đĩa đậu phụ non.", voiceText: "Bước 3. Rưới xốt nấm nóng lên đậu phụ.", timerSeconds: 60 }
    ]
  },
  {
    title: "Xôi lạc (đậu phộng) vừng đen", category: "Chay", emoji: "🍚", cookTime: 50, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 45000, calories: 360, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Gạo nếp cái hoa vàng ngâm 4 giờ", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Lạc nhân (đậu phộng) luộc sơ", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Vừng đen rang giã với muối đường", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn đều gạo nếp đã ráo nước với lạc nhân và chút muối.", voiceText: "Bước 1. Trộn gạo nếp với lạc nhân.", timerSeconds: 180 },
      { text: "Đồ xôi cách thủy 30–35 phút đến khi hạt nếp chín dẻo và lạc mềm bùi.", voiceText: "Bước 2. Đồ xôi lạc trong 35 phút.", timerSeconds: 2100 },
      { text: "Xới tơi xôi ra đĩa, rắc muối vừng đen thơm lừng.", voiceText: "Bước 3. Rắc muối vừng đen thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bánh canh hẹ Phú Yên", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 380, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thu/cá mối Phú Yên", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi bánh canh bột gạo nhỏ", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hẹ lá tươi cắt thật nhỏ", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh xương cá lấy nước dùng ngọt thanh 25 phút rồi lọc trong.", voiceText: "Bước 1. Ninh nước dùng cá ngọt thanh.", timerSeconds: 1500 },
      { text: "Thả sợi bánh canh và chả cá thái lát vào nấu chín nổi lên.", voiceText: "Bước 2. Nấu bánh canh và chả cá.", timerSeconds: 420 },
      { text: "Múc ra tô, phủ đầy lá hẹ cắt nhỏ lên trên rồi dùng nóng.", voiceText: "Bước 3. Phủ lá hẹ xanh lên tô bánh canh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mắt cá ngừ đại dương tiềm thuốc bắc", category: "Canh", emoji: "🐟", cookTime: 45, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 165000, calories: 310, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Mắt cá ngừ đại dương làm sạch", amount: 2, unit: "cái", aisle: "Thịt & Cá" },
      { name: "Gói gia vị thuốc bắc (táo tàu, kỷ tử, đẳng sâm)", amount: 1, unit: "gói", aisle: "Gia vị & Đồ khô" },
      { name: "Sả, gừng, ớt hiểm & rau tía tô", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch mắt cá ngừ với muối gừng rượu cho hết tanh, chần sơ nước sôi.", voiceText: "Bước 1. Sơ chế sạch mắt cá ngừ.", timerSeconds: 360 },
      { text: "Xếp mắt cá vào thố đất cùng gói thuốc bắc, sả, gừng và ớt hiểm, đổ nước xâm xấp.", voiceText: "Bước 2. Xếp nguyên liệu vào thố đất.", timerSeconds: 240 },
      { text: "Hầm cách thủy 30 phút cho mềm béo thơm nồng, thêm tía tô khi ăn nóng.", voiceText: "Bước 3. Hầm cách thủy 30 phút.", timerSeconds: 1800 }
    ]
  },
  {
    title: "Gỏi cá mai Ninh Thuận", category: "Gỏi/Cuốn", emoji: "🐟", cookTime: 25, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 230, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá mai tươi rút xương", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tây, rau răm, đậu phộng rang & thính", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt chanh, tỏi ớt & nước chấm me đậu phộng", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bóp tái thịt cá mai với nước cốt chanh 10 phút rồi vắt nhẹ cho ráo.", voiceText: "Bước 1. Tái chanh thịt cá mai.", timerSeconds: 600 },
      { text: "Trộn cá với hành tây, rau răm, thính gạo rang và ớt thái sợi.", voiceText: "Bước 2. Trộn cá với thính và rau thơm.", timerSeconds: 180 },
      { text: "Rắc đậu phộng rang giã dập, cuốn bánh tráng chấm xốt me đậu phộng.", voiceText: "Bước 3. Cuốn bánh tráng thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún sứa Nha Trang", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 125000, calories: 330, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Sứa biển tươi giòn làm sạch", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chả cá thu Nha Trang", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, cà chua, dứa & hành lá", amount: 650, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước dùng từ cá biển hoặc xương heo với dứa và cà chua trong 25 phút.", voiceText: "Bước 1. Nấu nước dùng thanh ngọt.", timerSeconds: 1500 },
      { text: "Thả chả cá thái lát vào nấu nóng 5 phút.", voiceText: "Bước 2. Nấu nóng chả cá.", timerSeconds: 300 },
      { text: "Trụng bún, xếp sứa giòn và chả cá, chan nước dùng nóng ăn kèm rau sống.", voiceText: "Bước 3. Chan nước dùng nóng lên sứa và bún.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm gà xối mỡ Phan Rang", category: "Chiên/Nướng", emoji: "🍗", cookTime: 45, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 540, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi gà góc tư", amount: 3, unit: "cái", aisle: "Thịt & Cá" },
      { name: "Gạo dẻo nấu nước luộc gà", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Dưa leo, cà chua, rau răm & nước mắm gừng", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc sơ đùi gà 15 phút với gừng hành rồi vớt để thật ráo da.", voiceText: "Bước 1. Luộc sơ đùi gà và để ráo.", timerSeconds: 900 },
      { text: "Chiên gà ngập dầu hoặc xối mỡ nóng liên tục đến khi lớp da giòn rụm vàng ruộm.", voiceText: "Bước 2. Xối mỡ cho da gà giòn rụm.", timerSeconds: 720 },
      { text: "Dọn gà cùng cơm nấu nước gà, dưa leo cà chua và nước mắm tỏi ớt gừng.", voiceText: "Bước 3. Trình bày đĩa cơm gà xối mỡ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá hố chiên sả ớt miền Trung", category: "Chiên/Nướng", emoji: "🐟", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 92000, calories: 280, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá hố tươi cắt khúc", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm & ớt hiểm băm", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nghệ bột, muối & dầu ăn", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Khứa nhẹ thân cá, ướp muối, bột nghệ, sả băm và ớt trong 15 phút.", voiceText: "Bước 1. Ướp cá hố với sả ớt nghệ.", timerSeconds: 900 },
      { text: "Chiên cá trên lửa vừa 8–10 phút đến khi vàng giòn hai mặt.", voiceText: "Bước 2. Chiên cá hố vàng giòn.", timerSeconds: 600 },
      { text: "Dọn nóng ăn kèm cơm trắng và rau sống dưa leo.", voiceText: "Bước 3. Hoàn thành cá hố chiên sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ram bắp Quảng Ngãi", category: "Chiên/Nướng", emoji: "🥢", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 58000, calories: 320, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp nếp non bào mỏng", amount: 3, unit: "bắp", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, hành tím & tiêu xay", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bánh tráng gạo mỏng", amount: 1, unit: "xấp", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn bắp bào với hành tím, hành lá băm, chút hạt nêm chay và tiêu xay.", voiceText: "Bước 1. Trộn nhân bắp nếp non.", timerSeconds: 240 },
      { text: "Cuốn chặt từng cuốn ram nhỏ gọn bằng bánh tráng mỏng.", voiceText: "Bước 2. Cuốn ram bắp gọn tay.", timerSeconds: 600 },
      { text: "Chiên ngập dầu lửa vừa 10 phút cho vàng giòn rụm, ăn kèm rau sống và nước chấm chua ngọt.", voiceText: "Bước 3. Chiên giòn ram bắp 10 phút.", timerSeconds: 600 }
    ]
  },
  {
    title: "Canh rau tập tàng nấu tôm", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 68000, calories: 120, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau tập tàng (mồng tơi, rau dền, rau đay, cải)", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm tươi bóc vỏ băm sơ", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím & nước mắm ngon", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn tôm tươi với chút nước mắm.", voiceText: "Bước 1. Xào thơm tôm tươi.", timerSeconds: 180 },
      { text: "Đổ nước đun sôi, thả các loại rau tập tàng vào nấu 3–4 phút cho mềm xanh.", voiceText: "Bước 2. Nấu rau tập tàng chín xanh.", timerSeconds: 240 },
      { text: "Nêm vừa miệng rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành nồi canh mát lành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt luộc mắm nêm Đà Nẵng", category: "Gỏi/Cuốn", emoji: "🥩", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 380, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo hoặc nạc vai", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mắm nêm pha dứa băm, tỏi ớt & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng, bún tươi, chuối chát, khế & rau sống", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín thịt heo với hành tím gừng khoảng 25 phút rồi thái lát mỏng.", voiceText: "Bước 1. Luộc và thái lát mỏng thịt heo.", timerSeconds: 1500 },
      { text: "Pha mắm nêm với dứa băm nhuyễn, đường, chanh và tỏi ớt cay thơm.", voiceText: "Bước 2. Pha chén mắm nêm dứa băm.", timerSeconds: 180 },
      { text: "Cuốn bánh tráng cùng rau sống, bún, thịt luộc và chấm mắm nêm.", voiceText: "Bước 3. Cuốn bánh tráng chấm mắm nêm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mực nhồi thịt sốt cà miền Trung", category: "Kho", emoji: "🦑", cookTime: 35, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 155000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mực ống tươi nguyên con làm sạch", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt heo bằm, mộc nhĩ & bún tàu", amount: 220, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín & hành lá", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trộn thịt bằm với mộc nhĩ, bún tàu cắt nhỏ, đầu mực băm và gia vị rồi nhồi vào thân mực.", voiceText: "Bước 1. Nhồi thịt vào thân mực ống.", timerSeconds: 480 },
      { text: "Hấp sơ mực 8 phút cho định hình rồi chiên vàng nhẹ.", voiceText: "Bước 2. Hấp và chiên sơ mực nhồi thịt.", timerSeconds: 600 },
      { text: "Nấu xốt cà chua sánh đỏ, cho mực vào rim 5 phút rồi cắt khoanh dọn nóng.", voiceText: "Bước 3. Rim mực trong xốt cà chua.", timerSeconds: 300 }
    ]
  },
  {
    title: "Đậu hũ chiên sả ớt Quảng Nam", category: "Chay", emoji: "🌶️", cookTime: 20, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 38000, calories: 225, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ trắng cắt miếng", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt hiểm băm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Muối, hạt nêm chay & tiêu", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp nhẹ mặt đậu hũ với chút muối, hạt nêm chay rồi chiên vàng giòn.", voiceText: "Bước 1. Chiên vàng giòn đậu hũ.", timerSeconds: 480 },
      { text: "Phi thơm sả ớt băm trên chảo nóng rồi cho đậu hũ vào xóc đều.", voiceText: "Bước 2. Xóc đậu hũ với sả ớt thơm.", timerSeconds: 240 },
      { text: "Dọn nóng ăn kèm cơm trắng rất đưa cơm.", voiceText: "Bước 3. Hoàn thành đậu hũ chiên sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè kê Huế", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 45000, calories: 240, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Hạt kê vàng ngâm nở", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh cà vỏ & đường trắng", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng mè nướng ăn kèm", amount: 2, unit: "cái", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh mềm hạt kê với nước và lá dứa khoảng 25 phút, khuấy nhẹ tránh khét đáy.", voiceText: "Bước 1. Ninh mềm hạt kê 25 phút.", timerSeconds: 1500 },
      { text: "Cho đậu xanh hấp chín và đường vào khuấy đều cho sánh mịn.", voiceText: "Bước 2. Trộn đậu xanh và đường vào chè kê.", timerSeconds: 360 },
      { text: "Múc ra chén dùng nóng xúc kèm bánh tráng mè nướng giòn.", voiceText: "Bước 3. Xúc chè kê cùng bánh tráng nướng.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Lẩu bò nhúng dấm Sài Gòn", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 195000, calories: 380, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Thịt bắp bò hoặc thăn bò thái mỏng", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi, giấm gạo, sả & hành tây", amount: 600, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng, bún tươi, chuối chát, khế & mắm nêm", amount: 450, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm sả băm và hành tây, đổ nước dừa tươi và giấm gạo nấu sôi chua thanh.", voiceText: "Bước 1. Nấu nước lẩu bò nhúng dấm.", timerSeconds: 600 },
      { text: "Bày thịt bò thái mỏng, đĩa rau sống, khế, chuối chát và bún tươi xung quanh.", voiceText: "Bước 2. Bày thịt bò và rau cuốn.", timerSeconds: 240 },
      { text: "Nhúng bò chín tái trong nồi lẩu sôi, cuốn bánh tráng chấm mắm nêm.", voiceText: "Bước 3. Nhúng bò và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh tráng phơi sương cuốn thịt heo", category: "Gỏi/Cuốn", emoji: "🌯", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 390, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ hoặc chân giò luộc", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng phơi sương Trảng Bàng", amount: 1, unit: "xấp", aisle: "Gia vị & Đồ khô" },
      { name: "Rau rừng, dưa leo, giá đỗ & mắm nêm", amount: 350, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín thịt heo với hành gừng 25 phút rồi thái lát thật mỏng.", voiceText: "Bước 1. Luộc và thái lát mỏng thịt heo.", timerSeconds: 1500 },
      { text: "Pha mắm nêm đậm vị với dứa băm, đường, chanh và tỏi ớt.", voiceText: "Bước 2. Pha nước chấm mắm nêm.", timerSeconds: 180 },
      { text: "Cuốn bánh tráng phơi sương cùng rau rừng, dưa leo và thịt luộc.", voiceText: "Bước 3. Cuốn bánh tráng phơi sương.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà nấu nấm đông cô Sài Gòn", category: "Canh", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 135000, calories: 330, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nấm đông cô tươi & cà rốt tỉa hoa", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, ngò rí & tiêu xay", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp gà với chút nước mắm, tiêu và hành tím băm 15 phút rồi xào săn.", voiceText: "Bước 1. Ướp và xào săn thịt gà.", timerSeconds: 900 },
      { text: "Đổ nước đun sôi nấu mềm gà 20 phút, thả nấm đông cô và cà rốt nấu thêm 10 phút.", voiceText: "Bước 2. Nấu gà với nấm đông cô và cà rốt.", timerSeconds: 1800 },
      { text: "Nêm vừa miệng, thêm hành ngò và dùng nóng cùng cơm hoặc bánh mì.", voiceText: "Bước 3. Hoàn thành gà nấu nấm đông cô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá chẽm sốt chua ngọt Sài Gòn", category: "Chiên/Nướng", emoji: "🐟", cookTime: 35, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 175000, calories: 360, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Phi lê cá chẽm (hoặc nguyên con)", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa, cà chua, ớt chuông & hành tây", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tương cà, giấm, đường & bột năng", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áo lớp bột mỏng lên cá chẽm rồi chiên vàng giòn hai mặt, xếp ra đĩa.", voiceText: "Bước 1. Chiên vàng giòn cá chẽm.", timerSeconds: 600 },
      { text: "Xào rau củ với tương cà, giấm đường và nước dùng, xuống bột năng cho sánh mượt.", voiceText: "Bước 2. Nấu xốt chua ngọt sánh mượt.", timerSeconds: 360 },
      { text: "Rưới nóng xốt chua ngọt lên cá chẽm giòn rồi dùng ngay.", voiceText: "Bước 3. Rưới xốt chua ngọt lên cá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm sú hấp bia sả", category: "Gia đình", emoji: "🦐", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 165000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm sú tươi size vừa", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bia lon & sả cây đập dập", amount: 330, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Muối tiêu chanh ớt", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xếp sả đập dập dưới đáy nồi, đặt tôm sú đã rửa sạch lên trên.", voiceText: "Bước 1. Xếp sả và tôm sú vào nồi.", timerSeconds: 180 },
      { text: "Đổ bia ngập xâm xấp, đậy kín nắp hấp lửa lớn 6–7 phút cho tôm đỏ au.", voiceText: "Bước 2. Hấp tôm với bia trong 7 phút.", timerSeconds: 420 },
      { text: "Vớt ra đĩa dùng nóng chấm muối tiêu chanh ớt.", voiceText: "Bước 3. Thưởng thức tôm hấp bia ngọt thịt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào bông thiên lý", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 138000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông thiên lý tươi nhặt sạch", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào nhanh thịt bò trên lửa lớn cho tái rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Xào bông thiên lý chín xanh rồi trộn bò lại 30 giây, tắt bếp.", voiceText: "Bước 3. Xào bông thiên lý với thịt bò.", timerSeconds: 180 }
    ]
  },
  {
    title: "Sườn ram mặn ngọt Sài Gòn", category: "Kho", emoji: "🍖", cookTime: 35, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 390, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt miếng vừa", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm, hành tím, nước mắm & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Nước dừa tươi & tiêu xay", amount: 200, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ sườn non rồi ướp với nước mắm, đường, hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp sườn non 15 phút.", timerSeconds: 900 },
      { text: "Áp chảo sơ sườn cho xém cạnh vàng rồi đổ nước dừa ram lửa nhỏ 20 phút.", voiceText: "Bước 2. Ram sườn với nước dừa 20 phút.", timerSeconds: 1200 },
      { text: "Nước ram sánh kẹo bám đều sườn thì rắc tiêu và hành lá.", voiceText: "Bước 3. Hoàn thành sườn ram mặn ngọt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh rong biển thịt bằm", category: "Canh", emoji: "🥣", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 68000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rong biển khô nấu canh ngâm nở", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo bằm", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu hũ non, gừng sợi & dầu mè", amount: 1, unit: "hộp", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím với chút dầu mè, xào săn thịt bằm với nước mắm.", voiceText: "Bước 1. Xào thơm thịt bằm.", timerSeconds: 240 },
      { text: "Đổ nước đun sôi, thả rong biển vào nấu 5 phút rồi thêm đậu hũ non cắt khối.", voiceText: "Bước 2. Nấu rong biển và đậu hũ non.", timerSeconds: 300 },
      { text: "Thêm gừng sợi, nêm vừa miệng rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Hoàn thành canh rong biển.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi gà măng cụt lái thiêu", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 35, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 165000, calories: 255, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta luộc xé phay", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng cụt xanh gọt vỏ ngâm giòn", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà rốt, rau răm, đậu phộng rang & hành phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Tách múi măng cụt xanh ngâm nước chanh đá 10 phút cho trắng giòn.", voiceText: "Bước 1. Ngâm giòn măng cụt xanh.", timerSeconds: 600 },
      { text: "Pha nước trộn gỏi chua ngọt hài hòa từ nước mắm, đường, chanh và tỏi ớt.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều gà xé, măng cụt, cà rốt, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi gà măng cụt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ ky xào thập cẩm chay", category: "Chay", emoji: "🥢", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 58000, calories: 220, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ ky tươi cắt miếng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bông cải xanh, cà rốt & nấm đông cô", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay, nước tương & hành boa-rô", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ bông cải xanh và cà rốt giữ độ giòn xanh.", voiceText: "Bước 1. Chần sơ bông cải và cà rốt.", timerSeconds: 180 },
      { text: "Phi thơm hành boa-rô, xào nấm đông cô và đậu hũ ky 3 phút.", voiceText: "Bước 2. Xào thơm đậu hũ ky và nấm.", timerSeconds: 180 },
      { text: "Trộn rau củ vào đảo đều với dầu hào chay và nước tương rồi tắt bếp.", voiceText: "Bước 3. Đảo đều và tắt bếp.", timerSeconds: 180 }
    ]
  },
  {
    title: "Cải thìa xào nấm đông cô chay", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 45000, calories: 120, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải thìa tươi chẻ đôi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô tươi cắt khứa", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay, tỏi băm & chút bột năng", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh cải thìa qua nước sôi có chút dầu ăn rồi xếp ra đĩa.", voiceText: "Bước 1. Chần nhanh cải thìa giữ màu xanh.", timerSeconds: 120 },
      { text: "Phi thơm tỏi, xào nấm đông cô với dầu hào chay và ít nước dùng.", voiceText: "Bước 2. Xào xốt nấm đông cô.", timerSeconds: 240 },
      { text: "Xuống chút bột năng sánh nhẹ rồi rưới nóng lên đĩa cải thìa.", voiceText: "Bước 3. Rưới xốt nấm lên cải thìa.", timerSeconds: 60 }
    ]
  },
  {
    title: "Chè dưỡng nhan tuyết yến", category: "Tráng miệng", emoji: "🍨", cookTime: 40, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 95000, calories: 185, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tuyết yến, nhựa đào, bồ mễ ngâm nở", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Táo đỏ, kỷ tử, long nhãn & hạt sen", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường phèn & lá dứa", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh mềm hạt sen và táo đỏ với lá dứa trong 20 phút.", voiceText: "Bước 1. Ninh mềm hạt sen và táo đỏ.", timerSeconds: 1200 },
      { text: "Thêm nhựa đào, bồ mễ, long nhãn và đường phèn nấu sôi nhẹ 10 phút.", voiceText: "Bước 2. Nấu các nguyên liệu dưỡng nhan.", timerSeconds: 600 },
      { text: "Tắt bếp rồi cho tuyết yến và kỷ tử vào, để nguội cất mát dùng lạnh.", voiceText: "Bước 3. Thêm tuyết yến và làm mát.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà nấu măng rừng Đắk Lắk", category: "Canh", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 135000, calories: 340, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng rừng tươi luộc kỹ", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả đập dập, hành tím & ngò gai", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp gà với nước mắm, hành tím và chút tiêu 15 phút rồi xào săn.", voiceText: "Bước 1. Ướp và xào săn thịt gà.", timerSeconds: 900 },
      { text: "Cho măng rừng và nước vào nấu lửa nhỏ 25 phút cho gà mềm ngọt.", voiceText: "Bước 2. Nấu gà với măng rừng 25 phút.", timerSeconds: 1500 },
      { text: "Nêm vừa miệng, thêm ngò gai và ớt hiểm rồi múc nóng.", voiceText: "Bước 3. Thêm ngò gai và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá bống suối kho tiêu rừng", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 95000, calories: 270, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá bống suối tươi làm sạch", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh & hạt mắc khén giã dập", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường thắng màu & hành tím", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá bống với nước mắm, nước màu, hành tím và tiêu rừng 15 phút.", voiceText: "Bước 1. Ướp cá bống với tiêu rừng.", timerSeconds: 900 },
      { text: "Kho cá lửa nhỏ liu riu 20 phút đến khi cá săn cứng và nước cạn sệt.", voiceText: "Bước 2. Kho cá lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Rắc thêm tiêu đen và dùng nóng với cơm trắng.", voiceText: "Bước 3. Hoàn thành cá bống kho tiêu rừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Heo rừng xào sả ớt Tây Nguyên", category: "Xào", emoji: "🥩", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 165000, calories: 360, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt heo rừng lai thái mỏng", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, nghệ tươi & ớt hiểm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tây & lá chanh thái chỉ", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt với sả, nghệ, nước mắm và tiêu 15 phút.", voiceText: "Bước 1. Ướp thịt với sả nghệ.", timerSeconds: 900 },
      { text: "Phi thơm sả ớt rồi đảo nhanh thịt trên lửa lớn 8 phút cho giòn bì mềm thịt.", voiceText: "Bước 2. Xào thịt săn thơm lửa lớn.", timerSeconds: 480 },
      { text: "Cho hành tây và lá chanh vào đảo đều 1 phút rồi tắt bếp.", voiceText: "Bước 3. Thêm lá chanh và tắt bếp.", timerSeconds: 60 }
    ]
  },
  {
    title: "Canh bí đỏ đậu phộng Tây Nguyên", category: "Chay", emoji: "🥣", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 45000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bí đỏ cắt khối vừa ăn", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu phộng tươi hoặc khô ngâm giã dập", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Ngò om, hành lá & chút muối", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh đậu phộng trong nước khoảng 15 phút cho mềm bùi.", voiceText: "Bước 1. Ninh mềm đậu phộng.", timerSeconds: 900 },
      { text: "Thả bí đỏ vào nấu thêm 12 phút cho chín ngọt thanh.", voiceText: "Bước 2. Nấu chín bí đỏ.", timerSeconds: 720 },
      { text: "Nêm vừa miệng, thêm ngò om và hành lá rồi tắt bếp.", voiceText: "Bước 3. Thêm ngò om và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bắp xào bơ hành Đà Lạt", category: "Xào", emoji: "🌽", cookTime: 15, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 42000, calories: 255, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Hạt bắp mỹ tươi tách sẵn", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bơ lạt & hành lá thái nhỏ", amount: 40, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Chút muối, đường & tương ớt", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc sơ hạt bắp 3 phút rồi vớt ráo nước.", voiceText: "Bước 1. Luộc sơ hạt bắp.", timerSeconds: 180 },
      { text: "Đun chảy bơ lạt trên chảo nóng, cho bắp vào đảo đều 4 phút với chút muối đường.", voiceText: "Bước 2. Xào bắp thơm lừng với bơ.", timerSeconds: 240 },
      { text: "Rắc hành lá thái nhỏ đảo nhanh rồi dùng nóng.", voiceText: "Bước 3. Thêm hành lá và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Xà lách trộn thịt bò áp chảo Đà Lạt", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 135000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xà lách Đà Lạt, cà chua bi & dưa leo", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu giấm chanh leo & hành tây", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áp chảo nhanh thịt bò với chút tỏi băm và tiêu đen khoảng 2 phút cho mềm ngọt.", voiceText: "Bước 1. Áp chảo nhanh thịt bò.", timerSeconds: 120 },
      { text: "Xếp xà lách, cà chua bi, dưa leo và hành tây ra đĩa.", voiceText: "Bước 2. Bày rau củ ra đĩa.", timerSeconds: 180 },
      { text: "Đặt thịt bò lên trên, rưới xốt dầu giấm chanh leo rồi trộn nhẹ khi ăn.", voiceText: "Bước 3. Rưới xốt dầu giấm và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Khoai lang mật nướng bơ Đà Lạt", category: "Tráng miệng", emoji: "🍠", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 45000, calories: 260, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Khoai lang mật Đà Lạt cỡ vừa", amount: 600, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bơ lạt & chút muối", amount: 20, unit: "g", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Rửa sạch khoai lang mật, lau khô rồi khứa nhẹ một đường dọc vỏ.", voiceText: "Bước 1. Sơ chế sạch khoai lang mật.", timerSeconds: 180 },
      { text: "Nướng ở 190°C khoảng 28–30 phút đến khi khoai chín mềm tứa mật thơm.", voiceText: "Bước 2. Nướng khoai mật trong 30 phút.", timerSeconds: 1800 },
      { text: "Tách nhẹ mặt khoai, thêm miếng bơ lạt nhỏ cho tan chảy rồi thưởng thức nóng.", voiceText: "Bước 3. Thêm bơ lạt tan chảy và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cải thảo cuộn nấm hấp Đà Lạt", category: "Chay", emoji: "🥬", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 58000, calories: 120, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lá cải thảo Đà Lạt tách nguyên lá", amount: 10, unit: "lá", aisle: "Rau củ & Nấm" },
      { name: "Nấm kim châm, nấm đông cô & cà rốt cắt sợi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương gừng ớt", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ lá cải thảo 1 phút cho mềm dẻo dễ cuộn.", voiceText: "Bước 1. Chần mềm lá cải thảo.", timerSeconds: 60 },
      { text: "Đặt nấm kim châm, nấm đông cô và cà rốt sợi vào cuộn tròn gọn tay.", voiceText: "Bước 2. Cuộn nấm vào lá cải thảo.", timerSeconds: 360 },
      { text: "Hấp cách thủy 10 phút rồi chấm nước tương gừng ớt thanh mát.", voiceText: "Bước 3. Hấp chín cuộn rau nấm.", timerSeconds: 600 }
    ]
  },
  {
    title: "Sườn non kho dứa Tây Nguyên", category: "Kho", emoji: "🍖", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa (thơm) chín cắt miếng vừa", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, hành tỏi & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sạch sườn non, ướp nước mắm, đường và hành tỏi băm 15 phút.", voiceText: "Bước 1. Ướp sườn non 15 phút.", timerSeconds: 900 },
      { text: "Xào săn sườn với chút nước màu rồi đổ nước xâm xấp kho mềm 20 phút.", voiceText: "Bước 2. Kho mềm sườn non 20 phút.", timerSeconds: 1200 },
      { text: "Thả dứa vào kho thêm 8 phút cho vị chua ngọt dịu, rắc hành lá và tiêu.", voiceText: "Bước 3. Thả dứa kho thêm 8 phút.", timerSeconds: 480 }
    ]
  },
  {
    title: "Bò kho sả ớt Buôn Ma Thuột", category: "Kho", emoji: "🥩", cookTime: 65, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 165000, calories: 390, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp bò hoặc nạm bò cắt khối", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm, ớt hiểm & dầu điều", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gừng, hành tím, nước mắm & ngũ vị hương", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt bò với sả băm, ớt, ngũ vị hương, gừng và nước mắm 20 phút.", voiceText: "Bước 1. Ướp bò với sả ớt ngũ vị.", timerSeconds: 1200 },
      { text: "Xào săn bò với dầu điều rồi đổ nước xâm xấp kho nhỏ lửa 45 phút cho mềm.", voiceText: "Bước 2. Kho bò lửa nhỏ 45 phút.", timerSeconds: 2700 },
      { text: "Nước kho sánh đậm cay thơm thì tắt bếp dùng với cơm hoặc bánh mì.", voiceText: "Bước 3. Hoàn thành bò kho sả ớt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi rau càng cua trứng luộc", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 15, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 58000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau càng cua tươi nhặt sạch", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Trứng gà luộc bổ múi cau", amount: 3, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Cà chua bi, hành tím phi & dầu giấm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa nhẹ rau càng cua, ngâm nước mát 5 phút rồi để ráo.", voiceText: "Bước 1. Rửa sạch và để ráo rau càng cua.", timerSeconds: 300 },
      { text: "Pha xốt dầu giấm chua ngọt với chút tiêu xay và hành tím.", voiceText: "Bước 2. Pha xốt dầu giấm.", timerSeconds: 120 },
      { text: "Trộn nhẹ rau càng cua với cà chua bi, dầu giấm, xếp trứng luộc và rắc hành phi.", voiceText: "Bước 3. Trình bày gỏi rau càng cua.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo nấm mối Tây Nguyên", category: "Chay", emoji: "🥣", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 95000, calories: 220, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Nấm mối tươi (hoặc nấm đùi gà baby)", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gạo tẻ rang vàng nhẹ", amount: 130, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, ngò rí, gừng sợi & tiêu", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh gạo rang vàng trong 25 phút cho hạt cháo nở mềm ngọt.", voiceText: "Bước 1. Ninh gạo mềm trong 25 phút.", timerSeconds: 1500 },
      { text: "Xào sơ nấm mối với chút hành boa-rô và hạt nêm chay cho dậy mùi thơm ngọt.", voiceText: "Bước 2. Xào thơm nấm mối.", timerSeconds: 240 },
      { text: "Cho nấm vào nồi cháo nấu sôi thêm 3 phút, rắc hành ngò và tiêu rồi dùng nóng.", voiceText: "Bước 3. Nấu nấm cùng cháo và dùng nóng.", timerSeconds: 180 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Lẩu cá bớp chua cay miền Tây", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 165000, calories: 280, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Cá bớp tươi cắt khoanh", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Me chín, cà chua, dứa & ớt hiểm", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bông súng, rau muống bào & bún tươi", amount: 500, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm sả tỏi, xào dứa cà chua rồi đổ nước me sôi nêm chua cay vừa miệng.", voiceText: "Bước 1. Nấu nước lẩu chua cay.", timerSeconds: 600 },
      { text: "Thả cá bớp vào nấu chín 10 phút, vớt bọt sạch.", voiceText: "Bước 2. Nấu chín cá bớp trong nồi lẩu.", timerSeconds: 600 },
      { text: "Nhúng bông súng, rau muống bào và ăn kèm bún tươi nóng.", voiceText: "Bước 3. Nhúng rau và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá rô phi chiên xù cuốn bánh tráng", category: "Chiên/Nướng", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 105000, calories: 360, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá rô phi tươi làm sạch giữ vảy", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mỡ hành & đậu phộng rang", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng, bún tươi & rau sống", amount: 400, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Làm sạch bụng cá, thấm thật khô nước rồi khứa nhẹ hai bên.", voiceText: "Bước 1. Làm sạch và thấm khô cá.", timerSeconds: 240 },
      { text: "Chiên ngập dầu lửa vừa 14 phút cho vảy xù giòn vàng đều hai mặt.", voiceText: "Bước 2. Chiên cá vàng giòn 14 phút.", timerSeconds: 840 },
      { text: "Rưới mỡ hành đậu phộng, cuốn cùng bánh tráng bún và chấm nước mắm me.", voiceText: "Bước 3. Rưới mỡ hành và cuốn bánh tráng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ốc lát nhồi thịt hấp sả", category: "Gia đình", emoji: "🐚", cookTime: 35, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 115000, calories: 250, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Ốc lát (ốc bươu) làm sạch", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt heo bằm & giò sống", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả cây đập dập, gừng, lá chanh & mắm gừng", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc sơ ốc lấy ruột băm nhỏ, rửa sạch giữ lại phần vỏ ốc.", voiceText: "Bước 1. Luộc sơ ốc và băm nhỏ thịt.", timerSeconds: 480 },
      { text: "Trộn thịt ốc với thịt heo bằm, giò sống, gừng lá chanh băm rồi nhồi vào vỏ ốc có kẹp cọng sả.", voiceText: "Bước 2. Nhồi nhân vào vỏ ốc với cọng sả.", timerSeconds: 600 },
      { text: "Hấp cách thủy 12 phút cho chín thơm, dùng nóng chấm nước mắm gừng ớt.", voiceText: "Bước 3. Hấp chín ốc nhồi trong 12 phút.", timerSeconds: 720 }
    ]
  },
  {
    title: "Tôm tích cháy tỏi Cà Mau", category: "Xào", emoji: "🦐", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 185000, calories: 260, spicy: 1, meals: ["Tối"],
    ingredients: [
      { name: "Tôm tích (bề bề) tươi cắt vỏ lưng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm phi giòn", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bơ lạt, nước mắm, đường & ớt băm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên nhanh tôm tích trong dầu nóng 3 phút cho săn vỏ rồi vớt ra.", voiceText: "Bước 1. Chiên nhanh tôm tích.", timerSeconds: 180 },
      { text: "Đun chảy bơ lạt, phi thơm tỏi và ớt băm với chút nước mắm đường.", voiceText: "Bước 2. Làm xốt bơ tỏi thơm nồng.", timerSeconds: 180 },
      { text: "Trút tôm tích vào xóc đều 2 phút cho thấm xốt vàng óng rồi tắt bếp.", voiceText: "Bước 3. Xóc đều tôm tích với bơ tỏi.", timerSeconds: 120 }
    ]
  },
  {
    title: "Cá trê chiên giòn mắm gừng", category: "Chiên/Nướng", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 92000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá trê vàng làm sạch", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi giã nhuyễn & tỏi ớt", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & chanh", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch nhớt cá trê với muối chanh, thấm khô rồi khứa vài đường trên thân.", voiceText: "Bước 1. Làm sạch và thấm khô cá trê.", timerSeconds: 300 },
      { text: "Chiên cá ngập dầu lửa vừa 12 phút đến khi da vàng giòn rụm.", voiceText: "Bước 2. Chiên giòn cá trê 12 phút.", timerSeconds: 720 },
      { text: "Pha chén nước mắm gừng chua cay ngọt sánh rồi rưới nhẹ hoặc chấm kèm.", voiceText: "Bước 3. Pha nước mắm gừng ăn nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá ngát bắp chuối", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 105000, calories: 235, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá ngát tươi cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bắp chuối bào & giá đỗ", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om & tỏi phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me chua thanh, thả cá ngát vào nấu 10 phút và vớt bọt.", voiceText: "Bước 1. Nấu cá ngát trong nước me.", timerSeconds: 600 },
      { text: "Thả cà chua, bắp chuối bào và giá đỗ vào nấu thêm 3 phút cho vừa giòn.", voiceText: "Bước 2. Thả bắp chuối và giá đỗ.", timerSeconds: 180 },
      { text: "Nêm chua ngọt, thêm ngò om, ớt và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Thêm ngò om và tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún gỏi dà Sóc Trăng", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 40, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 420, spicy: 1, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Tôm tươi & sườn non heo", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tương hột xay & me chua", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Bún tươi, giá hẹ & rau sống", amount: 600, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hầm sườn non 25 phút lấy nước dùng ngọt, nêm tương hột và ít me chua thanh.", voiceText: "Bước 1. Nấu nước dùng sườn tương hột me.", timerSeconds: 1500 },
      { text: "Luộc chín tôm tươi bóc vỏ để riêng.", voiceText: "Bước 2. Luộc chín tôm tươi.", timerSeconds: 240 },
      { text: "Trụng bún, xếp tôm sườn, giá hẹ và đậu phộng rang rồi chan nước dùng nóng.", voiceText: "Bước 3. Chan nước dùng nóng vào tô bún gỏi dà.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt nấu măng tươi miền Tây", category: "Canh", emoji: "🍲", cookTime: 55, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 145000, calories: 390, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng vừa", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng tươi luộc kỹ xé sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi, gừng & nước mắm gừng", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chà sạch vịt với muối gừng rượu cho hết mùi, chặt miếng vừa ăn.", voiceText: "Bước 1. Sơ chế sạch thịt vịt.", timerSeconds: 300 },
      { text: "Hầm vịt lửa nhỏ 30 phút cho mềm ngọt rồi thả măng tươi xào sơ vào nấu thêm 12 phút.", voiceText: "Bước 2. Hầm vịt với măng tươi.", timerSeconds: 2520 },
      { text: "Chan nóng lên tô bún tươi, thêm hành ngò chấm nước mắm gừng.", voiceText: "Bước 3. Dọn nóng cùng bún và mắm gừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi dưa leo khô cá lóc", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khô cá lóc nướng xé sợi", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa leo bỏ ruột cắt lát mỏng", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, cà rốt & nước mắm me", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nướng chín thơm khô cá lóc rồi đập mềm xé sợi vừa ăn.", voiceText: "Bước 1. Nướng và xé sợi khô cá lóc.", timerSeconds: 360 },
      { text: "Trộn dưa leo và cà rốt với chút đường, chanh cho thấm giòn.", voiceText: "Bước 2. Trộn dưa leo giòn thấm.", timerSeconds: 180 },
      { text: "Thêm khô cá lóc, rau răm và nước mắm me chua ngọt đảo đều.", voiceText: "Bước 3. Hoàn thành gỏi dưa leo khô cá lóc.", timerSeconds: 0 }
    ]
  },
  {
    title: "Rau đắng xào tỏi miền Tây", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 35000, calories: 105, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Rau đắng đất tươi nhặt sạch", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm đập dập", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút đường muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch rau đắng, để thật ráo nước.", voiceText: "Bước 1. Rửa sạch rau đắng.", timerSeconds: 180 },
      { text: "Phi thơm tỏi, cho rau đắng vào đảo nhanh tay lửa lớn 2 phút.", voiceText: "Bước 2. Xào nhanh rau đắng với tỏi.", timerSeconds: 120 },
      { text: "Nêm dầu hào chay vừa miệng rồi tắt bếp ngay để rau giữ độ giòn.", voiceText: "Bước 3. Nêm nếm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ kho nước dừa miền Tây", category: "Chay", emoji: "🥥", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 45000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên cắt khối vuông", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Nước dừa tươi", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Nước tương, tiêu xay & hành boa-rô", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa-rô, cho đậu hũ vào đảo nhẹ.", voiceText: "Bước 1. Phi thơm hành boa-rô và đậu hũ.", timerSeconds: 180 },
      { text: "Đổ nước dừa tươi, nước tương và chút đường kho nhỏ lửa 15 phút cho sánh bóng.", voiceText: "Bước 2. Kho đậu hũ với nước dừa 15 phút.", timerSeconds: 900 },
      { text: "Rắc tiêu và ớt rồi tắt bếp dùng nóng với cơm.", voiceText: "Bước 3. Rắc tiêu và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chè thưng miền Tây", category: "Tráng miệng", emoji: "🍨", cookTime: 45, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 58000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khoai lang, khoai môn & đậu phộng", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bột báng, nấm mèo trắng & phổ tai", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa & đường trắng", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh mềm đậu phộng rồi thả khoai lang, khoai môn vào nấu bùi 20 phút.", voiceText: "Bước 1. Ninh mềm đậu phộng và khoai.", timerSeconds: 1200 },
      { text: "Thêm bột báng đã luộc trong, nấm mèo trắng và phổ tai cắt sợi.", voiceText: "Bước 2. Cho bột báng và nấm tuyết vào.", timerSeconds: 300 },
      { text: "Đổ nước cốt dừa và đường đun sôi nhẹ, ăn nóng hoặc lạnh đều thơm béo.", voiceText: "Bước 3. Thêm nước cốt dừa và hoàn thành.", timerSeconds: 0 }
    ]
  }
]);
