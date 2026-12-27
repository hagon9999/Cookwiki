// Bếp Wiki - Dữ liệu Đặc sản Vùng miền - Đợt 3/10 (60 món)
// Cấu trúc: window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([...]);
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== MIỀN BẮC (12 món) ====================
  {
    title: "Phở gà lá chanh Hà Nội", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 65, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 140000, calories: 410, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta nguyên con (hoặc nửa con)", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh phở tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Gừng, hành tây nướng, quế hồi", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Lá chanh, hành lá, rau mùi", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc gà lửa nhỏ cùng gừng, hành nướng và chút muối trong 35 phút cho thịt chín mềm vàng da.", voiceText: "Bước 1. Luộc gà ta lấy nước dùng trong ngọt.", timerSeconds: 2100 },
      { text: "Vớt gà ngâm nước đá nhanh rồi chặt hoặc xé miếng, giữ phần nước dùng nêm vừa miệng.", voiceText: "Bước 2. Vớt gà xé miếng và nêm nước dùng.", timerSeconds: 480 },
      { text: "Trụng bánh phở, xếp thịt gà, rắc lá chanh thái chỉ và hành mùi rồi chan nước dùng sôi.", voiceText: "Bước 3. Chan nước dùng nóng vào tô phở gà.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún đậu mắm tôm Hà Nội", category: "Gỏi/Cuốn", emoji: "🥢", cookTime: 30, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 120000, calories: 490, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu phụ mơ cắt miếng", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Chả cốm & thịt chân giò luộc", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún lá ép cắt miếng", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mắm tôm, quất, đường, ớt & rau kinh giới", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên đậu phụ và chả cốm vàng giòn đều các mặt rồi vớt ra để ráo dầu.", voiceText: "Bước 1. Chiên vàng giòn đậu phụ và chả cốm.", timerSeconds: 720 },
      { text: "Luộc chín thịt chân giò, thái lát mỏng vừa ăn.", voiceText: "Bước 2. Thái lát mỏng thịt chân giò luộc.", timerSeconds: 180 },
      { text: "Đánh bông mắm tôm với nước cốt quất, đường, chút dầu nóng và ớt rồi dọn mẹt cùng bún lá, rau thơm.", voiceText: "Bước 3. Đánh bông mắm tôm và dọn mẹt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cốm xào dừa Hà Nội", category: "Tráng miệng", emoji: "🍚", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 75000, calories: 290, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cốm tươi làng Vòng", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cơm dừa non nạo sợi", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đường, nước cốt dừa & dầu ăn", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Sên dừa non với chút đường cho thấm vị ngọt thanh và trong lại.", voiceText: "Bước 1. Sên dừa non với đường.", timerSeconds: 360 },
      { text: "Hòa nước cốt dừa với đường và chút nước ấm, cho cốm vào xào lửa nhỏ đảo đều tay đến khi dẻo quánh.", voiceText: "Bước 2. Xào cốm lửa nhỏ đến khi dẻo quánh.", timerSeconds: 600 },
      { text: "Rắc dừa non sên lên mặt, để nguội bớt rồi cắt miếng thưởng thức.", voiceText: "Bước 3. Rắc dừa non và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Chả lá lốt Hà Nội", category: "Chiên/Nướng", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 85000, calories: 320, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai bằm có chút mỡ", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá lốt tươi bản to", amount: 25, unit: "lá", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, hành lá, tiêu & nước mắm", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn thịt bằm với hành tím, đầu hành lá băm, nước mắm và tiêu xay, để thấm 10 phút.", voiceText: "Bước 1. Trộn đều nhân thịt bằm với gia vị.", timerSeconds: 600 },
      { text: "Trải lá lốt mặt xanh ra ngoài, cho nhân thịt vào cuộn gọn chắc tay.", voiceText: "Bước 2. Cuộn thịt vào lá lốt.", timerSeconds: 360 },
      { text: "Rán chả trên chảo lửa vừa 8–10 phút cho lá thơm xém và thịt chín mềm bên trong.", voiceText: "Bước 3. Rán chả lá lốt vàng thơm.", timerSeconds: 600 }
    ]
  },
  {
    title: "Gà luộc lá chanh chấm muối tiêu", category: "Gia đình", emoji: "🍗", cookTime: 40, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 155000, calories: 360, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta làm sạch", amount: 1.2, unit: "kg", aisle: "Thịt & Cá" },
      { name: "Gừng, hành tím, lá chanh", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Muối tiêu chanh ớt", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cho gà vào nồi nước lạnh cùng gừng đập dập, hành tím và chút muối, đun sôi rồi hạ nhỏ lửa luộc 25 phút.", voiceText: "Bước 1. Luộc gà lửa nhỏ trong 25 phút.", timerSeconds: 1500 },
      { text: "Tắt bếp ngâm gà trong nồi thêm 10 phút cho thịt chín đều không bị đỏ xương.", voiceText: "Bước 2. Ngâm gà trong nồi thêm 10 phút.", timerSeconds: 600 },
      { text: "Vớt gà ngâm nước nguội cho da giòn, chặt miếng xếp đĩa rắc lá chanh thái chỉ.", voiceText: "Bước 3. Chặt gà và rắc lá chanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh riêu cá chép thì là", category: "Canh", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 105000, calories: 220, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá chép cắt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Thì là, hành lá & giấm bỗng (hoặc me)", amount: 1, unit: "bó", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rán sơ cá chép cho săn thịt để cá không bị nát và bớt tanh.", voiceText: "Bước 1. Rán sơ cá chép.", timerSeconds: 360 },
      { text: "Xào cà chua với hành tím, đổ nước đun sôi rồi thả cá và nêm giấm bỗng nấu 12 phút.", voiceText: "Bước 2. Nấu canh riêu cá chép 12 phút.", timerSeconds: 720 },
      { text: "Thả thì là và hành lá vào rồi tắt bếp ngay để giữ mùi thơm.", voiceText: "Bước 3. Thêm thì là và hành lá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt rang cháy cạnh hành hoa", category: "Xào", emoji: "🥩", cookTime: 25, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 88000, calories: 380, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo thái mỏng", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành hoa (hành lá) & hành tím", amount: 1, unit: "bó", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & tiêu xay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rang thịt ba chỉ trên chảo nóng lửa vừa khoảng 10 phút đến khi ra mỡ và xém cạnh vàng đều.", voiceText: "Bước 1. Rang thịt ba chỉ cháy cạnh.", timerSeconds: 600 },
      { text: "Chắt bớt mỡ thừa, phi thơm hành tím rồi nêm nước mắm, chút đường đảo nhanh cho keo bóng.", voiceText: "Bước 2. Nêm nước mắm và đường đảo đều.", timerSeconds: 180 },
      { text: "Cho hành hoa cắt khúc và tiêu xay vào đảo vài giây rồi tắt bếp.", voiceText: "Bước 3. Thêm hành hoa và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo sườn sụn quẩy giòn", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 55, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 95000, calories: 390, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Sườn sụn heo chặt nhỏ", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bột gạo tẻ pha bột nếp", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Quẩy giòn, ruốc (chà bông) & tiêu", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sạch sườn sụn rồi ninh lửa nhỏ 35 phút lấy nước dùng ngọt mềm.", voiceText: "Bước 1. Ninh mềm sườn sụn 35 phút.", timerSeconds: 2100 },
      { text: "Hòa bột gạo với nước lạnh, đổ từ từ vào nồi khuấy đều tay 10 phút cho cháo sánh mịn.", voiceText: "Bước 2. Khuấy bột gạo tạo cháo sánh mịn.", timerSeconds: 600 },
      { text: "Múc nóng ra bát, thêm ruốc, quẩy cắt nhỏ, tiêu xay và ớt bột.", voiceText: "Bước 3. Dọn cháo nóng cùng quẩy giòn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Dưa muối xào lòng lợn", category: "Xào", emoji: "🥢", cookTime: 25, difficulty: "Trung bình", region: "Miền Bắc", isVeg: false,
    costVnd: 92000, calories: 310, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Lòng non hoặc tràng lợn làm sạch", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa cải muối chua vắt ráo", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, hành lá & gừng tỏi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Bóp sạch lòng với muối chanh, chần nhanh nước sôi gừng rồi cắt miếng vừa.", voiceText: "Bước 1. Sơ chế sạch và chần lòng.", timerSeconds: 360 },
      { text: "Xào săn dưa muối với cà chua và hành tỏi cho thấm vị.", voiceText: "Bước 2. Xào săn dưa muối với cà chua.", timerSeconds: 300 },
      { text: "Cho lòng vào đảo nhanh lửa lớn 3 phút cho giòn sần sật, rắc hành lá và tiêu.", voiceText: "Bước 3. Đảo nhanh lòng với dưa muối.", timerSeconds: 180 }
    ]
  },
  {
    title: "Canh sườn nấu sấu", category: "Canh", emoji: "🍲", cookTime: 40, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 105000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Sườn non heo chặt miếng", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Quả sấu xanh (hoặc sấu đông lạnh)", amount: 5, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, hành lá & rau mùi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sạch sườn non, ninh mềm trong 25 phút với chút muối.", voiceText: "Bước 1. Ninh mềm sườn non.", timerSeconds: 1500 },
      { text: "Cho sấu và cà chua vào nấu thêm 8 phút, dầm nhẹ sấu lấy vị chua thanh.", voiceText: "Bước 2. Thả sấu và cà chua nấu mềm.", timerSeconds: 480 },
      { text: "Nêm vừa miệng, thêm hành lá và rau mùi rồi tắt bếp.", voiceText: "Bước 3. Thêm hành mùi và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cà pháo muối xổi", category: "Chay", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Bắc", isVeg: true,
    costVnd: 32000, calories: 95, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cà pháo trắng tươi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi, ớt, riềng băm", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Giấm (hoặc chanh), đường & muối", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cắt lát cà pháo, ngâm ngay trong nước muối chanh 15 phút cho trắng giòn và bớt nhựa.", voiceText: "Bước 1. Ngâm cà pháo với nước muối chanh.", timerSeconds: 900 },
      { text: "Vớt ráo cà, trộn đều với đường, muối, giấm, tỏi ớt và riềng băm.", voiceText: "Bước 2. Trộn cà với gia vị chua cay.", timerSeconds: 180 },
      { text: "Để thấm khoảng 20 phút là dùng giòn ngon kèm canh cua.", voiceText: "Bước 3. Để thấm gia vị và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Xôi gấc đậu xanh", category: "Chay", emoji: "🍚", cookTime: 50, difficulty: "Trung bình", region: "Miền Bắc", isVeg: true,
    costVnd: 68000, calories: 380, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Gạo nếp cái hoa vàng ngâm 4 giờ", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt quả gấc chín & chút rượu trắng", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu xanh cà vỏ hấp chín & đường", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bóp thịt gấc với chút rượu trắng rồi trộn đều vào gạo nếp để lên màu đỏ cam rực rỡ.", voiceText: "Bước 1. Trộn gấc với gạo nếp.", timerSeconds: 300 },
      { text: "Đồ xôi cách thủy 30 phút đến khi hạt nếp chín dẻo, trộn thêm chút đường và dầu ăn.", voiceText: "Bước 2. Đồ xôi gấc chín dẻo trong 30 phút.", timerSeconds: 1800 },
      { text: "Ép xôi cùng lớp đậu xanh hấp đánh nhuyễn ở giữa rồi dọn đĩa.", voiceText: "Bước 3. Ép khuôn xôi gấc đậu xanh.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TRUNG (12 món) ====================
  {
    title: "Bánh đập hến xào Hội An", category: "Gỏi/Cuốn", emoji: "🥢", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 85000, calories: 280, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt hến tươi đãi sạch", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng nướng & bánh ướt mỏng", amount: 4, unit: "cái", aisle: "Gia vị & Đồ khô" },
      { name: "Rau răm, hành phi, đậu phộng rang & mắm nêm", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào nhanh thịt hến với chút dầu điều, nước mắm và rau răm.", voiceText: "Bước 1. Xào thơm thịt hến với rau răm.", timerSeconds: 300 },
      { text: "Phết mỡ hành lên bánh ướt rồi kẹp giữa hai lớp bánh tráng nướng, đập nhẹ cho dính lại.", voiceText: "Bước 2. Ghép bánh đập với mỡ hành.", timerSeconds: 180 },
      { text: "Bẻ bánh đập xúc hến xào nóng, rắc đậu phộng và chấm mắm nêm.", voiceText: "Bước 3. Xúc hến xào ăn kèm bánh đập.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún cá ngừ Quy Nhơn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 118000, calories: 380, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Cá ngừ đại dương cắt khúc", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa (thơm) & cà chua", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bún tươi & rau sống bào", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên sơ cá ngừ cho săn chắc rồi vớt ra đĩa.", voiceText: "Bước 1. Chiên sơ cá ngừ.", timerSeconds: 360 },
      { text: "Xào dứa và cà chua với hành tím, đổ nước sôi nấu cùng cá ngừ 20 phút lấy vị ngọt thanh.", voiceText: "Bước 2. Nấu nước dùng cá ngừ với dứa cà chua.", timerSeconds: 1200 },
      { text: "Trụng bún, xếp lát cá ngừ, chan nước dùng nóng ăn kèm rau sống và ớt xanh.", voiceText: "Bước 3. Chan nước dùng nóng vào tô bún.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm gà Hội An", category: "Gia đình", emoji: "🍚", cookTime: 50, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 135000, calories: 470, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta (đùi hoặc nửa con)", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo dẻo nấu bằng nước luộc gà & nghệ", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tây, rau răm, đu đủ bào chua ngọt", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín gà ta với chút nghệ tươi và hành tím cho da vàng đẹp, vớt gà xé phay.", voiceText: "Bước 1. Luộc gà với nghệ tươi lấy nước nấu cơm.", timerSeconds: 1500 },
      { text: "Rang sơ gạo với mỡ gà rồi nấu chín bằng nước luộc gà vàng ươm.", voiceText: "Bước 2. Nấu cơm bằng nước luộc gà.", timerSeconds: 1200 },
      { text: "Bóp gà xé với hành tây, rau răm và chanh muối, dọn lên đĩa cơm nóng kèm đồ chua.", voiceText: "Bước 3. Trình bày đĩa cơm gà Hội An.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gà bóp rau răm Huế", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 270, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt gà ta luộc xé miếng vừa", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau răm & hành tây thái mỏng", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Muối tiêu, chanh, ớt bột & đậu phộng rang", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xé thịt gà khi còn ấm, trộn đều với hành tây thái mỏng và chút muối tiêu.", voiceText: "Bước 1. Trộn thịt gà xé với hành tây.", timerSeconds: 240 },
      { text: "Vắt nước cốt chanh, thêm chút đường, ớt và rau răm bóp nhẹ cho thấm.", voiceText: "Bước 2. Bóp đều với chanh ớt và rau răm.", timerSeconds: 180 },
      { text: "Bày ra đĩa rắc đậu phộng rang và tiêu xay.", voiceText: "Bước 3. Rắc đậu phộng và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá thu kho cà chua miền Trung", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 130000, calories: 330, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá thu cắt khoanh dày", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, tỏi, ớt hiểm & nước mắm ngon", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên sơ cá thu vàng nhẹ hai mặt để thịt chắc và thơm.", voiceText: "Bước 1. Chiên sơ cá thu vàng hai mặt.", timerSeconds: 420 },
      { text: "Xào mềm cà chua với hành tỏi tạo xốt đỏ, nêm nước mắm đường và chút nước sôi.", voiceText: "Bước 2. Nấu xốt cà chua đỏ sánh.", timerSeconds: 360 },
      { text: "Cho cá vào kho lửa nhỏ 15 phút cho thấm xốt, thêm hành lá và ớt.", voiceText: "Bước 3. Kho cá thu thấm xốt cà chua.", timerSeconds: 900 }
    ]
  },
  {
    title: "Canh chua cá bớp miền Trung", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 145000, calories: 255, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá bớp tươi cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa, cà chua & đậu bắp", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, ngò gai & ớt xanh", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước me lọc trong với dứa và cà chua, nêm gia vị vừa miệng.", voiceText: "Bước 1. Nấu nước me với dứa cà chua.", timerSeconds: 480 },
      { text: "Thả cá bớp vào nấu chín 10 phút, vớt sạch bọt rồi thêm đậu bắp nấu 3 phút.", voiceText: "Bước 2. Nấu chín cá bớp và đậu bắp.", timerSeconds: 780 },
      { text: "Thêm ngò gai, ớt xanh rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Thêm ngò gai và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh ướt thịt nướng Huế", category: "Gỏi/Cuốn", emoji: "🌯", cookTime: 40, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 120000, calories: 420, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai thái lát mỏng", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh ướt tươi lá mỏng", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả, tỏi, mè trắng & rau sống", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt heo với sả tỏi băm, nước mắm, mật ong và mè trắng 20 phút.", voiceText: "Bước 1. Ướp thịt nướng với sả mật ong.", timerSeconds: 1200 },
      { text: "Nướng thịt trên bếp hoặc nồi chiên không dầu ở 190°C khoảng 12 phút cho xém cạnh.", voiceText: "Bước 2. Nướng thịt vàng thơm.", timerSeconds: 720 },
      { text: "Trải bánh ướt, xếp rau sống và thịt nướng rồi cuộn lại, chấm nước mắm chua ngọt.", voiceText: "Bước 3. Cuộn bánh ướt với thịt nướng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bún chả cá Quy Nhơn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 45, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 115000, calories: 390, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Chả cá thu/cá mối Quy Nhơn", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xương cá hoặc xương heo ninh nước", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, dứa, cà chua & hành lá", amount: 650, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ninh xương lấy nước dùng ngọt thanh rồi cho dứa, cà chua xào sơ vào nấu sôi.", voiceText: "Bước 1. Nấu nước dùng với dứa và cà chua.", timerSeconds: 1500 },
      { text: "Thả chả cá thái lát dày vào đun thêm 5 phút cho thấm vị.", voiceText: "Bước 2. Thả chả cá vào nồi nước dùng.", timerSeconds: 300 },
      { text: "Trụng bún, chan nước dùng nóng và ăn kèm rau sống, ớt tỏi ngâm.", voiceText: "Bước 3. Trình bày tô bún chả cá.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hến xúc bánh tráng Huế", category: "Xào", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 82000, calories: 250, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt hến tươi đãi sạch", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng mè nướng giòn", amount: 2, unit: "cái", aisle: "Gia vị & Đồ khô" },
      { name: "Sả băm, ớt sa tế, đậu phộng rang & rau răm", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm sả băm và hành tím với dầu điều, cho hến vào đảo nhanh tay lửa lớn.", voiceText: "Bước 1. Xào hến nhanh tay với sả băm.", timerSeconds: 300 },
      { text: "Nêm nước mắm, chút ruốc Huế hoặc sa tế và đường cho đậm đà cay thơm.", voiceText: "Bước 2. Nêm gia vị cay thơm cho hến.", timerSeconds: 180 },
      { text: "Trộn rau răm, rắc đậu phộng rang rồi xúc ăn kèm bánh tráng mè nướng.", voiceText: "Bước 3. Rắc đậu phộng và xúc bánh tráng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mực lá nướng sa tế Nha Trang", category: "Chiên/Nướng", emoji: "🦑", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 155000, calories: 230, spicy: 2, meals: ["Tối"],
    ingredients: [
      { name: "Mực lá tươi dày thịt", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sa tế sả ớt & dầu điều", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi băm, nước mắm & rau răm dưa leo", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Làm sạch mực, khía ca rô nhẹ rồi ướp sa tế, tỏi băm, chút nước mắm và đường 15 phút.", voiceText: "Bước 1. Khía mực và ướp sa tế 15 phút.", timerSeconds: 900 },
      { text: "Nướng mực ở 200°C khoảng 8–10 phút đến khi rìa mực xém thơm, không nướng quá khô.", voiceText: "Bước 2. Nướng mực lá chín tới giòn ngọt.", timerSeconds: 600 },
      { text: "Cắt miếng vừa ăn, chấm muối ớt xanh kèm dưa leo và rau răm.", voiceText: "Bước 3. Cắt miếng và dùng nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh mít non nấu tôm tươi", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Trung", isVeg: false,
    costVnd: 92000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Mít non gọt vỏ cắt miếng vừa", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm tươi bóc vỏ giã dập", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá lốt, hành lá & tiêu xay", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào săn tôm tươi giã dập với chút nước mắm.", voiceText: "Bước 1. Xào thơm tôm tươi.", timerSeconds: 240 },
      { text: "Đổ nước vào đun sôi, thả mít non nấu lửa vừa 15 phút cho mít chín mềm.", voiceText: "Bước 2. Nấu mít non mềm trong 15 phút.", timerSeconds: 900 },
      { text: "Nêm vừa miệng, thêm lá lốt thái nhỏ và tiêu rồi tắt bếp.", voiceText: "Bước 3. Thêm lá lốt và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ kho sả ớt miền Trung", category: "Chay", emoji: "🌶️", cookTime: 25, difficulty: "Dễ", region: "Miền Trung", isVeg: true,
    costVnd: 45000, calories: 230, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên cắt miếng vừa", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt hiểm băm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu điều & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm sả và ớt băm với dầu điều cho vàng thơm cay nồng.", voiceText: "Bước 1. Phi thơm sả ớt với dầu điều.", timerSeconds: 240 },
      { text: "Cho đậu hũ vào đảo nhẹ với nước tương, đường và chút nước sôi, kho lửa nhỏ 10 phút.", voiceText: "Bước 2. Kho đậu hũ sả ớt 10 phút.", timerSeconds: 600 },
      { text: "Nước kho sệt bám đều miếng đậu thì tắt bếp dùng với cơm nóng.", voiceText: "Bước 3. Tắt bếp và dùng nóng.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN NAM (12 món) ====================
  {
    title: "Hủ tiếu gõ Sài Gòn", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 110000, calories: 410, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Xương ống heo & thịt nạc luộc thái mỏng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bò viên hoặc cá viên", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hủ tiếu dai, giá hẹ & tỏi phi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần xương heo rồi hầm 35 phút với củ cải trắng lấy nước dùng ngọt trong.", voiceText: "Bước 1. Hầm xương heo lấy nước dùng trong.", timerSeconds: 2100 },
      { text: "Trụng hủ tiếu, giá hẹ vào tô, xếp thịt nạc thái mỏng và bò viên.", voiceText: "Bước 2. Trụng hủ tiếu và xếp topping.", timerSeconds: 240 },
      { text: "Chan nước dùng nóng hổi, rắc hành lá, tiêu xay và tỏi phi thơm lừng.", voiceText: "Bước 3. Chan nước nóng và rắc tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh tráng trộn Sài Gòn", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 45000, calories: 310, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bánh tráng Tây Ninh cắt sợi", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Xoài xanh bào sợi & rau răm", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Trứng cút luộc, khô bò, muối tôm & tắc", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cho bánh tráng vào tô lớn cùng xoài bào, muối tôm, sa tế và nước cốt tắc.", voiceText: "Bước 1. Trộn bánh tráng với xoài và muối tôm.", timerSeconds: 180 },
      { text: "Thêm khô bò, trứng cút, hành phi, đậu phộng rang và rau răm trộn đều tay.", voiceText: "Bước 2. Thêm topping và trộn đều.", timerSeconds: 120 },
      { text: "Thưởng thức ngay khi bánh tráng vừa thấm mềm dai.", voiceText: "Bước 3. Hoàn thành bánh tráng trộn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá lóc Nam Bộ", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 105000, calories: 230, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc tươi cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bạc hà (dọc mùng), đậu bắp, giá, dứa & cà chua", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, ngò om, ngò gai & tỏi phi", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước cốt me chua thanh, thả cá lóc vào nấu chín 10 phút và vớt sạch bọt.", voiceText: "Bước 1. Nấu cá lóc trong nước me.", timerSeconds: 600 },
      { text: "Cho dứa, cà chua, đậu bắp, bạc hà và giá đỗ vào nấu thêm 3 phút cho vừa giòn.", voiceText: "Bước 2. Cho các loại rau củ vào nấu vừa chín.", timerSeconds: 180 },
      { text: "Nêm nước mắm đường vừa vị chua ngọt Nam Bộ, thêm ngò om, ớt và tỏi phi.", voiceText: "Bước 3. Thêm rau thơm và tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Thịt kho tiêu Nam Bộ", category: "Kho", emoji: "🥩", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 95000, calories: 390, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ hoặc nạc dăm cắt miếng nhỏ", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu đen xay & tiêu xanh", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường thắng nước màu & hành tỏi", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt với nước mắm, đường, nước màu, hành tỏi băm và tiêu 15 phút.", voiceText: "Bước 1. Ướp thịt với gia vị và tiêu.", timerSeconds: 900 },
      { text: "Xào săn thịt rồi kho lửa nhỏ 18 phút đến khi nước kho cạn kẹo sóng sánh.", voiceText: "Bước 2. Kho thịt lửa nhỏ đến khi cạn kẹo.", timerSeconds: 1080 },
      { text: "Rắc thêm tiêu đen xay và hành lá rồi dùng nóng với cơm.", voiceText: "Bước 3. Rắc tiêu và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Tôm càng xanh nướng mọi", category: "Chiên/Nướng", emoji: "🦐", cookTime: 25, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 220000, calories: 220, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Tôm càng xanh tươi nguyên con", amount: 700, unit: "g", aisle: "Thịt & Cá" },
      { name: "Muối ớt xanh (ớt xiêm, chanh, sữa đặc)", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch tôm càng xanh, cắt bớt râu rồi để ráo nước.", voiceText: "Bước 1. Rửa sạch và cắt râu tôm.", timerSeconds: 240 },
      { text: "Nướng tôm ở 200°C khoảng 12–15 phút đến khi vỏ chuyển đỏ cam thơm phức.", voiceText: "Bước 2. Nướng tôm chín đỏ thơm.", timerSeconds: 900 },
      { text: "Dọn nóng ăn ngay kèm muối ớt xanh đậm vị.", voiceText: "Bước 3. Thưởng thức cùng muối ớt xanh.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá diêu hồng hấp tương hột", category: "Gia đình", emoji: "🐟", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 125000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá diêu hồng nguyên con làm sạch", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tương hột xay sơ", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Bún tàu, nấm mèo, gừng, hành tây & hành lá", amount: 180, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Khứa nhẹ thân cá, ướp chút muối tiêu và gừng thái sợi.", voiceText: "Bước 1. Ướp cá diêu hồng với gừng.", timerSeconds: 300 },
      { text: "Xào thơm tương hột với hành tỏi, nấm mèo rồi rưới đều lên thân cá.", voiceText: "Bước 2. Rưới xốt tương hột lên cá.", timerSeconds: 300 },
      { text: "Hấp cách thủy 18 phút, thêm bún tàu và hành lá hấp thêm 2 phút rồi dọn nóng.", voiceText: "Bước 3. Hấp cá chín mềm thơm.", timerSeconds: 1200 }
    ]
  },
  {
    title: "Gà tiềm ớt hiểm", category: "Canh", emoji: "🍗", cookTime: 55, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 155000, calories: 365, spicy: 3, meals: ["Tối"],
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ớt hiểm xanh đập dập", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Kỷ tử, táo tàu, sả, nấm đông cô & mì trứng", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên sơ gà cho vàng da rồi ướp nhẹ với chút muối tiêu và nước mắm.", voiceText: "Bước 1. Chiên sơ gà cho vàng da.", timerSeconds: 480 },
      { text: "Đun sôi nước dùng với sả, ớt hiểm xanh, táo tàu, kỷ tử và nấm đông cô.", voiceText: "Bước 2. Nấu nước tiềm ớt hiểm cay thơm.", timerSeconds: 600 },
      { text: "Thả gà vào tiềm lửa nhỏ 30 phút cho mềm ngọt, ăn nóng cùng mì trứng và rau tần ô.", voiceText: "Bước 3. Tiềm gà lửa nhỏ trong 30 phút.", timerSeconds: 1800 }
    ]
  },
  {
    title: "Bò lúc lắc khoai tây", category: "Xào", emoji: "🥩", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 165000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thăn bò cắt khối vuông", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Khoai tây cắt thanh chiên giòn", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Ớt chuông xanh đỏ & hành tây", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp bò với tỏi băm, dầu hào, nước tương, tiêu và chút dầu ăn 15 phút.", voiceText: "Bước 1. Ướp thịt bò lúc lắc 15 phút.", timerSeconds: 900 },
      { text: "Chiên giòn khoai tây rồi vớt ra giấy thấm dầu.", voiceText: "Bước 2. Chiên khoai tây vàng giòn.", timerSeconds: 480 },
      { text: "Lắc bò nhanh trên lửa lớn 2 phút cho xém ngoài mềm trong, đảo cùng ớt chuông hành tây và ít bơ.", voiceText: "Bước 3. Xào bò lúc lắc lửa lớn.", timerSeconds: 180 }
    ]
  },
  {
    title: "Gỏi xoài khô cá sặc", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 98000, calories: 250, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Khô cá sặc rằn nướng xé nhỏ", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Xoài xanh bào sợi", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm, hành tím phi, ớt hiểm & đường mắm", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nướng chín thơm khô cá sặc, gỡ bỏ xương rồi xé nhỏ.", voiceText: "Bước 1. Nướng và xé nhỏ khô cá sặc.", timerSeconds: 360 },
      { text: "Pha nước mắm đường tỏi ớt hơi ngọt để cân vị chua của xoài xanh.", voiceText: "Bước 2. Pha nước trộn gỏi chua ngọt.", timerSeconds: 120 },
      { text: "Trộn đều xoài xanh, khô cá sặc, rau răm và rắc hành phi.", voiceText: "Bước 3. Trộn đều gỏi xoài khô cá sặc.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đậu hũ sốt cà chua chay", category: "Chay", emoji: "🍅", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 40000, calories: 215, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ trắng cắt miếng", amount: 4, unit: "bìa", aisle: "Rau củ & Nấm" },
      { name: "Cà chua chín băm nhỏ", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô & nước tương", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên đậu hũ vàng giòn các mặt rồi vớt ra đĩa.", voiceText: "Bước 1. Chiên đậu hũ vàng đều.", timerSeconds: 480 },
      { text: "Phi thơm hành boa-rô, xào nhừ cà chua với nước tương và chút đường.", voiceText: "Bước 2. Xào nhừ xốt cà chua.", timerSeconds: 300 },
      { text: "Cho đậu hũ vào rim nhẹ 5 phút cho thấm xốt đỏ sánh rồi tắt bếp.", voiceText: "Bước 3. Rim đậu hũ thấm xốt.", timerSeconds: 300 }
    ]
  },
  {
    title: "Nấm bào ngư xào sả ớt", category: "Chay", emoji: "🍄", cookTime: 20, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 52000, calories: 135, spicy: 2, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm bào ngư tươi xé sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt hiểm", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu hào chay & đường", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa nhẹ nấm bào ngư rồi vắt ráo nước để khi xào không ra nước.", voiceText: "Bước 1. Vắt ráo nấm bào ngư.", timerSeconds: 180 },
      { text: "Phi thơm sả ớt băm trên lửa vừa cho vàng dậy mùi.", voiceText: "Bước 2. Phi thơm sả ớt.", timerSeconds: 180 },
      { text: "Xào nấm lửa lớn 4 phút với nước tương và dầu hào chay rồi tắt bếp.", voiceText: "Bước 3. Xào nhanh nấm với sả ớt.", timerSeconds: 240 }
    ]
  },
  {
    title: "Chè đậu đen nước cốt dừa", category: "Tráng miệng", emoji: "🍨", cookTime: 50, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 48000, calories: 290, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu đen xanh lòng ngâm mềm", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường, lá dứa & chút muối", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa & dừa nạo sợi", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hầm đậu đen với lá dứa khoảng 40 phút đến khi hạt đậu chín mềm bở.", voiceText: "Bước 1. Hầm mềm đậu đen trong 40 phút.", timerSeconds: 2400 },
      { text: "Thêm đường và chút muối đun sôi nhẹ 5 phút cho hạt đậu ngấm ngọt.", voiceText: "Bước 2. Nêm đường và nấu thấm.", timerSeconds: 300 },
      { text: "Múc ra ly/chén, rưới nước cốt dừa béo ngậy và rắc dừa nạo sợi.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== TÂY NGUYÊN (12 món) ====================
  {
    title: "Gà nướng lá mắc mật", category: "Chiên/Nướng", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 145000, calories: 390, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Gà ta nửa con hoặc đùi gà", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá mắc mật tươi", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mật ong, sả, tỏi & nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Giã nhuyễn lá mắc mật cùng sả tỏi, trộn nước mắm và mật ong ướp gà 25 phút.", voiceText: "Bước 1. Ướp gà với lá mắc mật và mật ong.", timerSeconds: 1500 },
      { text: "Nướng gà ở 190°C khoảng 20 phút đến khi da bóng vàng thơm lừng.", voiceText: "Bước 2. Nướng gà vàng thơm trong 20 phút.", timerSeconds: 1200 },
      { text: "Chặt miếng vừa ăn chấm muối tiêu chanh ớt.", voiceText: "Bước 3. Chặt gà và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá lăng nướng riềng mẻ", category: "Chiên/Nướng", emoji: "🐟", cookTime: 40, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 175000, calories: 310, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lăng tươi cắt khúc hoặc phi lê", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Riềng xay, nghệ tươi & mẻ lọc", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu điều, nước mắm & rau sống", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá lăng với riềng, nghệ, mẻ lọc, dầu điều và nước mắm 20 phút.", voiceText: "Bước 1. Ướp cá lăng với riềng mẻ.", timerSeconds: 1200 },
      { text: "Nướng cá ở 195°C trong 15–18 phút cho mặt ngoài xém vàng, thịt trong mềm ngọt.", voiceText: "Bước 2. Nướng cá lăng vàng thơm.", timerSeconds: 1080 },
      { text: "Ăn nóng kèm bún tươi, rau sống và nước mắm chanh ớt.", voiceText: "Bước 3. Dọn kèm bún tươi và rau sống.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua lá bép nấu cá suối", category: "Canh", emoji: "🍲", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 95000, calories: 210, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá suối tươi làm sạch", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Lá bép (rau nhíp) non vò nhẹ", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua, me chua & ớt hiểm", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước với cà chua và ít me chua, thả cá suối vào nấu 8 phút.", voiceText: "Bước 1. Nấu nước chua với cá suối.", timerSeconds: 480 },
      { text: "Cho lá bép vào nấu thêm 3 phút cho vừa chín giữ vị bùi ngọt tự nhiên.", voiceText: "Bước 2. Thả lá bép nấu 3 phút.", timerSeconds: 180 },
      { text: "Nêm vừa miệng, thêm ớt hiểm rồi tắt bếp dùng nóng.", voiceText: "Bước 3. Nêm nếm và múc ra tô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bắp bò kho gừng Tây Nguyên", category: "Kho", emoji: "🥩", cookTime: 65, difficulty: "Trung bình", region: "Tây Nguyên", isVeg: false,
    costVnd: 165000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bắp bò cắt miếng dày", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi & sả cây", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, nước mắm, tiêu & đường", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp bắp bò với gừng thái sợi, sả băm, nước tương và chút tiêu 20 phút.", voiceText: "Bước 1. Ướp bắp bò với gừng và sả.", timerSeconds: 1200 },
      { text: "Xào săn bắp bò rồi đổ nước ấm xâm xấp kho lửa nhỏ 40 phút cho mềm gân.", voiceText: "Bước 2. Kho bắp bò lửa nhỏ 40 phút.", timerSeconds: 2400 },
      { text: "Nước kho sánh lại thì tắt bếp, dùng nóng với cơm trắng hoặc bánh mì.", voiceText: "Bước 3. Hoàn thành món bắp bò kho gừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Ba chỉ nướng ngũ vị Tây Nguyên", category: "Chiên/Nướng", emoji: "🍖", cookTime: 40, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 125000, calories: 430, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt ba chỉ heo bản dày", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Ngũ vị hương, mật ong & sả tỏi", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Dầu điều & muối tiêu chanh", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Khứa nhẹ bì thịt, ướp ngũ vị hương, mật ong, sả tỏi băm và nước mắm 20 phút.", voiceText: "Bước 1. Ướp thịt ba chỉ với ngũ vị và mật ong.", timerSeconds: 1200 },
      { text: "Nướng ở 190°C khoảng 20 phút, trở mặt để bì giòn vàng đẹp.", voiceText: "Bước 2. Nướng ba chỉ giòn vàng trong 20 phút.", timerSeconds: 1200 },
      { text: "Thái lát vừa ăn kèm rau sống và muối tiêu chanh.", voiceText: "Bước 3. Thái lát và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Xôi ngũ sắc Tây Nguyên", category: "Chay", emoji: "🍚", cookTime: 60, difficulty: "Khó", region: "Tây Nguyên", isVeg: true,
    costVnd: 75000, calories: 350, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Gạo nếp nương ngâm sạch", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Lá dứa, hoa đậu biếc, gấc, nghệ (tạo màu)", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt dừa & muối mè", amount: 100, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chia gạo nếp làm 5 phần, ngâm từng phần với nước chiết lá dứa, đậu biếc, gấc, nghệ trong 3 giờ.", voiceText: "Bước 1. Ngâm gạo nếp với nước màu tự nhiên.", timerSeconds: 600 },
      { text: "Đồ riêng hoặc ngăn vách trong xửng hấp 30 phút cho hạt nếp chín dẻo không lẫn màu.", voiceText: "Bước 2. Hấp chín xôi trong 30 phút.", timerSeconds: 1800 },
      { text: "Xếp xen kẽ 5 màu lên đĩa, rắc muối mè ăn nóng.", voiceText: "Bước 3. Trình bày xôi ngũ sắc đẹp mắt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh bí xanh nấu tôm khô Đà Lạt", category: "Canh", emoji: "🥣", cookTime: 25, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 68000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bí xanh (bí đao) gọt vỏ cắt khoanh", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm khô ngâm mềm giã sơ", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá & ngò rí", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm hành tím, xào sơ tôm khô cho dậy mùi thơm.", voiceText: "Bước 1. Xào thơm tôm khô.", timerSeconds: 180 },
      { text: "Đổ nước đun sôi 5 phút rồi thả bí xanh nấu thêm 8 phút cho chín mềm.", voiceText: "Bước 2. Nấu mềm bí xanh với nước tôm khô.", timerSeconds: 780 },
      { text: "Nêm vừa miệng, rắc hành ngò và tiêu rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và rắc hành ngò.", timerSeconds: 0 }
    ]
  },
  {
    title: "Súp kem bí đỏ Đà Lạt", category: "Chay", emoji: "🥣", cookTime: 30, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 65000, calories: 220, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Bí đỏ hồ lô Đà Lạt cắt khối", amount: 500, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tây & bơ lạt", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sữa tươi không đường hoặc kem tươi", amount: 180, unit: "ml", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Xào thơm hành tây với bơ lạt, cho bí đỏ vào đảo 3 phút rồi đổ nước nấu mềm 15 phút.", voiceText: "Bước 1. Nấu mềm bí đỏ với hành tây và bơ.", timerSeconds: 900 },
      { text: "Xay nhuyễn hỗn hợp bí đỏ cho sánh mịn như nhung.", voiceText: "Bước 2. Xay nhuyễn súp bí đỏ.", timerSeconds: 180 },
      { text: "Đun ấm lại với sữa tươi, nêm chút muối tiêu rồi múc ra tô dùng nóng.", voiceText: "Bước 3. Thêm sữa tươi và dùng nóng.", timerSeconds: 180 }
    ]
  },
  {
    title: "Rau su su xào tỏi Đà Lạt", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 35000, calories: 110, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Ngọn hoặc quả su su Đà Lạt thái sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi đập dập băm lớn", amount: 25, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần nhanh su su qua nước sôi 1 phút rồi vớt ra ráo giữ độ giòn.", voiceText: "Bước 1. Chần nhanh su su.", timerSeconds: 60 },
      { text: "Phi thơm tỏi trên chảo nóng, cho su su vào đảo nhanh lửa lớn 3 phút.", voiceText: "Bước 2. Xào nhanh su su với tỏi.", timerSeconds: 180 },
      { text: "Nêm dầu hào chay, rắc tiêu và tắt bếp ngay.", voiceText: "Bước 3. Nêm nếm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bò xào hành tây Đà Lạt", category: "Xào", emoji: "🥩", cookTime: 20, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 135000, calories: 280, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tây Đà Lạt cắt múi cau", amount: 2, unit: "củ", aisle: "Rau củ & Nấm" },
      { name: "Cần tây, tỏi băm & dầu hào", amount: 100, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp thịt bò với tỏi băm, dầu hào và chút tiêu 10 phút.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào nhanh bò trên lửa lớn cho tái rồi trút ra đĩa.", voiceText: "Bước 2. Xào tái thịt bò.", timerSeconds: 120 },
      { text: "Đảo hành tây và cần tây chín tới rồi trộn bò lại 30 giây, tắt bếp.", voiceText: "Bước 3. Đảo hành tây và trộn thịt bò.", timerSeconds: 180 }
    ]
  },
  {
    title: "Gà kho gừng mật ong Tây Nguyên", category: "Kho", emoji: "🍗", cookTime: 35, difficulty: "Dễ", region: "Tây Nguyên", isVeg: false,
    costVnd: 120000, calories: 365, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đùi gà hoặc cánh gà chặt miếng", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mật ong rừng, nước mắm & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp gà với gừng sợi, nước mắm, mật ong và tiêu 15 phút.", voiceText: "Bước 1. Ướp gà với gừng và mật ong.", timerSeconds: 900 },
      { text: "Xào săn gà trên lửa vừa rồi kho liu riu 20 phút đến khi nước kho sệt bóng vàng.", voiceText: "Bước 2. Kho gà lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Thêm hành lá và tắt bếp dùng với cơm nóng.", voiceText: "Bước 3. Hoàn thành món gà kho gừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo đậu đỏ bí đỏ Đà Lạt", category: "Chay", emoji: "🥣", cookTime: 45, difficulty: "Dễ", region: "Tây Nguyên", isVeg: true,
    costVnd: 48000, calories: 250, spicy: 0, meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Đậu đỏ ngâm mềm & gạo tẻ", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bí đỏ cắt khối nhỏ", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Chút muối & đường phèn (hoặc ăn mặn)", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh đậu đỏ trước 20 phút cho hơi mềm rồi cho gạo vào nấu thêm 15 phút.", voiceText: "Bước 1. Ninh đậu đỏ và gạo.", timerSeconds: 2100 },
      { text: "Thả bí đỏ cắt nhỏ nấu thêm 10 phút cho cháo nhừ sánh bùi.", voiceText: "Bước 2. Thả bí đỏ nấu nhừ.", timerSeconds: 600 },
      { text: "Nêm vị ngọt hoặc mặn nhẹ tùy khẩu vị rồi dùng ấm.", voiceText: "Bước 3. Nêm nếm và thưởng thức.", timerSeconds: 0 }
    ]
  },

  // ==================== MIỀN TÂY (12 món) ====================
  {
    title: "Cá lóc kho tộ nước dừa", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 115000, calories: 340, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc cắt khoanh dày", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ cắt nhỏ", amount: 120, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước dừa tươi, nước mắm, nước màu & tiêu", amount: 300, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá lóc với nước mắm, đường, nước màu, hành tỏi băm và tiêu 15 phút.", voiceText: "Bước 1. Ướp cá lóc 15 phút.", timerSeconds: 900 },
      { text: "Xào săn thịt ba chỉ trong tộ đất, xếp cá vào đổ nước dừa tươi kho lửa nhỏ 20 phút.", voiceText: "Bước 2. Kho cá lóc trong tộ với nước dừa.", timerSeconds: 1200 },
      { text: "Nước kho cạn sánh bóng đẹp thì rắc hành lá, tiêu và ớt hiểm.", voiceText: "Bước 3. Rắc tiêu, hành lá và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Lẩu cua đồng hải sản miền Tây", category: "Canh", emoji: "🦀", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 185000, calories: 360, spicy: 0, meals: ["Tối"],
    ingredients: [
      { name: "Cua đồng xay lọc nước", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tôm tươi, mực, chả cá & đậu hũ chiên", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông bí, mồng tơi, mướp hương & bún tươi", amount: 500, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu nước cua đồng lửa vừa cho riêu đóng mảng rồi vớt nhẹ để riêng.", voiceText: "Bước 1. Nấu nước cua đồng lấy riêu.", timerSeconds: 720 },
      { text: "Chưng gạch cua với hành khô và cà chua rồi trút vào nồi lẩu nêm vừa miệng.", voiceText: "Bước 2. Chưng gạch cua cà chua.", timerSeconds: 360 },
      { text: "Khi ăn thả đậu hũ, tôm mực, chả cá và nhúng bông bí mồng tơi kèm bún tươi.", voiceText: "Bước 3. Nhúng hải sản và rau ăn nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh tằm bì nước cốt dừa", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 35, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 430, spicy: 0, meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Sợi bánh tằm tươi", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bì heo trộn thính & thịt nạc ram", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước cốt dừa nấu sệt & rau sống dưa leo", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu nước cốt dừa với chút bột năng, muối và đường cho sánh béo mượt.", voiceText: "Bước 1. Nấu nước cốt dừa sánh béo.", timerSeconds: 300 },
      { text: "Trộn bì heo thái sợi với thịt nạc ram cắt chỉ và thính gạo rang thơm.", voiceText: "Bước 2. Trộn bì với thính gạo rang.", timerSeconds: 240 },
      { text: "Xếp rau sống, bánh tằm, bì thính lên đĩa rồi chan nước cốt dừa và nước mắm chua ngọt.", voiceText: "Bước 3. Chan nước cốt dừa và thưởng thức.", timerSeconds: 0 }
    ]
  },
  {
    title: "Hủ tiếu sa đéc", category: "Bún/Phở/Mì", emoji: "🍜", cookTime: 50, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 135000, calories: 420, spicy: 0, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Hủ tiếu Sa Đéc sợi mềm trắng", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Xương ống heo, tim gan, thịt nạc & tôm", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giá hẹ, xà lách & tỏi phi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hầm xương heo với củ cải trắng 35 phút lấy nước dùng ngọt thanh trong vắt.", voiceText: "Bước 1. Hầm nước dùng xương heo 35 phút.", timerSeconds: 2100 },
      { text: "Trụng hủ tiếu Sa Đéc thật nhanh cho sợi mềm không bở, xếp tôm thịt lên trên.", voiceText: "Bước 2. Trụng nhanh hủ tiếu Sa Đéc.", timerSeconds: 180 },
      { text: "Chan nước dùng nóng, rắc tỏi phi và hành hẹ.", voiceText: "Bước 3. Chan nước dùng nóng hổi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cá ngát kho nghệ", category: "Kho", emoji: "🐟", cookTime: 35, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 110000, calories: 320, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá ngát tươi cắt khúc", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nghệ tươi giã nhuyễn & sả băm", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, tiêu & ớt hiểm", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp cá ngát với nghệ tươi, sả băm, nước mắm và đường 15 phút.", voiceText: "Bước 1. Ướp cá ngát với nghệ và sả.", timerSeconds: 900 },
      { text: "Kho cá lửa nhỏ xâm xấp nước 20 phút cho cá chín thấm màu vàng óng.", voiceText: "Bước 2. Kho cá lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Rắc tiêu và ớt hiểm rồi dùng nóng với cơm.", voiceText: "Bước 3. Rắc tiêu và hoàn thành.", timerSeconds: 0 }
    ]
  },
  {
    title: "Canh chua cá điêu hồng bông súng", category: "Canh", emoji: "🍲", cookTime: 25, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 98000, calories: 215, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá điêu hồng cắt khoanh", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bông súng tươi tước vỏ cắt khúc", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín, cà chua, ngò om & tỏi phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi nước lọc me, thả cá điêu hồng nấu chín 10 phút và vớt sạch bọt.", voiceText: "Bước 1. Nấu cá điêu hồng trong nước me.", timerSeconds: 600 },
      { text: "Thả cà chua và bông súng vào nấu nhanh 2 phút cho giữ độ giòn.", voiceText: "Bước 2. Thả bông súng nấu 2 phút.", timerSeconds: 120 },
      { text: "Nêm chua ngọt, thêm ngò om và tỏi phi rồi tắt bếp.", voiceText: "Bước 3. Thêm ngò om và tỏi phi.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cháo cá lóc rau đắng", category: "Bún/Phở/Mì", emoji: "🥣", cookTime: 45, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 105000, calories: 330, spicy: 1, meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Cá lóc tươi làm sạch", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gạo tẻ rang vàng nhẹ", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau đắng đất tươi, giá đỗ & hành gừng", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc chín cá lóc với gừng, vớt cá gỡ thịt để riêng rồi giữ nước luộc nấu gạo.", voiceText: "Bước 1. Luộc cá lóc và lấy nước nấu cháo.", timerSeconds: 900 },
      { text: "Ninh gạo rang vàng trong nước cá 30 phút cho cháo nở bung sánh nhẹ.", voiceText: "Bước 2. Ninh cháo nở mềm 30 phút.", timerSeconds: 1800 },
      { text: "Múc cháo nóng ra tô, xếp thịt cá, rắc hành gừng tiêu và nhúng rau đắng tươi.", voiceText: "Bước 3. Nhúng rau đắng vào tô cháo nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Vịt kho gừng sả miền Tây", category: "Kho", emoji: "🍗", cookTime: 45, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 130000, calories: 410, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt vịt chặt miếng vừa", amount: 750, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi & sả băm", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước dừa tươi, nước mắm & đường", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chà sạch vịt với muối gừng rượu cho hết mùi, ướp sả gừng và nước mắm 20 phút.", voiceText: "Bước 1. Sơ chế và ướp vịt với gừng sả.", timerSeconds: 1200 },
      { text: "Xào săn vịt rồi đổ nước dừa tươi kho lửa nhỏ 30 phút cho thịt mềm thấm bóng.", voiceText: "Bước 2. Kho vịt lửa nhỏ 30 phút.", timerSeconds: 1800 },
      { text: "Thêm tiêu và ớt rồi tắt bếp dùng nóng với cơm.", voiceText: "Bước 3. Hoàn thành món vịt kho gừng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi xoài tôm khô miền Tây", category: "Gỏi/Cuốn", emoji: "🥗", cookTime: 20, difficulty: "Dễ", region: "Miền Tây", isVeg: false,
    costVnd: 88000, calories: 225, spicy: 1, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Xoài xanh keo bào sợi", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tôm khô ngâm mềm", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cà rốt, rau răm, đậu phộng rang & hành phi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm tôm khô trong nước ấm cho mềm rồi để ráo.", voiceText: "Bước 1. Ngâm mềm tôm khô.", timerSeconds: 300 },
      { text: "Pha nước mắm trộn gỏi chua ngọt tỏi ớt hài hòa.", voiceText: "Bước 2. Pha nước trộn gỏi.", timerSeconds: 120 },
      { text: "Trộn đều xoài xanh, cà rốt, tôm khô, rau răm và rắc đậu phộng rang.", voiceText: "Bước 3. Trộn đều gỏi xoài tôm khô.", timerSeconds: 0 }
    ]
  },
  {
    title: "Đọt choại xào tỏi", category: "Chay", emoji: "🥬", cookTime: 15, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 45000, calories: 105, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đọt choại tươi nhặt non", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm đập dập", amount: 25, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & chút đường muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch đọt choại, ngắt khúc vừa ăn rồi để ráo nước.", voiceText: "Bước 1. Nhặt và rửa sạch đọt choại.", timerSeconds: 180 },
      { text: "Phi thơm tỏi, đảo nhanh đọt choại trên lửa lớn 2–3 phút cho xanh giòn.", voiceText: "Bước 2. Xào nhanh đọt choại với tỏi.", timerSeconds: 180 },
      { text: "Nêm gia vị vừa miệng rồi tắt bếp ngay.", voiceText: "Bước 3. Nêm nếm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bông bí nhồi thịt hấp", category: "Gia đình", emoji: "🌼", cookTime: 30, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 92000, calories: 230, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bông bí tươi bỏ nhụy", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm & giò sống", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nấm mèo băm, hành lá & tiêu", amount: 50, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Trộn đều thịt bằm, giò sống, nấm mèo, hành lá và gia vị vừa ăn.", voiceText: "Bước 1. Trộn nhân thịt giò sống.", timerSeconds: 300 },
      { text: "Nhồi nhẹ nhân vào trong từng bông bí rồi gập nhẹ cánh hoa lại.", voiceText: "Bước 2. Nhồi nhân vào bông bí.", timerSeconds: 480 },
      { text: "Hấp cách thủy 12 phút cho chín ngọt rồi dùng nóng kèm nước tương ớt.", voiceText: "Bước 3. Hấp chín bông bí trong 12 phút.", timerSeconds: 720 }
    ]
  },
  {
    title: "Chè bưởi An Giang", category: "Tráng miệng", emoji: "🍨", cookTime: 55, difficulty: "Khó", region: "Miền Tây", isVeg: true,
    costVnd: 58000, calories: 270, spicy: 0, meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cùi bưởi trắng cắt hạt lựu", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu xanh cà vỏ hấp chín", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột năng, đường thốt nốt & nước cốt dừa", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bóp xả cùi bưởi với muối nhiều lần cho hết đắng, áo bột năng rồi luộc trong suốt giòn sần sật.", voiceText: "Bước 1. Khử đắng và luộc giòn cùi bưởi.", timerSeconds: 1500 },
      { text: "Nấu nước đường thốt nốt với lá dứa, xuống bột năng sánh nhẹ rồi thả đậu xanh và cùi bưởi.", voiceText: "Bước 2. Nấu chè sánh với đậu xanh và cùi bưởi.", timerSeconds: 600 },
      { text: "Múc ra ly rưới nước cốt dừa béo ngậy, dùng ấm hoặc thêm đá.", voiceText: "Bước 3. Rưới nước cốt dừa thưởng thức.", timerSeconds: 0 }
    ]
  }
]);
