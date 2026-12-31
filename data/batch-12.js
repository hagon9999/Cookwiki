// Bếp Wiki v2.5.0 — Bộ 24 món ăn hằng ngày bổ sung (tăng độ đa dạng khi Shuffle nguyên tuần)
// Gồm: 8 món Sáng nhanh, 8 món Mặn/Canh/Xào gia đình, 8 món Chay thanh đạm.
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // --- 8 MÓN SÁNG NHANH ---
  {
    id: "b12-banh-mi-op-la",
    title: "Bánh mì ốp la patê",
    category: "Bún/Phở/Mì",
    emoji: "🥖",
    cookTime: 10,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 35000,
    calories: 380,
    meals: ["Sáng"],
    ingredients: [
      { name: "Bánh mì giòn", amount: 2, unit: "ổ", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà tươi", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Patê gan, dưa leo & ngò rí", amount: 80, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Áp chảo 2 quả trứng gà ốp la với chút bơ/dầu ăn lửa vừa 2–3 phút đến khi lòng trắng chín, lòng đào hơi sánh.", voiceText: "Bước 1. Chiên trứng ốp la lửa vừa.", timerSeconds: 180 },
      { text: "Làm nóng bánh mì, phết patê, kẹp dưa leo thái lát, ngò rí, trứng ốp la rồi rưới nước tương và tiêu.", voiceText: "Bước 2. Kẹp bánh mì patê với trứng và rau.", timerSeconds: 120 }
    ]
  },
  {
    id: "b12-xoi-ga-xe",
    title: "Xôi gà xé hành phi",
    category: "Bún/Phở/Mì",
    emoji: "🍚",
    cookTime: 25,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 55000,
    calories: 420,
    meals: ["Sáng"],
    ingredients: [
      { name: "Gạo nếp ngâm sẵn", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Ức gà hoặc đùi gà luộc xé", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành phi, mỡ hành & nước tương", amount: 40, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu xôi bằng nồi cơm điện với lượng nước xâm xấp mặt nếp (ít hơn cơm thường 1/3) khoảng 20 phút.", voiceText: "Bước 1. Nấu chín xôi bằng nồi cơm điện.", timerSeconds: 1200 },
      { text: "Xé nhỏ thịt gà, trộn chút tiêu và nước tương. Múc xôi nóng, xếp gà xé, rưới mỡ hành và rắc hành phi.", voiceText: "Bước 2. Xếp gà xé, mỡ hành và hành phi lên xôi.", timerSeconds: 120 }
    ]
  },
  {
    id: "b12-nui-nau-thit-bam",
    title: "Nui nấu thịt bằm cà rốt",
    category: "Bún/Phở/Mì",
    emoji: "🥣",
    cookTime: 20,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 50000,
    calories: 360,
    meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Nui khô", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo bằm", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt thái khoanh & hành lá", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Luộc nui trong nước sôi có chút muối 7–8 phút đến khi vừa mềm, vớt ra xả nước lạnh để ráo.", voiceText: "Bước 1. Luộc nui vừa mềm rồi để ráo.", timerSeconds: 480 },
      { text: "Phi thơm hành tím, xào săn thịt bằm rồi đổ 1 lít nước và cà rốt vào nấu sôi 6 phút, nêm vừa ăn rồi chan lên nui.", voiceText: "Bước 2. Nấu nước dùng thịt bằm cà rốt và chan vào nui.", timerSeconds: 360 }
    ]
  },
  {
    id: "b12-chao-trung-bac-thao",
    title: "Cháo trứng bắc thảo thịt bằm",
    category: "Bún/Phở/Mì",
    emoji: "🥣",
    cookTime: 30,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 65000,
    calories: 310,
    meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Gạo tẻ", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng bắc thảo", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Thịt heo bằm & gừng sợi", amount: 150, unit: "g", aisle: "Thịt & Cá" }
    ],
    steps: [
      { text: "Ninh gạo với 1,2 lít nước lửa nhỏ 25 phút cho hạt gạo nhừ sánh.", voiceText: "Bước 1. Ninh cháo lửa nhỏ 25 phút.", timerSeconds: 1500 },
      { text: "Cho thịt bằm ướp gia vị vào khuấy chín, thêm trứng bắc thảo cắt múi cau, gừng sợi và hành ngò rồi tắt bếp.", voiceText: "Bước 2. Cho thịt bằm, trứng bắc thảo và gừng sợi.", timerSeconds: 240 }
    ]
  },
  {
    id: "b12-banh-cuon-chao",
    title: "Bánh cuốn chả lụa nóng",
    category: "Bún/Phở/Mì",
    emoji: "🥟",
    cookTime: 15,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 55000,
    calories: 340,
    meals: ["Sáng"],
    ingredients: [
      { name: "Bánh cuốn tươi (hoặc bánh ướt)", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Chả lụa thái lát", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giá trụng, hành phi & nước mắm chua ngọt", amount: 120, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hấp nóng bánh cuốn khoảng 3 phút cho mềm dẻo. Trụng sơ giá đỗ qua nước sôi.", voiceText: "Bước 1. Hấp nóng bánh cuốn và trụng giá đỗ.", timerSeconds: 180 },
      { text: "Xếp bánh cuốn ra đĩa, thêm chả lụa, giá đỗ, hành phi và chan nước mắm chua ngọt pha dịu.", voiceText: "Bước 2. Trình bày và chan nước mắm chua ngọt.", timerSeconds: 60 }
    ]
  },
  {
    id: "b12-bun-moc-suon",
    title: "Bún mọc sườn non",
    category: "Bún/Phở/Mì",
    emoji: "🍜",
    cookTime: 40,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 105000,
    calories: 410,
    meals: ["Sáng", "Trưa"],
    ingredients: [
      { name: "Sườn non heo", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Giò sống (mọc)", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi, nấm hương & hành ngò", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sườn non sạch bọt rồi hầm với 1,5 lít nước khoảng 25 phút cho ngọt nước.", voiceText: "Bước 1. Chần và hầm sườn non 25 phút.", timerSeconds: 1500 },
      { text: "Viên tròn giò sống thả vào nồi cùng nấm hương nấu nổi 5 phút, nêm vừa ăn rồi chan lên tô bún tươi.", voiceText: "Bước 2. Thả mọc và nấm hương nấu chín rồi chan bún.", timerSeconds: 300 }
    ]
  },
  {
    id: "b12-yen-mach-trung",
    title: "Yến mạch mặn trứng chần rau xanh",
    category: "Bún/Phở/Mì",
    emoji: "🥣",
    cookTime: 10,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 35000,
    calories: 290,
    meals: ["Sáng"],
    ingredients: [
      { name: "Yến mạch cán dẹt", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà tươi", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Cải bó xôi (hoặc cải ngọt) & dầu mè", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nấu yến mạch với 400ml nước và chút muối trên lửa nhỏ 4 phút cho sánh mịn.", voiceText: "Bước 1. Nấu yến mạch 4 phút trên lửa nhỏ.", timerSeconds: 240 },
      { text: "Cho cải xanh vào nấu 1 phút, thả trứng vào đậy nắp 2 phút rồi rưới chút dầu mè và tiêu.", voiceText: "Bước 2. Thêm rau xanh và trứng chín tới.", timerSeconds: 180 }
    ]
  },
  {
    id: "b12-mi-hoanh-thanh",
    title: "Mì hoành thánh nước trong",
    category: "Bún/Phở/Mì",
    emoji: "🍜",
    cookTime: 25,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 95000,
    calories: 400,
    meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Vỏ hoành thánh & thịt xay tôm bằm", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mì trứng tươi", amount: 3, unit: "vắt", aisle: "Gia vị & Đồ khô" },
      { name: "Cải thìa, hẹ & nước dùng gà/heo", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Gói nhân thịt tôm bằm vào vỏ hoành thánh, luộc trong nước sôi 4 phút đến khi viên nổi.", voiceText: "Bước 1. Gói và luộc chín hoành thánh.", timerSeconds: 240 },
      { text: "Trụng mì trứng và cải thìa, xếp hoành thánh lên tô rồi chan nước dùng nóng, rắc hẹ và tiêu.", voiceText: "Bước 2. Trụng mì, cải thìa và chan nước dùng.", timerSeconds: 180 }
    ]
  },

  // --- 8 MÓN MẶN / CANH / XÀO GIA ĐÌNH ---
  {
    id: "b12-thit-kho-tieu",
    title: "Thịt nạc vai kho tiêu xanh",
    category: "Kho",
    emoji: "🥘",
    cookTime: 25,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 85000,
    calories: 360,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt nạc vai heo thái khối", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu xanh & tiêu xay", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm, đường nâu & hành tím", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp thịt với nước mắm, đường nâu, hành tím băm và tiêu 15 phút.", voiceText: "Bước 1. Ướp thịt kho tiêu 15 phút.", timerSeconds: 900 },
      { text: "Xào săn thịt trên lửa vừa rồi thêm 150ml nước và tiêu xanh, kho liu riu 15 phút cho sốt sánh.", voiceText: "Bước 2. Kho lửa nhỏ 15 phút cho sốt sánh.", timerSeconds: 900 }
    ]
  },
  {
    id: "b12-ca-basa-kho-to",
    title: "Cá basa kho tộ gừng hành",
    category: "Kho",
    emoji: "🐟",
    cookTime: 30,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 85000,
    calories: 320,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cá basa cắt khúc", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi, hành tím & ớt", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, nước màu & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch cá với muối gừng, ướp nước mắm, nước màu, đường và tiêu 15 phút.", voiceText: "Bước 1. Sơ chế và ướp cá basa 15 phút.", timerSeconds: 900 },
      { text: "Kho cá trên lửa nhỏ với chút nước xâm xấp 15–18 phút cho thấm đều và keo sốt, rắc hành lá.", voiceText: "Bước 2. Kho cá nhỏ lửa 15 đến 18 phút.", timerSeconds: 1020 }
    ]
  },
  {
    id: "b12-uc-ga-ap-chao-tieu",
    title: "Ức gà áp chảo sốt chanh tiêu",
    category: "Chiên/Nướng",
    emoji: "🍗",
    cookTime: 20,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 65000,
    calories: 260,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Ức gà phi lê", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Chanh tươi, tỏi băm & tiêu đen", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mật ong & nước tương", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Khứa nhẹ mặt ức gà, ướp muối tiêu và tỏi băm 10 phút.", voiceText: "Bước 1. Ướp ức gà muối tiêu 10 phút.", timerSeconds: 600 },
      { text: "Áp chảo mỗi mặt 4 phút lửa vừa cho vàng mọng, rưới sốt chanh mật ong nước tương đảo 1 phút.", voiceText: "Bước 2. Áp chảo ức gà và rưới sốt chanh tiêu.", timerSeconds: 540 }
    ]
  },
  {
    id: "b12-tom-rim-toi-ot",
    title: "Tôm rim tỏi ớt mặn ngọt",
    category: "Kho",
    emoji: "🦐",
    cookTime: 18,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 110000,
    calories: 240,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Tôm tươi bóc vỏ/cắt râu", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm & ớt sừng", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường & tiêu", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi ớt băm, cho tôm vào đảo nhanh lửa lớn 2 phút đến khi tôm chuyển đỏ cam.", voiceText: "Bước 1. Phi thơm tỏi ớt và đảo săn tôm.", timerSeconds: 150 },
      { text: "Nêm nước mắm, đường và chút nước lọc, rim lửa vừa 4 phút cho sốt keo bóng bám quanh tôm.", voiceText: "Bước 2. Rim tôm sốt mặn ngọt 4 phút.", timerSeconds: 240 }
    ]
  },
  {
    id: "b12-canh-su-hao-ca-rot",
    title: "Canh su hào cà rốt nấu mọc",
    category: "Canh",
    emoji: "🍲",
    cookTime: 25,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 65000,
    calories: 170,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Su hào & cà rốt cắt khối", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Giò sống (mọc)", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành lá & ngò rí", amount: 25, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Đun sôi 1,2 lít nước, thả từng viên mọc tròn vào nấu nổi 4 phút.", voiceText: "Bước 1. Luộc chín mọc viên.", timerSeconds: 240 },
      { text: "Cho su hào và cà rốt vào nấu thêm 8–10 phút đến khi mềm ngọt, nêm vừa ăn và rắc hành ngò.", voiceText: "Bước 2. Nấu mềm su hào cà rốt rồi nêm nếm.", timerSeconds: 540 }
    ]
  },
  {
    id: "b12-canh-cai-thao-thit-bam",
    title: "Canh cải thảo thịt bằm gừng",
    category: "Canh",
    emoji: "🥬",
    cookTime: 15,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 50000,
    calories: 145,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải thảo tươi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng sợi & hành lá", amount: 20, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Xào săn thịt bằm với gừng sợi, đổ 1,1 lít nước đun sôi.", voiceText: "Bước 1. Xào thịt bằm gừng và đun sôi nước.", timerSeconds: 240 },
      { text: "Thả cải thảo cắt khúc vào nấu 4 phút cho chín ngọt, nêm vừa miệng rồi tắt bếp.", voiceText: "Bước 2. Nấu cải thảo 4 phút và nêm vừa ăn.", timerSeconds: 240 }
    ]
  },
  {
    id: "b12-su-su-xao-toi",
    title: "Su su xào tỏi giòn ngọt",
    category: "Xào",
    emoji: "🥦",
    cookTime: 15,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 30000,
    calories: 110,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Su su non bào sợi", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay & hạt nêm", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm tỏi băm với 1 muỗng dầu ăn trên lửa vừa.", voiceText: "Bước 1. Phi thơm tỏi băm.", timerSeconds: 90 },
      { text: "Xào nhanh su su trên lửa lớn 3–4 phút cho giòn xanh, nêm dầu hào và tiêu rồi tắt bếp.", voiceText: "Bước 2. Xào su su giòn ngọt trên lửa lớn.", timerSeconds: 210 }
    ]
  },
  {
    id: "b12-dau-cove-xao-bo",
    title: "Đậu cô ve xào thịt bò",
    category: "Xào",
    emoji: "🥩",
    cookTime: 20,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: false,
    costVnd: 95000,
    calories: 250,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Thịt bò thái mỏng", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu cô ve tước xơ", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào", amount: 25, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào tái nhanh thịt bò với tỏi băm và dầu hào lửa lớn 1 phút rồi trút ra đĩa.", voiceText: "Bước 1. Xào tái thịt bò lửa lớn để riêng.", timerSeconds: 120 },
      { text: "Xào chín giòn đậu cô ve 4 phút, cho thịt bò vào đảo chung 30 giây rồi tắt bếp.", voiceText: "Bước 2. Xào đậu cô ve và trộn thịt bò.", timerSeconds: 270 }
    ]
  },

  // --- 8 MÓN CHAY THANH ĐẠM ---
  {
    id: "b12-chao-dau-do-chay",
    title: "Cháo đậu đỏ chay hạt sen",
    category: "Chay",
    emoji: "🥣",
    cookTime: 35,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 45000,
    calories: 240,
    meals: ["Sáng", "Tối"],
    ingredients: [
      { name: "Gạo tẻ & gạo nếp", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu đỏ & hạt sen ngâm mềm", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Muối hồng & dầu mè", amount: 1, unit: "muỗng cà phê", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh đậu đỏ và hạt sen với 1,2 lít nước 15 phút cho mềm trước.", voiceText: "Bước 1. Ninh mềm đậu đỏ và hạt sen.", timerSeconds: 900 },
      { text: "Cho gạo vào nấu thêm 20 phút lửa nhỏ đến khi sánh nhuyễn, nêm chút muối và dầu mè.", voiceText: "Bước 2. Cho gạo vào ninh thành cháo sánh.", timerSeconds: 1200 }
    ]
  },
  {
    id: "b12-dau-hu-kho-nam",
    title: "Đậu hũ kho nấm rơm tiêu xanh",
    category: "Chay",
    emoji: "🍄",
    cookTime: 25,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 55000,
    calories: 210,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Đậu hũ chiên sẵn", amount: 3, unit: "miếng", aisle: "Rau củ & Nấm" },
      { name: "Nấm rơm tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu hào chay & tiêu xanh", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm hành boa rô, xào sơ nấm rơm với chút nước tương.", voiceText: "Bước 1. Xào sơ nấm rơm với hành boa rô.", timerSeconds: 180 },
      { text: "Cho đậu hũ, tiêu xanh, dầu hào chay và 100ml nước kho liu riu 12 phút cho thấm.", voiceText: "Bước 2. Kho đậu hũ với nấm rơm 12 phút.", timerSeconds: 720 }
    ]
  },
  {
    id: "b12-canh-bi-do-dau-phong-chay",
    title: "Canh bí đỏ đậu phộng chay",
    category: "Chay",
    emoji: "🎃",
    cookTime: 30,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 40000,
    calories: 195,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Bí đỏ gọt vỏ cắt khối", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu phộng tươi ngâm mềm", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành boa rô & ngò ôm", amount: 20, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Hầm đậu phộng với 1,2 lít nước 15 phút cho bùi mềm.", voiceText: "Bước 1. Ninh mềm đậu phộng.", timerSeconds: 900 },
      { text: "Cho bí đỏ vào nấu thêm 10 phút cho bở ngọt, nêm hạt nêm chay và rắc ngò ôm.", voiceText: "Bước 2. Nấu mềm bí đỏ và nêm nếm.", timerSeconds: 600 }
    ]
  },
  {
    id: "b12-canh-nam-hat-sen-chay",
    title: "Canh nấm đông cô hạt sen chay",
    category: "Chay",
    emoji: "🍲",
    cookTime: 25,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 65000,
    calories: 160,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Hạt sen tươi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô tươi & cà rốt", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hạt nêm chay & ngò rí", amount: 15, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nấu hạt sen và cà rốt với 1,2 lít nước khoảng 15 phút đến khi mềm.", voiceText: "Bước 1. Ninh hạt sen và cà rốt.", timerSeconds: 900 },
      { text: "Thả nấm đông cô vào nấu thêm 5 phút, nêm thanh ngọt và rắc ngò rí.", voiceText: "Bước 2. Thêm nấm đông cô và nêm thanh ngọt.", timerSeconds: 300 }
    ]
  },
  {
    id: "b12-cai-thia-xao-nam-dong-co",
    title: "Cải thìa xào nấm đông cô chay",
    category: "Chay",
    emoji: "🥬",
    cookTime: 15,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 45000,
    calories: 130,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Cải thìa tươi chẻ đôi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô tươi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào chay, nước tương & dầu mè", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ cải thìa trong nước sôi 40 giây rồi ngâm nước lạnh cho xanh giòn.", voiceText: "Bước 1. Chần nhanh cải thìa giữ màu xanh.", timerSeconds: 60 },
      { text: "Xào thơm nấm đông cô với dầu hào chay và nước tương, rưới lên đĩa cải thìa.", voiceText: "Bước 2. Xào sốt nấm đông cô và rưới lên cải.", timerSeconds: 240 }
    ]
  },
  {
    id: "b12-bun-xao-chay-sa-ot",
    title: "Bún xào chay sả ớt đậu hũ",
    category: "Chay",
    emoji: "🍜",
    cookTime: 20,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 50000,
    calories: 320,
    meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Bún tươi sợi nhỏ", amount: 400, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu hũ chiên cắt sợi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả băm, giá đỗ, dưa leo & rau thơm", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Phi thơm sả ớt băm, xào săn đậu hũ chiên với chút nước tương và đường.", voiceText: "Bước 1. Xào đậu hũ với sả ớt.", timerSeconds: 240 },
      { text: "Cho bún, giá đỗ, rau thơm vào đảo nhẹ rồi chan nước tương chua ngọt chay.", voiceText: "Bước 2. Trộn bún rau sống với đậu hũ sả ớt.", timerSeconds: 180 }
    ]
  },
  {
    id: "b12-nam-bao-ngu-xao-hanh",
    title: "Nấm bào ngư xào hành boa rô",
    category: "Chay",
    emoji: "🍄",
    cookTime: 15,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 45000,
    calories: 135,
    meals: ["Trưa", "Tối"],
    ingredients: [
      { name: "Nấm bào ngư xé vừa ăn", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành boa rô thái lát", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hạt nêm chay & tiêu xay", amount: 1.5, unit: "muỗng cà phê", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Vắt ráo nước nấm bào ngư sau khi rửa nhanh nước muối loãng.", voiceText: "Bước 1. Rửa nhanh và vắt ráo nấm bào ngư.", timerSeconds: 180 },
      { text: "Phi thơm hành boa rô, xào nấm lửa lớn 4 phút, nêm vừa ăn rồi rắc tiêu.", voiceText: "Bước 2. Xào nấm bào ngư lửa lớn 4 phút.", timerSeconds: 240 }
    ]
  },
  {
    id: "b12-salad-dau-hu-me-rang",
    title: "Salad đậu hũ áp chảo sốt mè rang",
    category: "Chay",
    emoji: "🥗",
    cookTime: 15,
    difficulty: "Dễ",
    region: "Hằng ngày",
    isVeg: true,
    costVnd: 55000,
    calories: 220,
    meals: ["Sáng", "Trưa", "Tối"],
    ingredients: [
      { name: "Xà lách, cà chua bi & dưa leo", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ cứng áp chảo vàng", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sốt mè rang chay", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Áp chảo đậu hũ cắt khối vuông vàng giòn nhẹ các mặt.", voiceText: "Bước 1. Áp chảo đậu hũ vàng giòn.", timerSeconds: 300 },
      { text: "Xếp rau củ tươi ra tô, thêm đậu hũ ấm và rưới sốt mè rang trộn đều.", voiceText: "Bước 2. Trộn salad với đậu hũ và sốt mè rang.", timerSeconds: 120 }
    ]
  }
]);
