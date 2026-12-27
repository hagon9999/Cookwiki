// Dữ liệu công thức chi tiết (khớp theo tên món) cho Bếp Wiki v1.5.0
// Các trường bổ sung: costVnd (VNĐ/4 phần), calories (kcal/người), spicy (0-2), meals, isVeg (true nếu thuần chay), ingredients[].aisle
window.DETAILED_RECIPES = {
  "Thịt kho tàu nước dừa": {
    costVnd: 115000, calories: 480, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt ba chỉ", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng vịt", amount: 4, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Nước dừa tươi", amount: 500, unit: "ml", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tím & Tỏi băm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Đường thốt nốt", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cắt thịt ba chỉ thành khối vuông 4cm, chần sơ nước sôi với chút muối 2 phút rồi rửa sạch để ráo.", voiceText: "Bước 1. Cắt thịt ba chỉ và chần sơ nước sôi 2 phút.", timerSeconds: 120 },
      { text: "Ướp thịt với hành tỏi băm, nước mắm, đường và tiêu trong 20 phút cho thấm đều gia vị.", voiceText: "Bước 2. Ướp thịt với gia vị trong 20 phút.", timerSeconds: 1200 },
      { text: "Cho thịt vào nồi đảo săn, đổ nước dừa tươi ngập mặt thịt, đun sôi rồi hớt sạch bọt.", voiceText: "Bước 3. Xào săn thịt, đổ nước dừa tươi và đun sôi hớt bọt.", timerSeconds: 300 },
      { text: "Hạ lửa nhỏ, cho trứng luộc đã bóc vỏ vào kho liu riu 40 phút đến khi thịt mềm rục, nước trong ánh hổ phách.", voiceText: "Bước 4. Cho trứng vào kho lửa nhỏ 40 phút.", timerSeconds: 2400 }
    ]
  },
  "Cá lóc kho tộ": {
    costVnd: 95000, calories: 340, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Cá lóc cắt khoanh", amount: 550, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ cắt nhỏ", amount: 120, unit: "g", aisle: "Thịt & Cá" },
      { name: "Nước mắm truyền thống", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đường (thắng nước màu)", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tím, tỏi, ớt hiểm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Tiêu xanh / tiêu xay", amount: 1, unit: "muỗng cà phê", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa cá lóc với nước muối và gừng cho hết nhớt, để ráo nước rồi cắt khoanh vừa ăn.", voiceText: "Bước 1. Sơ chế sạch cá lóc và để ráo.", timerSeconds: 300 },
      { text: "Ướp cá với nước mắm, đường, nước màu, tiêu và hành tỏi băm trong 15 phút.", voiceText: "Bước 2. Ướp cá lóc trong 15 phút.", timerSeconds: 900 },
      { text: "Đảo thịt ba chỉ ra bớt mỡ trong tộ đất, xếp cá vào, thêm 100ml nước sôi rồi kho lửa nhỏ 20 phút.", voiceText: "Bước 3. Xếp cá vào tộ và kho lửa nhỏ 20 phút.", timerSeconds: 1200 },
      { text: "Khi nước kho sánh sệt, thả ớt và hành lá cắt khúc, rắc tiêu rồi tắt bếp dùng nóng với cơm.", voiceText: "Bước 4. Thêm ớt, hành lá, tiêu và tắt bếp.", timerSeconds: 0 }
    ]
  },
  "Gà kho gừng": {
    costVnd: 90000, calories: 360, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt gà chặt miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tím & tỏi băm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đường & dầu hào", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chà xát gà với muối và gừng đập dập rồi rửa sạch. Thái sợi phần gừng còn lại.", voiceText: "Bước 1. Sơ chế gà sạch mùi và thái sợi gừng.", timerSeconds: 300 },
      { text: "Ướp gà với hành tỏi, nước mắm, dầu hào, đường và tiêu trong 15 phút.", voiceText: "Bước 2. Ướp gà trong 15 phút.", timerSeconds: 900 },
      { text: "Phi thơm 2/3 lượng gừng sợi với dầu ăn, cho gà vào đảo săn 5 phút rồi thêm nửa chén nước nóng.", voiceText: "Bước 3. Phi thơm gừng và đảo săn gà 5 phút.", timerSeconds: 300 },
      { text: "Kho lửa vừa 15 phút đến khi nước cạn sánh, cho phần gừng còn lại vào đảo đều rồi tắt bếp.", voiceText: "Bước 4. Kho lửa vừa 15 phút cho thịt gà thấm đều.", timerSeconds: 900 }
    ]
  },
  "Gà kho sả ớt": {
    costVnd: 88000, calories: 370, spicy: 2, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt gà chặt miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sả băm & sả cây", amount: 4, unit: "cây", aisle: "Rau củ & Nấm" },
      { name: "Ớt tươi băm", amount: 2, unit: "trái", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Nghệ bột & đường", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm sạch gà, để ráo và ướp với 1/2 sả băm, bột nghệ, nước mắm, đường 15 phút.", voiceText: "Bước 1. Ướp gà với sả, nghệ và gia vị trong 15 phút.", timerSeconds: 900 },
      { text: "Phi thơm phần sả băm còn lại với ớt và tỏi đến khi dậy mùi vàng thơm.", voiceText: "Bước 2. Phi thơm sả ớt.", timerSeconds: 180 },
      { text: "Cho gà vào xào săn, hạ lửa nhỏ đậy nắp rim 18 phút đến khi gà chín mềm và bám đều sả.", voiceText: "Bước 3. Rim gà lửa nhỏ 18 phút.", timerSeconds: 1080 },
      { text: "Nêm nếm lại cho đậm đà, dọn nóng ăn kèm cơm trắng.", voiceText: "Bước 4. Nêm lại và hoàn thành món gà kho sả ớt.", timerSeconds: 0 }
    ]
  },
  "Thịt kho tiêu": {
    costVnd: 85000, calories: 430, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt ba chỉ hoặc nạc vai", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tiêu đen xay & tiêu sọ", amount: 1.5, unit: "muỗng cà phê", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tím & tỏi băm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Đường", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cắt thịt thành miếng vừa ăn, ướp hành tỏi, nước mắm, đường và nửa phần tiêu trong 15 phút.", voiceText: "Bước 1. Cắt thịt và ướp gia vị 15 phút.", timerSeconds: 900 },
      { text: "Thắng 1 muỗng đường thành nước màu cánh gián, cho thịt vào đảo săn 4 phút.", voiceText: "Bước 2. Thắng nước màu và xào săn thịt.", timerSeconds: 240 },
      { text: "Thêm 120ml nước nóng, kho liu riu 18 phút cho nước sánh kẹo lại.", voiceText: "Bước 3. Kho thịt lửa nhỏ 18 phút.", timerSeconds: 1080 },
      { text: "Rắc phần tiêu còn lại và hành lá cắt nhỏ rồi tắt bếp.", voiceText: "Bước 4. Rắc tiêu, hành lá và thưởng thức.", timerSeconds: 0 }
    ]
  },
  "Tôm rim thịt ba chỉ": {
    costVnd: 120000, calories: 410, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Tôm tươi", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím & tỏi băm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đường & hành lá", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Tôm cắt râu, rút chỉ đen, rửa sạch để ráo. Thịt ba chỉ thái miếng mỏng vừa ăn.", voiceText: "Bước 1. Sơ chế tôm sạch chỉ đen và thái thịt ba chỉ.", timerSeconds: 300 },
      { text: "Áp chảo thịt ba chỉ 5 phút cho xém cạnh và tiết bớt mỡ rồi gắp ra.", voiceText: "Bước 2. Áp chảo thịt ba chỉ 5 phút.", timerSeconds: 300 },
      { text: "Phi thơm hành tỏi, cho tôm vào đảo đỏ vỏ rồi cho thịt lại, nêm nước mắm và đường rim 10 phút.", voiceText: "Bước 3. Đảo tôm đỏ vỏ và rim cùng thịt 10 phút.", timerSeconds: 600 },
      { text: "Rắc hành lá và tiêu xay, tắt bếp dọn nóng.", voiceText: "Bước 4. Thêm hành lá, tiêu và hoàn thành.", timerSeconds: 0 }
    ]
  },
  "Canh chua cá lóc": {
    costVnd: 92000, calories: 220, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Cá lóc cắt khoanh", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua, dứa (thơm), đậu bắp", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Bạc hà (dọc mùng) & giá đỗ", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín (vắt nước cốt)", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Ngò om, ngò gai & ớt", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Sơ chế cá lóc sạch nhớt; cắt dứa, cà chua múi cau, đậu bắp và bạc hà xéo.", voiceText: "Bước 1. Sơ chế cá lóc và các loại rau nấu canh chua.", timerSeconds: 420 },
      { text: "Đun sôi 1.2 lít nước với nước cốt me, thả cá lóc vào nấu chín khoảng 8 phút và vớt bọt.", voiceText: "Bước 2. Đun nước me và nấu cá lóc 8 phút.", timerSeconds: 480 },
      { text: "Cho dứa, cà chua, đậu bắp và bạc hà vào nấu thêm 5 phút, nêm nước mắm và đường cho chua ngọt cân bằng.", voiceText: "Bước 3. Thả rau củ nấu thêm 5 phút và nêm nếm.", timerSeconds: 300 },
      { text: "Thả giá đỗ, ngò om, ngò gai cắt nhỏ và vài lát ớt rồi tắt bếp ngay.", voiceText: "Bước 4. Thêm giá đỗ, rau thơm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  "Canh bí đỏ thịt bằm": {
    costVnd: 58000, calories: 230, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Bí đỏ gọt vỏ", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím băm & hành lá", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm & hạt nêm", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cắt bí đỏ thành khối vuông vừa ăn. Ướp thịt bằm với chút hành tím, tiêu và nước mắm.", voiceText: "Bước 1. Cắt bí đỏ và ướp thịt bằm.", timerSeconds: 240 },
      { text: "Phi thơm hành tím, xào săn thịt bằm rồi đổ 1 lít nước vào đun sôi.", voiceText: "Bước 2. Xào săn thịt bằm và đun sôi nước.", timerSeconds: 300 },
      { text: "Thả bí đỏ vào nấu lửa vừa 12 phút đến khi bí chín bở bùi, hớt bọt và nêm vừa ăn.", voiceText: "Bước 3. Nấu bí đỏ mềm trong 12 phút.", timerSeconds: 720 },
      { text: "Rắc hành lá, ngò rí cắt nhỏ và tiêu rồi tắt bếp.", voiceText: "Bước 4. Thêm hành ngò và tắt bếp.", timerSeconds: 0 }
    ]
  },
  "Canh rau ngót thịt bằm": {
    costVnd: 45000, calories: 165, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Rau ngót tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím băm", amount: 1, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm & muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Tuốt lá rau ngót, rửa sạch rồi vò nhẹ tay để khi nấu rau mềm ngọt.", voiceText: "Bước 1. Tuốt lá rau ngót, rửa sạch và vò nhẹ.", timerSeconds: 240 },
      { text: "Xào sơ thịt bằm với hành tím, thêm 900ml nước đun sôi.", voiceText: "Bước 2. Xào sơ thịt bằm và đun nước sôi.", timerSeconds: 240 },
      { text: "Thả rau ngót vào nấu 3–4 phút cho chín tới, nêm lại vừa miệng rồi tắt bếp.", voiceText: "Bước 3. Nấu rau ngót 4 phút rồi nêm nếm.", timerSeconds: 240 }
    ]
  },
  "Rau muống xào tỏi": {
    costVnd: 22000, calories: 120, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Rau muống tươi", amount: 500, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm đập dập", amount: 1, unit: "củ", aisle: "Rau củ & Nấm" },
      { name: "Dầu hào & nước mắm", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nhặt rau muống lấy phần non, rửa sạch. Chần nhanh qua nước sôi 40 giây rồi ngâm nước lạnh cho xanh giòn.", voiceText: "Bước 1. Chần nhanh rau muống và ngâm nước lạnh.", timerSeconds: 60 },
      { text: "Phi thơm 1/2 phần tỏi trên lửa lớn, trút rau vào đảo nhanh tay 2 phút.", voiceText: "Bước 2. Xào rau muống lửa lớn 2 phút.", timerSeconds: 120 },
      { text: "Nêm dầu hào, nước mắm và phần tỏi còn lại, đảo đều 30 giây rồi tắt bếp.", voiceText: "Bước 3. Nêm gia vị, thêm tỏi còn lại và tắt bếp.", timerSeconds: 0 }
    ]
  },
  "Bò xào hành tây": {
    costVnd: 110000, calories: 320, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt bò thăn thái mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tây cắt múi cau", amount: 1.5, unit: "củ", aisle: "Rau củ & Nấm" },
      { name: "Cần tây & hành lá", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm & dầu hào", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ướp bò thái ngang thớ với dầu hào, chút dầu ăn, tỏi băm và tiêu 10 phút cho mềm.", voiceText: "Bước 1. Ướp thịt bò 10 phút.", timerSeconds: 600 },
      { text: "Xào nhanh thịt bò trên lửa lớn 2 phút đến khi vừa chín tái rồi trút ra đĩa.", voiceText: "Bước 2. Xào nhanh thịt bò 2 phút rồi trút ra.", timerSeconds: 120 },
      { text: "Xào hành tây 2 phút cho chín tới, trút bò trở lại cùng cần tây, đảo đều 1 phút rồi tắt bếp.", voiceText: "Bước 3. Xào hành tây rồi đảo chung với bò.", timerSeconds: 180 }
    ]
  },
  "Gà chiên nước mắm": {
    costVnd: 98000, calories: 440, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Cánh hoặc đùi gà", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tỏi băm & ớt băm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đường & bơ lạt (tùy chọn)", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch gà với muối gừng, thấm thật khô để khi chiên da giòn không bắn dầu.", voiceText: "Bước 1. Rửa sạch và thấm khô thịt gà.", timerSeconds: 300 },
      { text: "Chiên gà vàng giòn hai mặt khoảng 12 phút rồi vớt ra giấy thấm dầu.", voiceText: "Bước 2. Chiên gà vàng giòn trong 12 phút.", timerSeconds: 720 },
      { text: "Pha sốt nước mắm, đường, chút nước lọc. Phi thơm tỏi ớt, đổ sốt đun sôi rồi cho gà vào xóc đều 2 phút.", voiceText: "Bước 3. Làm sốt mắm tỏi và xóc đều gà 2 phút.", timerSeconds: 120 }
    ]
  },
  "Trứng chiên thịt bằm": {
    costVnd: 42000, calories: 290, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Trứng gà", amount: 4, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Thịt heo bằm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím & hành lá băm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm & tiêu", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Đánh tan trứng với thịt bằm, hành tím, hành lá, nước mắm và tiêu xay.", voiceText: "Bước 1. Trộn đều trứng với thịt bằm và gia vị.", timerSeconds: 180 },
      { text: "Đun nóng dầu trên chảo chống dính, đổ hỗn hợp vào chiên lửa nhỏ 4 phút cho chín mặt dưới.", voiceText: "Bước 2. Chiên trứng lửa nhỏ 4 phút.", timerSeconds: 240 },
      { text: "Trở mặt hoặc đậy nắp thêm 3 phút cho thịt bên trong chín hoàn toàn rồi cắt miếng.", voiceText: "Bước 3. Trở mặt chiên thêm 3 phút cho chín kỹ.", timerSeconds: 180 }
    ]
  },
  "Phở bò Hà Nội": {
    costVnd: 165000, calories: 460, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Bánh phở tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt bò tái & xương ống bò", amount: 800, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng, hành tây, hành tím nướng", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hoa hồi, quế, thảo quả", amount: 1, unit: "gói gia vị phở", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, ngò gai, chanh ớt", amount: 1, unit: "bó", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần xương bò nước sôi 5 phút rồi rửa sạch để nước dùng trong không hôi.", voiceText: "Bước 1. Chần xương bò 5 phút rồi rửa sạch.", timerSeconds: 300 },
      { text: "Nướng thơm gừng, hành tây và rang nhẹ thảo mộc. Hầm xương với 2.5 lít nước lửa nhỏ trong 2 giờ.", voiceText: "Bước 2. Hầm nước dùng phở lửa nhỏ.", timerSeconds: 3600 },
      { text: "Lọc trong nước dùng, nêm muối, nước mắm và đường phèn cho thanh ngọt.", voiceText: "Bước 3. Nêm nếm nước dùng phở.", timerSeconds: 300 },
      { text: "Trụng bánh phở, xếp thịt bò thái mỏng, hành lá rồi chan nước dùng thật sôi.", voiceText: "Bước 4. Trình bày tô phở và chan nước dùng nóng.", timerSeconds: 0 }
    ]
  },
  // ==================== NHÓM MÓN CHAY CHI TIẾT ====================
  "Đậu hũ kho nấm rơm": {
    costVnd: 55000, calories: 240, spicy: 0, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Đậu hũ trắng / chiên", amount: 4, unit: "miếng", aisle: "Rau củ & Nấm" },
      { name: "Nấm rơm tươi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành boa-rô băm", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Đường & tiêu xay", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm nấm rơm với nước muối loãng 5 phút rồi rửa sạch, chẻ đôi. Đậu hũ cắt khối vuông.", voiceText: "Bước 1. Rửa nấm rơm nước muối loãng và cắt đậu hũ.", timerSeconds: 300 },
      { text: "Chiên vàng sơ các mặt đậu hũ để khi kho không bị nát.", voiceText: "Bước 2. Chiên vàng sơ đậu hũ.", timerSeconds: 300 },
      { text: "Phi thơm hành boa-rô, cho nấm và đậu hũ vào, thêm nước tương, đường và nửa chén nước kho 12 phút.", voiceText: "Bước 3. Kho nấm và đậu hũ 12 phút.", timerSeconds: 720 },
      { text: "Nêm lại vừa miệng, rắc tiêu và dùng nóng.", voiceText: "Bước 4. Nêm lại, rắc tiêu và dọn ăn.", timerSeconds: 0 }
    ]
  },
  "Canh chua chay": {
    costVnd: 48000, calories: 145, spicy: 1, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Đậu hũ non / chiên", amount: 2, unit: "miếng", aisle: "Rau củ & Nấm" },
      { name: "Nấm rơm, cà chua, dứa, đậu bắp", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Giá đỗ & bạc hà", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Me chín & nước tương", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Phi thơm boa-rô, xào sơ cà chua, dứa và nấm rơm 3 phút.", voiceText: "Bước 1. Xào sơ cà chua, dứa và nấm 3 phút.", timerSeconds: 180 },
      { text: "Đổ 1.1 lít nước sôi và nước cốt me, nấu đậu bắp, bạc hà và đậu hũ 7 phút.", voiceText: "Bước 2. Nấu rau củ và đậu hũ 7 phút.", timerSeconds: 420 },
      { text: "Thả giá đỗ, ngò om, ngò gai và nêm chua ngọt vừa ăn rồi tắt bếp.", voiceText: "Bước 3. Thêm giá, rau thơm và tắt bếp.", timerSeconds: 0 }
    ]
  },
  "Cơm chiên dương châu chay": {
    costVnd: 42000, calories: 330, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Cơm nguội để ráo", amount: 4, unit: "chén", aisle: "Gia vị & Đồ khô" },
      { name: "Cà rốt, đậu Hà Lan, bắp hạt", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ chiên cắt hạt lựu", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương & dầu điều", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc sơ cà rốt cắt hạt lựu và đậu Hà Lan 3 phút rồi vớt ráo.", voiceText: "Bước 1. Luộc sơ rau củ 3 phút.", timerSeconds: 180 },
      { text: "Đảo cơm nguội trên lửa vừa 5 phút cho hạt cơm tơi ráo.", voiceText: "Bước 2. Đảo cơm tơi trong 5 phút.", timerSeconds: 300 },
      { text: "Cho rau củ, đậu hũ vào, nêm nước tương và chút dầu điều, đảo đều 3 phút rồi tắt bếp.", voiceText: "Bước 3. Đảo chung với rau củ, đậu hũ 3 phút.", timerSeconds: 180 }
    ]
  },
  "Đậu hũ chiên sả ớt": {
    costVnd: 35000, calories: 230, spicy: 2, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Đậu hũ trắng", amount: 4, unit: "miếng", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt băm", amount: 3, unit: "muỗng canh", aisle: "Rau củ & Nấm" },
      { name: "Nước tương & muối", amount: 1.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thấm khô đậu hũ, cắt lát dày rồi chiên vàng giòn 6 phút.", voiceText: "Bước 1. Chiên vàng giòn đậu hũ 6 phút.", timerSeconds: 360 },
      { text: "Phi thơm sả ớt băm với chút dầu, nêm nước tương và muối.", voiceText: "Bước 2. Phi thơm sả ớt băm.", timerSeconds: 180 },
      { text: "Cho đậu hũ vào đảo nhanh tay 2 phút cho sả ớt áo đều rồi tắt bếp.", voiceText: "Bước 3. Đảo đều đậu hũ với sả ớt 2 phút.", timerSeconds: 120 }
    ]
  },
  "Đậu hũ sốt cà chua chay": {
    costVnd: 38000, calories: 240, spicy: 0, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Đậu hũ trắng", amount: 4, unit: "miếng", aisle: "Rau củ & Nấm" },
      { name: "Cà chua chín", amount: 3, unit: "quả", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô & ngò rí", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" },
      { name: "Nước tương & đường", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên vàng sơ các mặt đậu hũ 6 phút.", voiceText: "Bước 1. Chiên vàng đậu hũ 6 phút.", timerSeconds: 360 },
      { text: "Phi thơm boa-rô, xào cà chua băm nhuyễn thành sốt sánh rồi nêm nước tương và chút đường.", voiceText: "Bước 2. Xào cà chua thành sốt.", timerSeconds: 300 },
      { text: "Cho đậu hũ vào rim lửa nhỏ 5 phút cho thấm vị, rắc ngò rí rồi tắt bếp.", voiceText: "Bước 3. Rim đậu hũ 5 phút.", timerSeconds: 300 }
    ]
  },
  "Cà ri chay": {
    costVnd: 68000, calories: 350, spicy: 1, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Khoai lang, khoai tây, cà rốt", amount: 500, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ chiên & nấm đùi gà", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước cốt dừa", amount: 250, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Bột cà ri & sả cây đập dập", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chiên sơ khoai lang, khoai tây để khi hầm không bị bở nát.", voiceText: "Bước 1. Chiên sơ khoai 4 phút.", timerSeconds: 240 },
      { text: "Phi thơm sả cây và bột cà ri, cho rau củ, nấm và 800ml nước vào hầm 18 phút.", voiceText: "Bước 2. Hầm cà ri rau củ 18 phút.", timerSeconds: 1080 },
      { text: "Đổ nước cốt dừa và đậu hũ chiên, đun sôi nhẹ 4 phút, nêm vừa ăn rồi tắt bếp.", voiceText: "Bước 3. Thêm nước cốt dừa và nấu thêm 4 phút.", timerSeconds: 240 }
    ]
  },
  "Nấm rơm kho tộ": {
    costVnd: 52000, calories: 190, spicy: 1, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Nấm rơm tươi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương & dầu hào chay", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành boa-rô, ớt & tiêu xanh", amount: 2, unit: "muỗng canh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch nấm rơm bằng nước muối loãng, để ráo.", voiceText: "Bước 1. Sơ chế nấm rơm.", timerSeconds: 240 },
      { text: "Phi thơm boa-rô và ớt, cho nấm vào xào săn 3 phút.", voiceText: "Bước 2. Xào săn nấm rơm 3 phút.", timerSeconds: 180 },
      { text: "Nêm nước tương, dầu hào chay, chút đường và nước màu, kho lửa nhỏ 10 phút đến khi sệt.", voiceText: "Bước 3. Kho nấm lửa nhỏ 10 phút.", timerSeconds: 600 }
    ]
  },
  "Bún riêu chay": {
    costVnd: 62000, calories: 320, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Bún tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu hũ non & đậu hũ chiên", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua chín & nấm đông cô", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sữa đậu nành không đường (tạo riêu)", amount: 300, unit: "ml", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Đun nhẹ sữa đậu nành với chút giấm để kết tủa thành riêu chay rồi vớt nhẹ.", voiceText: "Bước 1. Làm riêu chay từ sữa đậu nành.", timerSeconds: 300 },
      { text: "Xào cà chua, nấm và đậu hũ chiên với boa-rô rồi đổ 1.2 lít nước ninh 12 phút.", voiceText: "Bước 2. Nấu nước dùng bún riêu chay 12 phút.", timerSeconds: 720 },
      { text: "Trụng bún, cho riêu chay, đậu hũ và rau sống ăn kèm.", voiceText: "Bước 3. Trình bày tô bún riêu chay nóng.", timerSeconds: 0 }
    ]
  },
  "Phở chay nấm": {
    costVnd: 65000, calories: 310, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Bánh phở tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nấm đông cô, nấm đùi gà, nấm kim châm", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Củ cải trắng, cà rốt, su su (ninh nước ngọt)", amount: 500, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Gói gia vị phở (quế, hồi, thảo quả)", amount: 1, unit: "gói", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ninh củ cải trắng, cà rốt và su su với 1.8 lít nước và thảo mộc nướng trong 30 phút lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Ninh nước dùng rau củ phở chay 30 phút.", timerSeconds: 1800 },
      { text: "Áp chảo nấm đùi gà và đông cô với chút nước tương cho dậy mùi thơm.", voiceText: "Bước 2. Áp chảo nấm thơm 4 phút.", timerSeconds: 240 },
      { text: "Trụng bánh phở, xếp nấm, hành ngò và chan nước dùng thật sôi.", voiceText: "Bước 3. Trình bày tô phở chay và chan nước dùng.", timerSeconds: 0 }
    ]
  },
  "Cháo nấm hạt sen chay": {
    costVnd: 55000, calories: 250, spicy: 0, meals: ["Sáng", "Tối"], isVeg: true,
    ingredients: [
      { name: "Gạo tẻ", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hạt sen tươi / khô", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nấm rơm / nấm hương tươi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành boa-rô & tiêu xay", amount: 1, unit: "muỗng canh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Vo gạo và hạt sen, ninh với 1.5 lít nước lửa nhỏ khoảng 25 phút cho mềm nhừ.", voiceText: "Bước 1. Ninh cháo hạt sen 25 phút.", timerSeconds: 1500 },
      { text: "Phi thơm boa-rô, xào nấm với chút nước tương rồi cho vào nồi cháo nấu thêm 5 phút.", voiceText: "Bước 2. Cho nấm xào vào nấu thêm 5 phút.", timerSeconds: 300 },
      { text: "Nêm muối/hạt nêm chay vừa ăn, rắc tiêu và dùng nóng.", voiceText: "Bước 3. Nêm lại và hoàn thành món cháo chay.", timerSeconds: 0 }
    ]
  },
  // ==================== SỬA CÔNG THỨC HẢI SẢN CHI TIẾT (v1.6.1) ====================
  "Mực rim me": {
    costVnd: 135000, calories: 290, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Mực tươi (mực ống hoặc mực trứng)", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Me chín (vắt lấy nước cốt)", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước mắm", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Đường & tương ớt", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi băm, sả băm, ớt hiểm & gừng", amount: 3, unit: "muỗng canh", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Làm sạch mực tươi, bóc màng, rửa với gừng đập dập và chút muối cho hết mùi tanh rồi khứa vảy rồng, cắt khoanh vừa ăn.", voiceText: "Bước 1. Sơ chế sạch mực tươi với gừng và muối rồi cắt khoanh.", timerSeconds: 300 },
      { text: "Trụng sơ mực qua nước sôi có gừng 30 giây rồi vớt ra để thật ráo giúp mực giòn và không ra nước khi rim.", voiceText: "Bước 2. Trụng nhanh mực 30 giây rồi để ráo.", timerSeconds: 60 },
      { text: "Ngâm me chín với 80ml nước nóng, dằm lọc bỏ hạt lấy nước cốt; pha cùng nước mắm, đường và tương ớt.", voiceText: "Bước 3. Lọc nước cốt me và pha sốt chua ngọt.", timerSeconds: 180 },
      { text: "Phi thơm tỏi, sả và ớt băm, cho sốt me vào đun sôi lăn tăn cho sánh nhẹ rồi trút mực vào đảo đều lửa vừa 6–8 phút đến khi sốt áo bóng đẹp.", voiceText: "Bước 4. Phi thơm tỏi sả, nấu sốt me và rim mực 7 phút.", timerSeconds: 420 }
    ]
  },
  "Mực xào dưa chua": {
    costVnd: 125000, calories: 250, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Mực ống tươi", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dưa cải chua (rửa sơ, vắt ráo)", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà chua chín & hành tây", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, cần tây, gừng & tỏi băm", amount: 1, unit: "bó nhỏ", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, dầu hào & đường", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm sạch mực tươi, khứa vảy rồng rồi cắt miếng vừa ăn; ướp với gừng sợi, chút nước mắm và tiêu 10 phút.", voiceText: "Bước 1. Sơ chế và ướp mực tươi 10 phút.", timerSeconds: 600 },
      { text: "Xào nhanh mực trên lửa lớn 2 phút cho săn giòn rồi trút riêng ra đĩa.", voiceText: "Bước 2. Xào nhanh mực lửa lớn 2 phút rồi gắp ra.", timerSeconds: 120 },
      { text: "Phi thơm tỏi, xào cà chua và dưa chua 4 phút, nêm dầu hào và chút đường cho dịu vị chua.", voiceText: "Bước 3. Xào cà chua và dưa chua 4 phút.", timerSeconds: 240 },
      { text: "Cho mực và hành tây, cần tây trở lại đảo đều 2 phút rồi tắt bếp.", voiceText: "Bước 4. Trút mực, cần tây vào đảo nhanh 2 phút rồi tắt bếp.", timerSeconds: 120 }
    ]
  },
  "Bánh canh cua": {
    costVnd: 165000, calories: 440, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt cua biển gỡ sẵn", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi bánh canh bột lọc / bột gạo", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Xương ống heo (hầm nước dùng)", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng cút luộc & chả cá / chả lụa", amount: 12, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Bột năng, dầu điều, hành lá & ngò rí", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần xương heo rồi hầm với 1.6 lít nước trong 35 phút, hớt bọt lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Hầm xương heo 35 phút lấy nước dùng.", timerSeconds: 2100 },
      { text: "Phi thơm hành tỏi với dầu điều rồi xào sơ thịt cua cùng chút nước mắm và tiêu.", voiceText: "Bước 2. Xào thơm thịt cua với dầu điều.", timerSeconds: 240 },
      { text: "Cho sợi bánh canh, trứng cút và nước bột năng pha loãng vào nồi nước dùng khuấy đều cho sánh nhẹ 5 phút.", voiceText: "Bước 3. Nấu sợi bánh canh sánh nhẹ 5 phút.", timerSeconds: 300 },
      { text: "Múc ra tô, xếp thịt cua và chả, rắc hành ngò, tiêu xay và dùng nóng.", voiceText: "Bước 4. Xếp thịt cua và dùng nóng.", timerSeconds: 0 }
    ]
  },
  "Canh sườn hầm củ quả": {
    costVnd: 115000, calories: 260, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Sườn non / Sườn heo chặt khúc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà rốt, khoai tây & củ cải trắng", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, hành lá & ngò rí", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, hạt nêm & tiêu xay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sườn heo qua nước sôi có chút muối và gừng 3 phút, rửa sạch để ráo giúp nước canh trong.", voiceText: "Bước 1. Chần sườn heo 3 phút cho sạch bọt.", timerSeconds: 180 },
      { text: "Hầm sườn với 1.4 lít nước và hành tím đập dập lửa nhỏ khoảng 30 phút, thường xuyên hớt bọt.", voiceText: "Bước 2. Hầm sườn 30 phút cho mềm ngọt.", timerSeconds: 1800 },
      { text: "Cho cà rốt, củ cải rồi khoai tây vào hầm thêm 15–20 phút đến khi củ mềm bùi, nêm nước mắm và hạt nêm vừa ăn.", voiceText: "Bước 3. Hầm củ quả thêm 15 đến 20 phút.", timerSeconds: 1080 },
      { text: "Tắt bếp, rắc hành lá, ngò rí và chút tiêu xay, dùng nóng.", voiceText: "Bước 4. Rắc hành ngò và dùng nóng.", timerSeconds: 0 }
    ]
  },
  "Sườn non kho dứa": {
    costVnd: 120000, calories: 380, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Sườn non heo chặt miếng vừa ăn", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Dứa (thơm) chín cắt lát", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, tỏi băm & ớt tươi", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường nâu & tiêu xay", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Chần sơ sườn non 2 phút, rửa sạch rồi ướp với hành tỏi băm, nước mắm và đường khoảng 15 phút.", voiceText: "Bước 1. Chần sơ và ướp sườn non 15 phút.", timerSeconds: 900 },
      { text: "Thắng nhẹ đường tạo màu cánh gián, cho sườn vào đảo săn rồi thêm nước xâm xấp kho nhỏ lửa 25 phút.", voiceText: "Bước 2. Kho sườn nhỏ lửa 25 phút.", timerSeconds: 1500 },
      { text: "Cho dứa vào kho thêm 8–10 phút cho nước kho sánh lại, rắc tiêu và hành lá.", voiceText: "Bước 3. Cho dứa vào kho sánh lại.", timerSeconds: 540 }
    ]
  },
  "Canh bí xanh nấu sườn": {
    costVnd: 95000, calories: 195, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Sườn non / Sườn heo", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bí xanh (bí đao) gọt vỏ", amount: 500, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, hành lá & ngò rí", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần sườn heo cho sạch, ninh với 1.2 lít nước và hành tím lửa nhỏ 25 phút.", voiceText: "Bước 1. Chần và ninh sườn 25 phút.", timerSeconds: 1500 },
      { text: "Thả bí xanh cắt khoanh vào nấu thêm 8–10 phút cho bí vừa trong và mềm ngọt.", voiceText: "Bước 2. Nấu bí xanh 8 đến 10 phút.", timerSeconds: 540 },
      { text: "Nêm gia vị vừa ăn, rắc hành ngò và tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Nêm nếm và hoàn thành.", timerSeconds: 0 }
    ]
  },
  "Sườn nướng mật ong": {
    costVnd: 130000, calories: 430, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Sườn non heo", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mật ong, dầu hào & nước tương", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Tỏi, hành tím băm & tiêu xay", amount: 30, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch sườn non, ướp với mật ong, dầu hào, nước tương, hành tỏi băm và tiêu ít nhất 30 phút.", voiceText: "Bước 1. Ướp sườn non với sốt mật ong 30 phút.", timerSeconds: 1800 },
      { text: "Nướng nồi chiên không dầu hoặc lò 180°C khoảng 20 phút, giữa chừng lật mặt và phết thêm nước sốt.", voiceText: "Bước 2. Nướng sườn 20 phút ở 180 độ.", timerSeconds: 1200 },
      { text: "Tăng nhiệt 200°C nướng thêm 3–4 phút cho xém vàng óng đẹp mắt.", voiceText: "Bước 3. Nướng xém vàng mặt sườn.", timerSeconds: 240 }
    ]
  }
};
