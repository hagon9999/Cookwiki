// Bếp Wiki v2.4.0 - Bản vá 30 công thức chi tiết từng bước (cho người mới)
// Khắc phục triệt để lỗi thiếu/sai nguyên liệu trong RAW_RECIPES (khổ qua nhồi thịt, thịt bằm, cua đồng, nấm, bún/phở/cuốn, tráng miệng...)
// Cách dùng nhanh: Được nạp trực tiếp qua <script src="./recipes-patch-v2.4.0.js"></script> ngay sau `recipes-extra.js` trong `index.html`.
window.DETAILED_RECIPES = Object.assign(window.DETAILED_RECIPES || {}, {
  // ==================== NHÓM 1: THỊT BẰM / NHỒI / VIÊN / CHẢ (9 MÓN) ====================
  "Canh khổ qua nhồi thịt": {
    costVnd: 95000, calories: 220, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Khổ qua (mướp đắng) trái vừa", amount: 4, unit: "trái", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo xay (nạc vai có chút mỡ)", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mộc nhĩ (nấm mèo) & miến dong ngâm nở", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tím băm, hành lá & ngò rí", amount: 45, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, hạt nêm, đường & tiêu xay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa sạch khổ qua, cắt đôi theo chiều ngang (hoặc rạch dọc 1 đường), dùng muỗng cà phê cạo sạch ruột trắng bên trong (cạo sạch sẽ giảm đắng đáng kể).", voiceText: "Bước 1. Cắt khổ qua và cạo sạch ruột trắng bên trong.", timerSeconds: 300 },
      { text: "Ngâm mộc nhĩ và miến dong nước ấm 10 phút cho nở mềm, rửa sạch rồi băm nhỏ. Giữ lại ít cọng hành lá trụng nước sôi để buộc nếu cắt dọc.", voiceText: "Bước 2. Ngâm nở rồi băm nhỏ mộc nhĩ và miến dong.", timerSeconds: 300 },
      { text: "Trộn thịt heo xay với mộc nhĩ, miến, hành tím băm, 1 muỗng nước mắm, 1/2 muỗng hạt nêm và 1/2 muỗng tiêu xay. Quết đều tay 2 phút cho nhân dai kết dính.", voiceText: "Bước 3. Trộn và quết đều nhân thịt xay cho dai.", timerSeconds: 240 },
      { text: "Dùng muỗng nhồi chặt nhân thịt vào từng khúc khổ qua, gạt phẳng hai đầu để nhân không bung ra khi nấu.", voiceText: "Bước 4. Nhồi chặt nhân thịt vào từng khúc khổ qua.", timerSeconds: 300 },
      { text: "Đun sôi 1,4 lít nước với chút muối, thả khổ qua vào nấu lửa vừa 5 phút (hớt sạch bọt), sau đó hạ lửa nhỏ hầm 25–30 phút đến khi dùng đũa xiên vỏ khổ qua mềm dễ dàng.", voiceText: "Bước 5. Hầm khổ qua lửa nhỏ 25 đến 30 phút và hớt bọt.", timerSeconds: 1680 },
      { text: "Nêm nước mắm/hạt nêm vừa ăn, tắt bếp rồi rắc hành ngò và tiêu xay. Dùng nóng với cơm trắng.", voiceText: "Bước 6. Nêm nếm lại, rắc hành ngò và dùng nóng.", timerSeconds: 0 }
    ]
  },
  "Canh cải xanh gừng thịt bằm": {
    costVnd: 55000, calories: 150, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Cải xanh (cải bẹ xanh)", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Thịt heo bằm", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng tươi thái sợi", amount: 15, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tím băm & gia vị cơ bản", amount: 20, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Rửa sạch cải xanh, cắt khúc 4cm (tách riêng phần cọng và phần lá). Ướp thịt bằm với chút hạt nêm và tiêu 10 phút.", voiceText: "Bước 1. Sơ chế cải xanh và ướp thịt bằm.", timerSeconds: 300 },
      { text: "Phi thơm hành tím và gừng sợi với 1 muỗng dầu ăn, xào săn thịt bằm trên lửa vừa.", voiceText: "Bước 2. Phi thơm hành gừng và xào săn thịt bằm.", timerSeconds: 240 },
      { text: "Đổ 1,2 lít nước vào đun sôi, hớt bọt rồi thả phần cọng cải vào nấu trước 2 phút.", voiceText: "Bước 3. Đun sôi nước và cho cọng cải vào trước.", timerSeconds: 240 },
      { text: "Cho phần lá cải vào nấu thêm 2 phút cho vừa chín xanh, nêm nước mắm vừa ăn rồi tắt bếp.", voiceText: "Bước 4. Cho lá cải vào nấu chín tới và nêm nếm.", timerSeconds: 120 }
    ]
  },
  "Canh rong biển thịt bằm": {
    costVnd: 65000, calories: 145, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Rong biển khô nấu canh", amount: 20, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo bằm", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Đậu hũ non (tùy chọn)", amount: 1, unit: "miếng", aisle: "Rau củ & Nấm" },
      { name: "Gừng băm, dầu mè & gia vị", amount: 20, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm rong biển khô trong nước lạnh 10 phút cho nở mềm, rửa sạch rồi cắt miếng vừa ăn. Không ngâm quá lâu để khỏi nhớt.", voiceText: "Bước 1. Ngâm nở rong biển 10 phút và cắt vừa ăn.", timerSeconds: 600 },
      { text: "Xào săn thịt bằm với chút gừng băm và 1/2 muỗng dầu mè trên lửa vừa (gừng giúp khử tanh rong biển rất tốt).", voiceText: "Bước 2. Xào thịt bằm với gừng và dầu mè.", timerSeconds: 240 },
      { text: "Cho rong biển vào đảo sơ 1 phút rồi đổ 1,2 lít nước vào đun sôi khoảng 5 phút.", voiceText: "Bước 3. Đảo rong biển và đun sôi 5 phút.", timerSeconds: 360 },
      { text: "Thả đậu hũ non cắt khối vào nấu thêm 2 phút, nêm nước mắm/muối vừa ăn rồi tắt bếp.", voiceText: "Bước 4. Thêm đậu hũ non và nêm vừa ăn.", timerSeconds: 120 }
    ]
  },
  "Chả giò (Nem rán) truyền thống": {
    costVnd: 110000, calories: 420, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt heo xay (có chút mỡ)", amount: 300, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng cuốn chả giò", amount: 25, unit: "lá", aisle: "Gia vị & Đồ khô" },
      { name: "Cà rốt, củ sắn (hoặc khoai môn) bào sợi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mộc nhĩ, miến dong ngâm nở băm nhỏ", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà & hành tím băm", amount: 1, unit: "quả", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Vắt thật ráo nước cà rốt/củ sắn bào sợi (bí quyết giúp cuốn chả giò không bị ỉu hay rách bánh khi chiên).", voiceText: "Bước 1. Bào sợi và vắt ráo nước củ quả.", timerSeconds: 300 },
      { text: "Trộn đều thịt xay, rau củ, mộc nhĩ, miến, hành tím, 1 quả trứng gà, 1 muỗng nước mắm và tiêu xay.", voiceText: "Bước 2. Trộn đều toàn bộ nguyên liệu làm nhân.", timerSeconds: 240 },
      { text: "Trải bánh tráng, múc 1 muỗng nhân vừa phải, gấp 2 mép bên rồi cuộn tròn chắc tay (không quá chặt kẻo nứt vỏ khi chiên).", voiceText: "Bước 3. Cuốn chả giò gọn đều tay.", timerSeconds: 600 },
      { text: "Chiên ngập dầu lửa vừa 8–10 phút đến khi vàng giòn đều hai mặt (mẹo giòn lâu: chiên 2 lần lửa).", voiceText: "Bước 4. Chiên vàng giòn chả giò 8 đến 10 phút.", timerSeconds: 540 },
      { text: "Vớt ra giấy thấm dầu, ăn kèm bún, rau sống và nước mắm chua ngọt.", voiceText: "Bước 5. Vớt ráo dầu và thưởng thức với nước mắm chua ngọt.", timerSeconds: 0 }
    ]
  },
  "Thịt viên sốt cà chua": {
    costVnd: 85000, calories: 330, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt heo xay", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cà chua chín", amount: 4, unit: "trái", aisle: "Rau củ & Nấm" },
      { name: "Hành tím, tỏi băm & hành lá", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, tiêu & bột năng", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trộn thịt heo xay với hành tím băm, 1 muỗng nước mắm, chút tiêu và 1 muỗng cà phê bột năng cho viên chắc không vỡ. Viên thành viên tròn cỡ quả chanh nhỏ.", voiceText: "Bước 1. Ướp thịt xay và viên tròn đều tay.", timerSeconds: 360 },
      { text: "Chiên sơ hoặc áp chảo thịt viên trên lửa vừa 4–5 phút cho săn vàng mặt ngoài rồi vớt ra đĩa.", voiceText: "Bước 2. Chiên sơ thịt viên cho săn vàng.", timerSeconds: 300 },
      { text: "Cà chua băm nhỏ, phi thơm hành tỏi rồi xào cà chua với chút muối và 100ml nước đến khi nhừ thành sốt đỏ sánh.", voiceText: "Bước 3. Xào cà chua nhừ thành sốt sánh.", timerSeconds: 360 },
      { text: "Thả thịt viên vào nồi sốt, đun nhỏ lửa 8–10 phút cho thấm đều, nêm lại vừa ăn rồi rắc hành lá.", voiceText: "Bước 4. Rim thịt viên trong sốt cà chua 8 đến 10 phút.", timerSeconds: 540 }
    ]
  },
  "Cháo thịt bằm hành tiêu": {
    costVnd: 55000, calories: 270, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Gạo tẻ (pha thêm chút gạo nếp cho sánh)", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo bằm", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Gừng thái sợi, hành lá & ngò rí", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tím phi, nước mắm & tiêu xay", amount: 2, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Vo sạch gạo, rang sơ trên chảo khô 2 phút cho hạt gạo thơm và khi nấu nhanh nở bung.", voiceText: "Bước 1. Vo và rang sơ gạo 2 phút.", timerSeconds: 180 },
      { text: "Nấu gạo với 1,5 lít nước trên lửa nhỏ khoảng 25–30 phút (hé vung chống trào) đến khi hạt cháo nhừ sánh.", voiceText: "Bước 2. Ninh cháo lửa nhỏ 25 đến 30 phút.", timerSeconds: 1620 },
      { text: "Ướp thịt bằm với nước mắm, tiêu và hành tím, xào tơi nhanh tay trên lửa vừa.", voiceText: "Bước 3. Xào tơi thịt bằm gia vị.", timerSeconds: 180 },
      { text: "Múc cháo nóng ra tô, cho thịt bằm xào, gừng sợi, hành ngò, hành phi và tiêu xay lên trên.", voiceText: "Bước 4. Trình bày tô cháo thịt bằm nóng hổi.", timerSeconds: 0 }
    ]
  },
  "Trứng cút kho thịt bằm": {
    costVnd: 75000, calories: 340, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Trứng cút tươi", amount: 20, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Thịt heo bằm", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Hành tím, tỏi băm & hành lá", amount: 30, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường nâu, nước dừa & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc trứng cút 5–6 phút, ngâm nước lạnh rồi bóc sạch vỏ.", voiceText: "Bước 1. Luộc và bóc vỏ trứng cút.", timerSeconds: 420 },
      { text: "Ướp thịt bằm với hành tỏi băm, 1,5 muỗng nước mắm, 1 muỗng đường và tiêu 10 phút.", voiceText: "Bước 2. Ướp thịt bằm 10 phút.", timerSeconds: 600 },
      { text: "Thắng nhẹ 1 muỗng đường cho lên màu cánh gián, xào săn thịt bằm rồi đổ 150ml nước dừa tươi (hoặc nước lọc) đun sôi.", voiceText: "Bước 3. Xào săn thịt bằm và thêm nước dừa.", timerSeconds: 300 },
      { text: "Cho trứng cút vào kho nhỏ lửa 12–15 phút đến khi nước sánh bóng, rắc hành lá và tiêu.", voiceText: "Bước 4. Kho trứng cút với thịt bằm 12 đến 15 phút.", timerSeconds: 780 }
    ]
  },
  "Bún chả Hà Nội": {
    costVnd: 135000, calories: 490, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt ba chỉ & nạc vai xay", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi sợi nhỏ", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đu đủ xanh & cà rốt (làm đồ chua)", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau sống ăn kèm (xà lách, tía tô, kinh giới)", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, giấm, đường, tỏi ớt & hành tím", amount: 5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thái mỏng thịt ba chỉ; nạc vai xay để viên chả. Ướp cả hai với hành tím băm, nước mắm, đường nâu, dầu hào và tiêu ít nhất 30 phút.", voiceText: "Bước 1. Ướp thịt ba chỉ và chả viên 30 phút.", timerSeconds: 1800 },
      { text: "Làm đồ chua: thái mỏng đu đủ xanh và cà rốt, bóp muối rửa sạch rồi ngâm với nước đường giấm pha nhẹ.", voiceText: "Bước 2. Làm đồ chua đu đủ cà rốt.", timerSeconds: 300 },
      { text: "Nướng thịt và chả viên bằng bếp than hoặc nồi chiên không dầu 190°C khoảng 12–15 phút (lật mặt giữa chừng) cho xém cạnh thơm.", voiceText: "Bước 3. Nướng xém cạnh thịt ba chỉ và chả viên.", timerSeconds: 840 },
      { text: "Pha nước chấm ấm: đun ấm nước lọc với nước mắm, đường và giấm theo vị chua mặn ngọt dịu, thả đồ chua, tỏi ớt băm và thịt nướng vào. Ăn kèm bún và rau sống.", voiceText: "Bước 4. Pha nước chấm ấm và dọn cùng bún rau sống.", timerSeconds: 180 }
    ]
  },
  "Bún thịt nướng": {
    costVnd: 120000, calories: 470, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt nạc vai heo (hoặc ba chỉ)", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả, tỏi, hành tím băm & đậu phộng rang", amount: 80, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đồ chua, dưa leo, xà lách & rau thơm", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, mật ong, dầu hào & hành lá", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thái thịt mỏng bản vừa, ướp với sả băm, tỏi, hành tím, nước mắm, dầu hào, mật ong và chút dầu ăn tối thiểu 30 phút (hoặc qua đêm cho mềm thấm).", voiceText: "Bước 1. Ướp thịt với sả, tỏi và mật ong 30 phút.", timerSeconds: 1800 },
      { text: "Nướng thịt nồi chiên không dầu 190°C khoảng 12–15 phút (hoặc áp chảo lửa vừa) đến khi thịt vàng xém thơm.", voiceText: "Bước 2. Nướng vàng xém thịt.", timerSeconds: 840 },
      { text: "Pha nước mắm chua ngọt tỏi ớt và làm chén mỡ hành nóng.", voiceText: "Bước 3. Pha nước mắm chua ngọt và làm mỡ hành.", timerSeconds: 240 },
      { text: "Xếp rau sống, dưa leo, bún tươi, thịt nướng, đồ chua vào tô, rưới mỡ hành, rắc đậu phộng rang và chan nước mắm.", voiceText: "Bước 4. Trình bày tô bún thịt nướng.", timerSeconds: 0 }
    ]
  },

  // ==================== NHÓM 2: CUA ĐỒNG (2 MÓN) ====================
  "Canh cua mồng tơi mướp": {
    costVnd: 85000, calories: 165, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Cua đồng tươi xay sẵn", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau mồng tơi", amount: 1, unit: "bó", aisle: "Rau củ & Nấm" },
      { name: "Mướp hương non", amount: 1, unit: "trái", aisle: "Rau củ & Nấm" },
      { name: "Hành tím phi, muối & hạt nêm", amount: 20, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hòa cua đồng xay với 1,2 lít nước lạnh và 1/2 muỗng cà phê muối, bóp nhẹ rồi lọc qua rây bỏ xác cua (giữ lại gạch cua vàng riêng).", voiceText: "Bước 1. Lọc kỹ nước cua đồng và để riêng gạch cua.", timerSeconds: 300 },
      { text: "Đặt nồi nước cua lên lửa nhỏ, thỉnh thoảng khuấy đáy nồi theo 1 chiều lúc còn nguội. Khi bắt đầu ấm lên thì ngưng khuấy hoàn toàn để thịt cua đóng tảng.", voiceText: "Bước 2. Nấu lửa nhỏ không khuấy khi nước nóng để cua đóng tảng.", timerSeconds: 480 },
      { text: "Khi riêu cua nổi thành mảng chắc, gạt nhẹ sang một bên rồi thả mướp hương cắt lát vào nấu 2 phút.", voiceText: "Bước 3. Thả mướp hương vào nấu 2 phút.", timerSeconds: 180 },
      { text: "Cho rau mồng tơi vào nấu thêm 2 phút cho chín xanh, phi thơm gạch cua với hành tím rưới lên mặt, nêm vừa ăn rồi tắt bếp.", voiceText: "Bước 4. Cho rau mồng tơi và rưới gạch cua thơm.", timerSeconds: 120 }
    ]
  },
  "Bún riêu cua": {
    costVnd: 130000, calories: 410, spicy: 1, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Cua đồng tươi xay sẵn", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi", amount: 650, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cà chua chín & đậu hũ chiên", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mẻ/giấm bỗng (hoặc me chua), mắm tôm & dầu điều", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Hành lá, rau kinh giới, bắp chuối bào", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Lọc cua đồng với 1,6 lít nước lạnh và chút muối qua rây 2 lần bỏ bã. Đun lửa nhỏ đến khi riêu cua nổi đóng tảng thì vớt riêu ra chén riêng.", voiceText: "Bước 1. Lọc nước cua đồng và đun lửa nhỏ vớt riêu.", timerSeconds: 600 },
      { text: "Phi thơm hành tím với dầu điều, xào cà chua cắt múi cau cho ra màu đỏ đẹp và xào gạch cua riêng cho thơm.", voiceText: "Bước 2. Xào cà chua với dầu điều và gạch cua.", timerSeconds: 300 },
      { text: "Đổ cà chua xào, đậu hũ chiên, nước me/giấm bỗng và chút mắm tôm (lọc sạch cặn) vào nồi nước dùng cua, nấu sôi 10 phút nêm vừa ăn.", voiceText: "Bước 3. Nấu nước dùng riêu cua chua thanh 10 phút.", timerSeconds: 600 },
      { text: "Trụng bún cho vào tô, xếp riêu cua, đậu hũ chiên, chan nước dùng nóng và rắc hành lá. Ăn kèm rau sống và bắp chuối bào.", voiceText: "Bước 4. Trình bày tô bún riêu cua nóng hổi.", timerSeconds: 0 }
    ]
  },

  // ==================== NHÓM 3: BÚN / PHỞ / MÌ / MIẾN / CUỐN (8 MÓN) ====================
  "Bún bò Huế": {
    costVnd: 185000, calories: 480, spicy: 2, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Bắp bò, giò heo & xương ống", amount: 900, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bún tươi sợi to", amount: 700, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sả cây đập dập (5 cây) & hành tây", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Mắm ruốc Huế & sa tế dầu điều", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Rau sống (bắp chuối, giá, rau thơm)", amount: 250, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần xương ống, giò heo và bắp bò qua nước sôi có gừng 5 phút, rửa thật sạch để nước dùng trong không hôi.", voiceText: "Bước 1. Chần sạch xương, giò heo và bắp bò.", timerSeconds: 360 },
      { text: "Hòa 2 muỗng mắm ruốc Huế với 150ml nước lạnh, để lắng 10 phút rồi chắt lấy phần nước trong bên trên (bỏ cặn dưới đáy).", voiceText: "Bước 2. Hòa mắm ruốc và gạn lấy nước trong.", timerSeconds: 180 },
      { text: "Hầm xương và giò heo với 2,5 lít nước, sả cây đập dập và hành tây khoảng 60 phút lửa nhỏ (bắp bò chín mềm vớt ra ngâm nguội thái lát).", voiceText: "Bước 3. Hầm nước dùng sả lửa nhỏ 60 phút.", timerSeconds: 3600 },
      { text: "Cho nước mắm ruốc trong, sa tế dầu điều vào nồi nước dùng, nêm đường phèn và nước mắm cho đậm đà thơm mùi sả ruốc.", voiceText: "Bước 4. Nêm mắm ruốc và sa tế dầu điều.", timerSeconds: 300 },
      { text: "Trụng bún sợi to, xếp giò heo, bắp bò thái mỏng, hành ngò rồi chan nước dùng sôi nóng. Ăn kèm rau sống.", voiceText: "Bước 5. Hoàn thành tô bún bò Huế.", timerSeconds: 0 }
    ]
  },
  "Hủ tiếu Nam Vang": {
    costVnd: 150000, calories: 440, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Xương ống heo (hầm nước dùng)", amount: 500, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tôm tươi, thịt heo bằm & trứng cút", amount: 400, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi hủ tiếu dai", amount: 500, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Củ cải trắng, hành tây & tỏi phi", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Giá đỗ, hẹ & cần tàu", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Chần xương heo sạch bọt rồi hầm với 2 lít nước, củ cải trắng và hành tây khoảng 50–60 phút lửa nhỏ lấy nước dùng ngọt thanh.", voiceText: "Bước 1. Hầm xương heo với củ cải trắng lấy nước ngọt.", timerSeconds: 3000 },
      { text: "Xào săn thịt heo bằm với tỏi phi và chút dầu hào. Luộc chín tôm tươi bóc vỏ và luộc trứng cút bóc vỏ.", voiceText: "Bước 2. Xào thịt bằm, luộc tôm và trứng cút.", timerSeconds: 480 },
      { text: "Nêm nồi nước dùng với muối, đường phèn và hạt nêm cho thanh ngọt vừa miệng.", voiceText: "Bước 3. Nêm nếm lại nước dùng thanh ngọt.", timerSeconds: 180 },
      { text: "Trụng sợi hủ tiếu, giá đỗ cho vào tô, xếp thịt bằm, tôm, trứng cút, rắc tỏi phi, hẹ cần tàu rồi chan nước dùng sôi.", voiceText: "Bước 4. Trình bày tô hủ tiếu Nam Vang.", timerSeconds: 0 }
    ]
  },
  "Mì Quảng gà": {
    costVnd: 135000, calories: 450, spicy: 1, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt gà ta chặt miếng", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Sợi mì Quảng tươi", amount: 600, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nghệ tươi/bột nghệ, hành tỏi băm & dầu điều", amount: 40, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu phộng rang, bánh tráng nướng & trứng cút", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Rau sống (cải con, bắp chuối, rau thơm)", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ướp gà ta với nghệ, hành tỏi băm, nước mắm, tiêu và đường 20 phút cho thấm vàng thơm.", voiceText: "Bước 1. Ướp thịt gà ta với nghệ và hành tỏi.", timerSeconds: 1200 },
      { text: "Phi thơm hành tỏi với dầu điều, cho gà vào xào săn rồi đổ khoảng 700ml nước xâm xấp (nước mì Quảng ít nhưng đậm vị), rim lửa nhỏ 25 phút.", voiceText: "Bước 2. Xào săn và rim gà lấy nước nhưn đậm đà.", timerSeconds: 1500 },
      { text: "Nêm lại hơi đậm hơn canh thường một chút vì sẽ chan ít nước lên mì.", voiceText: "Bước 3. Nêm đậm vị cho nước nhưn gà.", timerSeconds: 120 },
      { text: "Xếp rau sống dưới đáy tô, đặt sợi mì Quảng lên trên, múc gà, trứng cút, chan ít nước nhưn nóng rồi rắc đậu phộng rang và bánh tráng nướng bóp vụn.", voiceText: "Bước 4. Trình bày tô mì Quảng gà.", timerSeconds: 0 }
    ]
  },
  "Miến gà nấu măng": {
    costVnd: 125000, calories: 360, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt gà ta (nửa con)", amount: 650, unit: "g", aisle: "Thịt & Cá" },
      { name: "Miến dong", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Măng khô (hoặc măng tươi)", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nấm hương khô, gừng & hành lá", amount: 60, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Măng khô ngâm nước vo gạo qua đêm rồi luộc 2–3 lần bỏ nước cho hết đắng/mùi hăng, xé sợi vừa ăn. Ngâm nở nấm hương và miến dong.", voiceText: "Bước 1. Sơ chế măng khô, ngâm nở nấm hương và miến.", timerSeconds: 480 },
      { text: "Luộc gà ta với 1,8 lít nước, gừng nướng và hành tím khoảng 25 phút cho chín mềm, vớt ra xé phay.", voiceText: "Bước 2. Luộc gà lấy nước dùng ngọt.", timerSeconds: 1500 },
      { text: "Xào sơ măng và nấm hương với hành tím và chút nước mắm cho thơm, đổ vào nồi nước dùng gà nấu thêm 10 phút.", voiceText: "Bước 3. Xào măng nấm rồi thả vào nồi nước dùng.", timerSeconds: 600 },
      { text: "Trụng miến dong qua nước sôi cho mềm vừa (không ngâm lâu bị nát), xếp thịt gà xé, hành ngò rồi chan nước măng nóng.", voiceText: "Bước 4. Trụng miến và chan nước dùng măng gà.", timerSeconds: 0 }
    ]
  },
  "Mì xào bò rau cải": {
    costVnd: 105000, calories: 430, spicy: 0, meals: ["Sáng", "Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt thăn bò thái mỏng", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mì trứng hoặc mì gói", amount: 3, unit: "vắt", aisle: "Gia vị & Đồ khô" },
      { name: "Cải ngọt (hoặc cải thìa) & hành tây", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào & nước tương", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trụng mì 1,5 phút cho vừa tơi (còn hơi cứng), vớt ra xả nhanh nước lạnh, trộn 1 muỗng dầu ăn cho sợi mì không dính.", voiceText: "Bước 1. Trụng mì vừa tơi và trộn chút dầu ăn.", timerSeconds: 180 },
      { text: "Ướp thịt bò thái mỏng với tỏi băm, dầu hào, chút đường và tiêu 10 phút.", voiceText: "Bước 2. Ướp thịt bò với tỏi và dầu hào.", timerSeconds: 300 },
      { text: "Xào nhanh thịt bò trên lửa lớn 1 phút cho tái mềm rồi trút ra đĩa riêng (bí quyết giúp bò không bị dai).", voiceText: "Bước 3. Xào tái thịt bò lửa lớn rồi trút riêng.", timerSeconds: 120 },
      { text: "Xào cải ngọt và hành tây chín tới, cho mì vào đảo cùng dầu hào và nước tương, cuối cùng trút thịt bò lại đảo đều 20 giây rồi tắt bếp.", voiceText: "Bước 4. Xào rau cải, mì rồi trộn thịt bò.", timerSeconds: 240 }
    ]
  },
  "Hủ tiếu xào thập cẩm": {
    costVnd: 115000, calories: 440, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Sợi hủ tiếu dai", amount: 450, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi, mực & thịt heo (hoặc chả cá)", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Cải thìa, cà rốt & giá đỗ", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, dầu hào, nước tương & tương ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Trụng sơ sợi hủ tiếu dai với nước nóng 1 phút rồi xả ráo, trộn 1 muỗng dầu ăn.", voiceText: "Bước 1. Trụng sơ hủ tiếu cho tơi.", timerSeconds: 180 },
      { text: "Pha sẵn sốt xào: 2 muỗng dầu hào, 1,5 muỗng nước tương, 1 muỗng đường và chút tiêu.", voiceText: "Bước 2. Pha sẵn chén sốt xào.", timerSeconds: 120 },
      { text: "Phi thơm tỏi, xào chín tôm, mực và thịt trên lửa lớn rồi trút ra đĩa.", voiceText: "Bước 3. Xào chín hải sản và thịt trên lửa lớn.", timerSeconds: 240 },
      { text: "Xào cà rốt và cải thìa chín tới, cho hủ tiếu, sốt xào, giá đỗ và hải sản vào đảo nhanh tay lửa lớn 2 phút rồi tắt bếp.", voiceText: "Bước 4. Xào hủ tiếu với rau củ và sốt.", timerSeconds: 180 }
    ]
  },
  "Gỏi cuốn tôm thịt": {
    costVnd: 115000, calories: 290, spicy: 1, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Tôm tươi & thịt ba chỉ luộc", amount: 450, unit: "g", aisle: "Thịt & Cá" },
      { name: "Bánh tráng dẻo cuốn gỏi", amount: 20, unit: "lá", aisle: "Gia vị & Đồ khô" },
      { name: "Bún tươi sợi nhỏ", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Xà lách, rau thơm, hẹ & dưa leo", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tương đen, bơ đậu phộng & đậu phộng rang", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc chín thịt ba chỉ (15–20 phút) ngâm nước lạnh thái lát mỏng. Luộc tôm với chút muối 3 phút, bóc vỏ chẻ đôi theo chiều dọc.", voiceText: "Bước 1. Luộc chín thịt ba chỉ và tôm tươi.", timerSeconds: 900 },
      { text: "Pha tương chấm: nấu nhẹ tương đen với ít nước, bơ đậu phộng và đường cho sánh mịn, rắc đậu phộng rang.", voiceText: "Bước 2. Pha tương chấm đậu phộng.", timerSeconds: 240 },
      { text: "Làm ẩm nhanh bánh tráng, xếp xà lách, rau thơm, bún, thịt ba chỉ, cuộn nửa vòng rồi đặt tôm mặt đỏ xuống dưới và lá hẹ thò ra, cuộn kín chắc tay.", voiceText: "Bước 3. Cuốn gỏi tôm thịt đẹp mắt.", timerSeconds: 600 }
    ]
  },
  "Bò bía mặn": {
    costVnd: 85000, calories: 310, spicy: 1, meals: ["Ăn vặt", "Trưa"], isVeg: false,
    ingredients: [
      { name: "Củ sắn (củ đậu) & cà rốt bào sợi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Lạp xưởng & trứng gà", amount: 200, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tôm khô (tép sấy) ngâm mềm", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng dẻo & xà lách, rau quế", amount: 20, unit: "lá", aisle: "Rau củ & Nấm" },
      { name: "Tương đen, tương ớt & đậu phộng rang", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào củ sắn và cà rốt bào sợi với ít muối và tôm khô đến khi mềm ráo nước (để nguội).", voiceText: "Bước 1. Xào mềm củ sắn, cà rốt với tôm khô.", timerSeconds: 360 },
      { text: "Chiên hoặc luộc chín lạp xưởng rồi thái lát xéo mỏng. Đánh trứng tráng mỏng rồi thái sợi.", voiceText: "Bước 2. Làm chín lạp xưởng và trứng tráng thái sợi.", timerSeconds: 360 },
      { text: "Cuốn bánh tráng với xà lách, rau quế, củ sắn xào, trứng sợi và lạp xưởng. Chấm tương đen đậu phộng pha tương ớt.", voiceText: "Bước 3. Cuốn bò bía mặn và pha tương chấm.", timerSeconds: 480 }
    ]
  },

  // ==================== NHÓM 4: NẤM / CHAY / XÀO TRỨNG (7 MÓN) ====================
  "Nấm đùi gà xào sả ớt": {
    costVnd: 65000, calories: 165, spicy: 1, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Nấm đùi gà tươi", amount: 400, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Sả băm & ớt sừng băm", amount: 45, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu hào chay & đường", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Rửa nhanh nấm đùi gà với nước muối loãng (không ngâm lâu), thái lát dọc hoặc khứa caro để dễ thấm gia vị.", voiceText: "Bước 1. Sơ chế và thái nấm đùi gà.", timerSeconds: 240 },
      { text: "Phi thơm sả băm và ớt băm trên lửa vừa đến khi vàng dậy mùi thơm.", voiceText: "Bước 2. Phi thơm sả băm và ớt.", timerSeconds: 180 },
      { text: "Tăng lửa lớn, cho nấm đùi gà vào xào nhanh tay 4–5 phút, nêm nước tương, dầu hào chay và chút đường đảo đều cho ráo nước rồi tắt bếp.", voiceText: "Bước 3. Xào nấm đùi gà lửa lớn 4 đến 5 phút.", timerSeconds: 300 }
    ]
  },
  "Canh kim chi đậu hũ": {
    costVnd: 70000, calories: 180, spicy: 2, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Kim chi cải thảo (kèm nước kim chi)", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ non", amount: 1, unit: "hộp", aisle: "Rau củ & Nấm" },
      { name: "Nấm kim châm & hành boa rô/hành lá", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tương ớt Hàn Quốc (tùy chọn) & gia vị", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Xào sơ kim chi với chút dầu ăn (và 1 muỗng tương ớt nếu thích đậm cay) trên lửa vừa 3 phút cho thơm.", voiceText: "Bước 1. Xào thơm kim chi 3 phút.", timerSeconds: 240 },
      { text: "Đổ 1 lít nước và nước kim chi vào đun sôi khoảng 8 phút cho nước canh chua cay đậm đà.", voiceText: "Bước 2. Đun sôi nước canh kim chi 8 phút.", timerSeconds: 480 },
      { text: "Thả nhẹ đậu hũ non cắt khoanh và nấm kim châm vào nấu thêm 3 phút, nêm lại vừa ăn rồi rắc hành lá.", voiceText: "Bước 3. Cho đậu hũ non, nấm kim châm và nêm nếm.", timerSeconds: 180 }
    ]
  },
  "Bầu xào trứng": {
    costVnd: 40000, calories: 185, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Quả bầu non", amount: 450, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Trứng gà", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Hành tím băm, hành lá & nước mắm", amount: 25, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Gọt vỏ bầu non, bỏ ruột mềm nếu già rồi thái sợi hoặc miếng mỏng vừa ăn.", voiceText: "Bước 1. Gọt vỏ và thái sợi bầu non.", timerSeconds: 240 },
      { text: "Phi thơm hành tím, xào bầu trên lửa vừa 3–4 phút cho bầu vừa chín tới và ra nước ngọt.", voiceText: "Bước 2. Xào bầu chín tới trên lửa vừa.", timerSeconds: 240 },
      { text: "Đánh tan 2 quả trứng gà, rưới đều lên chảo bầu đảo đều tay đến khi trứng chín bám đều quanh sợi bầu, nêm nước mắm, rắc hành lá và tiêu.", voiceText: "Bước 3. Rưới trứng gà đảo đều và nêm vừa ăn.", timerSeconds: 150 }
    ]
  },
  "Mướp đắng (khổ qua) xào trứng": {
    costVnd: 42000, calories: 190, spicy: 0, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Khổ qua (mướp đắng)", amount: 3, unit: "trái", aisle: "Rau củ & Nấm" },
      { name: "Trứng gà", amount: 3, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Hành tím băm, hành lá & gia vị", amount: 25, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Cắt đôi khổ qua, cạo sạch ruột trắng rồi bào lát mỏng. Ngâm nước đá pha chút muối 10 phút giúp giảm đắng và giữ độ giòn.", voiceText: "Bước 1. Bào mỏng khổ qua và ngâm nước đá muối.", timerSeconds: 300 },
      { text: "Vớt khổ qua để thật ráo. Phi thơm hành tím, xào khổ qua lửa lớn 3 phút cho xanh bóng.", voiceText: "Bước 2. Xào nhanh khổ qua lửa lớn 3 phút.", timerSeconds: 180 },
      { text: "Đổ trứng gà đánh tan vào đảo nhẹ đến khi trứng chín tơi bám quanh khổ qua, nêm nước mắm và tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Cho trứng vào đảo tơi và nêm nếm.", timerSeconds: 150 }
    ]
  },
  "Đậu hũ ky kho tiêu": {
    costVnd: 55000, calories: 250, spicy: 1, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Tàu hũ ky (váng đậu) lá tươi hoặc khô", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, đường nâu, dầu hào chay & nước màu", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Tiêu xanh/tiêu xay & hành boa rô", amount: 20, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nếu dùng tàu hũ ky khô thì ngâm nước ấm 10 phút cho mềm, cắt miếng vuông rồi chiên sơ vàng hai mặt để khi kho không nát.", voiceText: "Bước 1. Cắt miếng và chiên sơ tàu hũ ky.", timerSeconds: 300 },
      { text: "Phi thơm hành boa rô, pha sốt kho gồm nước tương, dầu hào chay, đường nâu và 100ml nước đun sôi.", voiceText: "Bước 2. Pha và đun sôi sốt kho.", timerSeconds: 180 },
      { text: "Cho tàu hũ ky vào kho nhỏ lửa 10–12 phút đến khi sốt sánh kẹo, rắc thật nhiều tiêu xay rồi tắt bếp.", voiceText: "Bước 3. Kho tàu hũ ky nhỏ lửa và rắc tiêu.", timerSeconds: 660 }
    ]
  },
  "Chả giò chay": {
    costVnd: 65000, calories: 320, spicy: 0, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Khoai môn, cà rốt & củ sắn bào sợi", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ trắng bóp nhuyễn vắt ráo", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nấm mèo (mộc nhĩ) & miến dong ngâm nở", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bánh tráng cuốn chả giò & hành boa rô", amount: 20, unit: "lá", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Vắt thật ráo nước khoai môn, cà rốt, củ sắn bào sợi và đậu hũ trắng.", voiceText: "Bước 1. Vắt thật ráo nước rau củ và đậu hũ.", timerSeconds: 300 },
      { text: "Trộn đều rau củ, đậu hũ, nấm mèo, miến dong cắt nhỏ, hành boa rô phi thơm, hạt nêm chay và tiêu xay.", voiceText: "Bước 2. Trộn nhân chả giò chay.", timerSeconds: 240 },
      { text: "Cuốn gọn chắc tay vào bánh tráng, chiên ngập dầu lửa vừa 8–10 phút đến khi vàng giòn rồi vớt ra giấy thấm dầu.", voiceText: "Bước 3. Cuốn và chiên vàng giòn chả giò chay.", timerSeconds: 600 }
    ]
  },
  "Miến xào chay thập cẩm": {
    costVnd: 60000, calories: 310, spicy: 0, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Miến dong", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nấm hương, cà rốt & cải thìa", amount: 250, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu hũ chiên cắt sợi", amount: 100, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu hào chay, dầu mè & tiêu", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm miến dong trong nước ấm 5 phút (không ngâm mềm nhũn), vớt ráo trộn 1 muỗng dầu ăn cho miến tơi.", voiceText: "Bước 1. Ngâm miến vừa mềm rồi trộn chút dầu ăn.", timerSeconds: 300 },
      { text: "Xào chín nấm hương, cà rốt, cải thìa và đậu hũ chiên với chút hạt nêm chay.", voiceText: "Bước 2. Xào chín rau củ, nấm và đậu hũ.", timerSeconds: 240 },
      { text: "Cho miến vào đảo đều với nước tương và dầu hào chay lửa vừa 2–3 phút, rưới chút dầu mè và tiêu xay trước khi tắt bếp.", voiceText: "Bước 3. Đảo miến với nước tương và dầu mè.", timerSeconds: 180 }
    ]
  },

  // ==================== NHÓM 5: TRÁNG MIỆNG (4 MÓN) ====================
  "Sương sáo đường phèn": {
    costVnd: 35000, calories: 130, spicy: 0, meals: ["Ăn vặt"], isVeg: true,
    ingredients: [
      { name: "Bột sương sáo đen", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường phèn", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hạt chia hoặc dầu chuối (tùy chọn)", amount: 10, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Khuấy tan 50g bột sương sáo đen với 1 lít nước lạnh (hòa nguội trước khi bật bếp để không vón cục), nghỉ 5 phút.", voiceText: "Bước 1. Khuấy tan bột sương sáo trong nước lạnh.", timerSeconds: 300 },
      { text: "Bắc lên bếp lửa vừa, khuấy liên tục đến khi hỗn hợp sôi sánh bóng rồi hạ nhỏ lửa khuấy thêm 2 phút.", voiceText: "Bước 2. Khuấy liên tục đến khi sôi sánh.", timerSeconds: 360 },
      { text: "Đổ khuôn để nguội hoàn toàn rồi làm lạnh 2 giờ. Cắt hạt lựu ăn cùng nước đường phèn lạnh và hạt chia.", voiceText: "Bước 3. Đổ khuôn làm lạnh rồi cắt ăn với nước đường phèn.", timerSeconds: 0 }
    ]
  },
  "Chè cao linh quy": {
    costVnd: 45000, calories: 140, spicy: 0, meals: ["Ăn vặt"], isVeg: true,
    ingredients: [
      { name: "Bột cao linh quy", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mật ong hoặc đường phèn", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sữa tươi không đường / nước cốt dừa (tùy chọn)", amount: 150, unit: "ml", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Hòa tan 50g bột cao linh quy với 1 lít nước lạnh đến khi mượt không còn cục bột.", voiceText: "Bước 1. Hòa tan bột cao linh quy với nước lạnh.", timerSeconds: 180 },
      { text: "Đun lửa vừa khuấy liên tục đến khi sôi lăn tăn khoảng 2 phút thì tắt bếp.", voiceText: "Bước 2. Khuấy sôi lăn tăn 2 phút.", timerSeconds: 300 },
      { text: "Đổ ra chén nhỏ, để nguội cho đông mịn rồi làm lạnh. Khi ăn chan mật ong hoặc sữa tươi lạnh để dịu vị thảo mộc.", voiceText: "Bước 3. Làm lạnh và chan mật ong khi ăn.", timerSeconds: 0 }
    ]
  },
  "Chè trôi nước": {
    costVnd: 55000, calories: 295, spicy: 0, meals: ["Ăn vặt"], isVeg: true,
    ingredients: [
      { name: "Bột nếp", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đậu xanh không vỏ", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường thốt nốt (hoặc đường vàng) & gừng tươi", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt dừa & mè rang", amount: 150, unit: "ml", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm đậu xanh 2 giờ rồi hấp chín, giã nhuyễn xào với ít đường và dầu hành thành viên nhân tròn.", voiceText: "Bước 1. Hấp chín đậu xanh và vo viên nhân.", timerSeconds: 900 },
      { text: "Nhồi 250g bột nếp với nước ấm (rót từ từ khoảng 190ml) đến khi khối bột dẻo mịn không dính tay.", voiceText: "Bước 2. Nhồi bột nếp với nước ấm cho dẻo mịn.", timerSeconds: 360 },
      { text: "Bọc kín nhân đậu xanh vào vỏ bột nếp, vo tròn. Luộc trong nồi nước sôi đến khi viên bánh nổi lên mặt 1–2 phút thì vớt ra ngâm nước lạnh.", voiceText: "Bước 3. Vo viên trôi nước và luộc chín nổi.", timerSeconds: 480 },
      { text: "Nấu 800ml nước với đường thốt nốt và gừng thái sợi cho tan thơm, thả viên trôi nước vào đun lửa nhỏ 5 phút. Chan nước cốt dừa và rắc mè rang khi ăn.", voiceText: "Bước 4. Nấu nước đường gừng và chan nước cốt dừa.", timerSeconds: 300 }
    ]
  },
  "Sữa chua nếp cẩm": {
    costVnd: 55000, calories: 260, spicy: 0, meals: ["Ăn vặt"], isVeg: true,
    ingredients: [
      { name: "Gạo nếp cẩm", amount: 200, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sữa chua (có đường hoặc không đường)", amount: 4, unit: "hũ", aisle: "Trứng & Sữa" },
      { name: "Nước cốt dừa & đường cát", amount: 150, unit: "ml", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Vo nhẹ nếp cẩm, ngâm nước ấm 3–4 giờ cho hạt mềm (tiết kiệm thời gian nấu).", voiceText: "Bước 1. Vo và ngâm nếp cẩm cho mềm.", timerSeconds: 300 },
      { text: "Nấu nếp cẩm với 800ml nước và lá dứa lửa nhỏ 30–35 phút, thỉnh thoảng khuấy đáy nồi đến khi hạt nở mềm sánh.", voiceText: "Bước 2. Ninh nếp cẩm lửa nhỏ 30 đến 35 phút.", timerSeconds: 1800 },
      { text: "Cho đường vào nếp cẩm khuấy tan, để nguội hẳn rồi múc ra ly cùng sữa chua, nước cốt dừa và đá bào.", voiceText: "Bước 3. Trộn đường để nguội rồi ăn kèm sữa chua.", timerSeconds: 120 }
    ]
  },

  // ==================== NHÓM 6: BỔ SUNG TỪ RÀ SOÁT AUDIT (2 MÓN) ====================
  "Thịt ba chỉ xào kim chi": {
    costVnd: 95000, calories: 390, spicy: 2, meals: ["Trưa", "Tối"], isVeg: false,
    ingredients: [
      { name: "Thịt ba chỉ heo thái lát mỏng", amount: 350, unit: "g", aisle: "Thịt & Cá" },
      { name: "Kim chi cải thảo (kèm 3 muỗng nước kim chi)", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tây, tỏi băm & hành lá", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tương ớt Hàn Quốc (Gochujang), nước tương & đường", amount: 2.5, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" },
      { name: "Dầu mè & mè rang", amount: 1, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Thái mỏng thịt ba chỉ (để ngăn đá 15 phút trước khi thái sẽ dễ cắt mỏng đều). Vắt nhẹ kim chi cho ráo nước, giữ lại khoảng 3 muỗng canh nước kim chi.", voiceText: "Bước 1. Thái mỏng thịt ba chỉ và tách riêng nước kim chi.", timerSeconds: 300 },
      { text: "Áp chảo thịt ba chỉ trên lửa vừa không cần nhiều dầu khoảng 4–5 phút đến khi thịt ra bớt mỡ và hơi xém vàng cạnh.", voiceText: "Bước 2. Áp chảo thịt ba chỉ cho xém vàng cạnh.", timerSeconds: 300 },
      { text: "Cho tỏi băm và hành tây cắt múi cau vào đảo thơm 1 phút, sau đó trút kim chi vào xào chung trên lửa vừa lớn 3–4 phút.", voiceText: "Bước 3. Xào chung thịt với tỏi, hành tây và kim chi.", timerSeconds: 240 },
      { text: "Thêm nước kim chi, 1 muỗng tương ớt Hàn Quốc, 1 muỗng nước tương và 1 muỗng cà phê đường (giảm vị chua gắt), đảo đều 2 phút cho sốt áo bóng.", voiceText: "Bước 4. Nêm sốt kim chi, tương ớt và đường cho hài hòa.", timerSeconds: 150 },
      { text: "Tắt bếp, rưới chút dầu mè, rắc hành lá và mè rang lên trên. Dùng nóng với cơm trắng rất bắt vị.", voiceText: "Bước 5. Rưới dầu mè, rắc hành lá và dùng nóng.", timerSeconds: 0 }
    ]
  },
  "Đậu hũ non hấp nấm": {
    costVnd: 55000, calories: 165, spicy: 0, meals: ["Trưa", "Tối"], isVeg: true,
    ingredients: [
      { name: "Đậu hũ non (loại hộp mềm mịn)", amount: 2, unit: "hộp", aisle: "Rau củ & Nấm" },
      { name: "Nấm đông cô tươi & nấm kim châm", amount: 200, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Cà rốt tỉa hoa/thái sợi & hành boa rô", amount: 60, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước tương, dầu hào chay, dầu mè & bột năng", amount: 3, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Nhẹ tay lấy đậu hũ non ra đĩa sâu lòng, cắt khoanh dày vừa ăn. Ngâm rửa nhanh nấm đông cô (thái lát) và nấm kim châm (cắt gốc, tách nhỏ).", voiceText: "Bước 1. Cắt đậu hũ non xếp vào đĩa và sơ chế nấm.", timerSeconds: 300 },
      { text: "Xếp nấm đông cô, nấm kim châm và cà rốt lên quanh hoặc phủ trên mặt đậu hũ non.", voiceText: "Bước 2. Xếp nấm và cà rốt lên mặt đậu hũ.", timerSeconds: 180 },
      { text: "Pha sốt: 2 muỗng nước tương, 1 muỗng dầu hào chay, 1/2 muỗng đường, 60ml nước và 1 muỗng cà phê bột năng khuấy tan (hoặc hấp trước rồi rưới sốt).", voiceText: "Bước 3. Pha chén sốt nước tương dầu hào chay.", timerSeconds: 120 },
      { text: "Đem hấp cách thủy lửa vừa 8–10 phút đến khi nấm chín ngọt. Lấy nước tiết ra trong đĩa hòa với phần sốt, đun sôi nhẹ cho sánh rồi rưới đều lên mặt đậu hũ, thêm dầu mè và hành boa rô.", voiceText: "Bước 4. Hấp đậu hũ nấm 8 đến 10 phút rồi rưới sốt sánh.", timerSeconds: 540 }
    ]
  }
});
