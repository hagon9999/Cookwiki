// Bếp Wiki - Đợt 11 (v2.2.0): 15 món Làm bánh hot trend giới trẻ + 9 món Hot trend MXH đã kiểm chứng
// Bản nâng cấp hướng dẫn chi tiết từng bước (mức lửa, thời gian, dấu hiệu chín, mẹo tránh hỏng) cho người mới.
window.REGIONAL_RECIPES = (window.REGIONAL_RECIPES || []).concat([
  // ==================== LÀM BÁNH - KHÔNG CẦN LÒ NƯỚNG (8 món) ====================
  {
    title: "Tiramisu hộp (kiểu Douyin)", category: "Làm bánh", emoji: "🍰", cookTime: 35, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 95000, calories: 380, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Bánh quy champagne (sampa)", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Phô mai mascarpone (hoặc cream cheese)", amount: 200, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Kem tươi whipping cream (lạnh)", amount: 200, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Đường xay", amount: 45, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cà phê đen pha đặc & bột cacao", amount: 115, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trái cây tươi trang trí (dâu, nho, xoài)", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Pha 100ml cà phê đen đặc, đổ ra chén rộng rồi để nguội hoàn toàn. Để mascarpone ở nhiệt độ phòng 15 phút cho mềm.", voiceText: "Bước 1. Pha cà phê đặc để nguội và để mềm phô mai.", timerSeconds: 300 },
      { text: "Cho whipping cream thật lạnh và 45g đường xay vào tô khô sạch, đánh tốc độ vừa 2–3 phút đến khi kem đặc sánh, tạo vân mềm. Mẹo nhỏ: không đánh quá tay kẻo kem tách nước.", voiceText: "Bước 2. Đánh kem tươi với đường đến khi tạo vân mềm.", timerSeconds: 180 },
      { text: "Cho mascarpone mềm vào tô kem, dùng phới lồng trộn nhẹ theo vòng tròn đến khi hỗn hợp mịn mượt không lợn cợn.", voiceText: "Bước 3. Trộn đều phô mai vào kem tươi cho mịn.", timerSeconds: 120 },
      { text: "Cầm từng thanh bánh sampa nhúng nhanh vào cà phê đúng 1 giây mỗi mặt (nhúng lâu bánh sẽ nhão), xếp kín lớp đáy hộp.", voiceText: "Bước 4. Nhúng nhanh bánh quy vào cà phê và xếp đáy hộp.", timerSeconds: 180 },
      { text: "Phủ một lớp kem phô mai dày 1,5–2cm lên bánh, thêm lát trái cây tươi rồi lặp lại thêm 1 lớp bánh và 1 lớp kem nữa.", voiceText: "Bước 5. Phủ kem và xếp lớp thứ hai.", timerSeconds: 180 },
      { text: "Đậy nắp hộp, cất ngăn mát tủ lạnh tối thiểu 3–4 giờ cho bánh mềm thấm. Ngay trước khi ăn mới rắc bột cacao qua rây để bột không bị ẩm.", voiceText: "Bước 6. Làm lạnh 3 đến 4 giờ rồi rắc cacao trước khi ăn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh mochi chấm kem sữa", category: "Làm bánh", emoji: "🍡", cookTime: 30, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 65000, calories: 290, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Bột nếp", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột bắp", amount: 35, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sữa tươi không đường", amount: 250, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Whipping cream & sữa đặc (làm sốt kem)", amount: 150, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Bơ lạt & đường cát", amount: 50, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Bột cacao, matcha hoặc vụn bánh Oreo", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cho bột nếp, bột bắp, 35g đường và sữa tươi vào tô, khuấy đều rồi lọc qua rây cho hỗn hợp thật mịn không vón cục.", voiceText: "Bước 1. Trộn bột nếp, bột bắp, đường và sữa rồi lọc rây.", timerSeconds: 180 },
      { text: "Bọc màng bọc thực phẩm chịu nhiệt lên mặt tô (châm 3 lỗ nhỏ thoát hơi), hấp cách thủy lửa vừa 18–20 phút.", voiceText: "Bước 2. Hấp cách thủy 18 đến 20 phút.", timerSeconds: 1140 },
      { text: "Kiểm tra thấy khối bột chuyển trong và không còn dính nước trắng ở giữa là chín. Để nguội bớt 3 phút rồi cho 15g bơ lạt vào.", voiceText: "Bước 3. Kiểm tra bột chín trong rồi thêm bơ lạt.", timerSeconds: 180 },
      { text: "Đeo găng tay chống dính, nhồi và kéo gập bột khoảng 5 phút đến khi khối mochi bóng mịn, đàn hồi và kéo sợi dẻo.", voiceText: "Bước 4. Nhồi và kéo gập bột 5 phút cho dẻo mịn.", timerSeconds: 300 },
      { text: "Đánh nhẹ whipping cream với 1 muỗng sữa đặc và một nhúm muối nhỏ đến khi hơi sánh (dạng sốt rót được, không đánh đặc như kem bánh).", voiceText: "Bước 5. Làm sốt kem sữa sánh nhẹ.", timerSeconds: 120 },
      { text: "Ngắt mochi thành viên vừa ăn, áo qua bột cacao/matcha hoặc vụn Oreo rồi chấm cùng sốt kem sữa mát lạnh.", voiceText: "Bước 6. Áo bột và chấm sốt kem sữa.", timerSeconds: 0 }
    ]
  },
  {
    title: "Mochi nhân kem lạnh trái cây", category: "Làm bánh", emoji: "🍧", cookTime: 40, difficulty: "Trung bình", region: "Làm bánh", isVeg: false,
    costVnd: 78000, calories: 260, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Bột nếp", amount: 140, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột bắp (30g làm vỏ + 30g bột áo)", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sữa tươi không đường", amount: 220, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Whipping cream lạnh", amount: 200, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Đường xay & 10g bơ lạt", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Xoài chín, dâu tây hoặc sầu riêng", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Cho 30g bột bắp lên chảo khô, đảo lửa nhỏ 3–4 phút cho bột chín thơm (không để ngả vàng) để làm bột áo chống dính.", voiceText: "Bước 1. Rang chín 30 gam bột bắp làm bột áo.", timerSeconds: 210 },
      { text: "Khuấy tan bột nếp, 30g bột bắp còn lại, 25g đường và sữa tươi, lọc qua rây rồi hấp cách thủy 18 phút đến khi bột trong.", voiceText: "Bước 2. Hấp vỏ mochi trong 18 phút.", timerSeconds: 1080 },
      { text: "Khi bột còn ấm, nhồi đều với 10g bơ lạt khoảng 5 phút cho dẻo mịn. Đợi nguội hẳn mới đem cán để kem không chảy.", voiceText: "Bước 3. Nhồi bột với bơ rồi để nguội hẳn.", timerSeconds: 300 },
      { text: "Đánh whipping cream lạnh với 25g đường xay đến khi bông cứng, úp ngược tô không rơi. Cắt trái cây thành khối nhỏ 2cm.", voiceText: "Bước 4. Đánh bông cứng kem tươi và cắt trái cây.", timerSeconds: 240 },
      { text: "Rắc bột áo ra bàn, cán từng viên bột mỏng 3mm (đường kính khoảng 10cm), đặt vào chén nhỏ, múc kem – trái cây – kem rồi túm kín mép.", voiceText: "Bước 5. Cán vỏ mochi và bọc nhân kem trái cây.", timerSeconds: 360 },
      { text: "Úp ngược bánh ra màng bọc thực phẩm, gói kín và để ngăn mát 2 giờ trước khi cắt đôi thưởng thức.", voiceText: "Bước 6. Gói kín và làm lạnh 2 giờ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Panna Cotta trái cây nhiệt đới", category: "Làm bánh", emoji: "🍮", cookTime: 20, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 60000, calories: 230, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Whipping cream", amount: 250, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Sữa tươi không đường", amount: 200, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Gelatin (bột hoặc lá)", amount: 10, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường cát", amount: 40, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Chanh dây, dâu tây hoặc xoài chín", amount: 150, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Ngâm 10g gelatin với 40ml nước lạnh trong 10 phút cho nở mềm hoàn toàn.", voiceText: "Bước 1. Ngâm nở gelatin trong nước lạnh 10 phút.", timerSeconds: 600 },
      { text: "Cho sữa tươi, whipping cream và 40g đường vào nồi, đun lửa nhỏ khuấy nhẹ đến khi hơi ấm nóng khoảng 60°C (có hơi nhẹ bốc lên, tuyệt đối không đun sôi).", voiceText: "Bước 2. Đun ấm sữa và kem tươi không để sôi.", timerSeconds: 240 },
      { text: "Tắt bếp, cho gelatin đã ngâm vào khuấy đều 1 phút cho tan hẳn. Lọc qua rây cho mịn mượt.", voiceText: "Bước 3. Tắt bếp và khuấy tan gelatin.", timerSeconds: 90 },
      { text: "Rót ra 4–5 hũ thủy tinh nhỏ, đợi nguội hẳn rồi cất ngăn mát tủ lạnh 3–4 giờ cho đông núng nính.", voiceText: "Bước 4. Rót ra hũ và làm lạnh 3 đến 4 giờ.", timerSeconds: 120 },
      { text: "Làm sốt mặt bánh: sên nước cốt chanh dây (hoặc trái cây xay) với 1–2 muỗng đường lửa nhỏ 3 phút, để nguội hoàn toàn mới rưới lên mặt bánh.", voiceText: "Bước 5. Sên sốt trái cây để nguội rồi rưới lên mặt.", timerSeconds: 180 }
    ]
  },
  {
    title: "Bánh flan (caramel) mềm mịn", category: "Làm bánh", emoji: "🍮", cookTime: 35, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 45000, calories: 210, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Trứng gà ta", amount: 4, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Sữa tươi không đường", amount: 350, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Sữa đặc", amount: 100, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Đường cát (làm caramel)", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nước cốt chanh tươi", amount: 1, unit: "muỗng cà phê", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Cho 60g đường và 2 muỗng nước vào nồi, đun lửa vừa không khuấy. Khi đường chuyển màu vàng hổ phách, tắt bếp nhỏ thêm vài giọt chanh rồi tráng mỏng đáy các khuôn.", voiceText: "Bước 1. Thắng caramel màu hổ phách tráng đáy khuôn.", timerSeconds: 300 },
      { text: "Đập 4 quả trứng gà vào tô, khuấy nhẹ nhàng theo 1 chiều cho tan (mẹo: không đánh nổi bọt khí, đó là lý do bánh flan hay bị rỗ).", voiceText: "Bước 2. Khuấy nhẹ trứng một chiều không tạo bọt.", timerSeconds: 120 },
      { text: "Đun ấm sữa tươi và sữa đặc (khoảng 50°C, không sôi), rót từ từ vào tô trứng vừa rót vừa khuấy đều.", voiceText: "Bước 3. Hâm ấm sữa rồi rót từ từ vào trứng.", timerSeconds: 180 },
      { text: "Lọc hỗn hợp qua rây mịn ít nhất 2 lần, rót nhẹ vào khuôn (hớt bỏ bọt mặt nếu có) rồi đậy nắp kín hoặc bọc giấy bạc.", voiceText: "Bước 4. Lọc qua rây 2 lần và đậy kín khuôn.", timerSeconds: 180 },
      { text: "Hấp cách thủy trên lửa thật nhỏ (nước chỉ sôi lăn tăn) 20–25 phút. Cứ 5 phút mở nắp xả hơi 1 lần để nước không nhỏ xuống bánh.", voiceText: "Bước 5. Hấp lửa nhỏ 20 đến 25 phút và xả hơi định kỳ.", timerSeconds: 1320 },
      { text: "Xiên tăm vào giữa thấy khô là chín. Để nguội hẳn rồi cất tủ lạnh 2 giờ trước khi úp ngược ra đĩa.", voiceText: "Bước 6. Thử tăm chín và làm lạnh 2 giờ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh rán Doremon (Dorayaki)", category: "Làm bánh", emoji: "🥞", cookTime: 25, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 42000, calories: 245, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Bột mì đa dụng", amount: 140, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột nở (baking powder)", amount: 5, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Sữa tươi không đường", amount: 100, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Mật ong & đường cát", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Nhân đậu đỏ sên / kem phô mai / socola", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Đánh tan 2 quả trứng gà với 45g đường và 1,5 muỗng mật ong đến khi đường tan và hỗn hợp hơi sáng màu.", voiceText: "Bước 1. Đánh tan trứng với đường và mật ong.", timerSeconds: 180 },
      { text: "Rây bột mì và bột nở vào tô trứng, trộn nhẹ cho mượt. Thêm sữa tươi vào khuấy đều rồi bọc kín cho bột nghỉ 15 phút.", voiceText: "Bước 2. Trộn bột mì, sữa tươi và để nghỉ 15 phút.", timerSeconds: 900 },
      { text: "Làm nóng chảo chống dính trên lửa nhỏ. Mẹo nhỏ: không để chảo dính dầu thừa (nếu có thì dùng khăn giấy lau khô) để mặt bánh vàng nâu đều đẹp.", voiceText: "Bước 3. Làm nóng chảo chống dính khô trên lửa nhỏ.", timerSeconds: 120 },
      { text: "Múc 1 vá bột đổ thẳng từ trên xuống giữa chảo để bánh tự chảy tròn. Rán 1,5–2 phút đến khi bề mặt nổi nhiều bọt khí li ti và rìa se lại.", voiceText: "Bước 4. Đổ bột tròn và rán đến khi mặt nổi bọt.", timerSeconds: 120 },
      { text: "Lật mặt bánh rán thêm 30–40 giây rồi lấy ra để nguội. Phết nhân đậu đỏ hoặc socola vào giữa 2 lát bánh rồi ép nhẹ mép.", voiceText: "Bước 5. Lật mặt rán thêm 30 giây rồi kẹp nhân.", timerSeconds: 60 }
    ]
  },
  {
    title: "Bánh sữa chảo mềm béo", category: "Làm bánh", emoji: "🧈", cookTime: 20, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 38000, calories: 220, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Sữa tươi không đường", amount: 400, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Bột bắp", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường cát", amount: 35, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Phô mai lát (tùy chọn)", amount: 2, unit: "lát", aisle: "Trứng & Sữa" },
      { name: "Lòng đỏ trứng gà (phết mặt)", amount: 1, unit: "cái", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Khi chảo còn nguội, cho sữa tươi, bột bắp và đường vào khuấy tan hoàn toàn trước khi bật bếp (tránh bị vón cục).", voiceText: "Bước 1. Khuấy tan bột bắp và sữa trước khi bật bếp.", timerSeconds: 120 },
      { text: "Bật lửa nhỏ, khuấy liên tục không nghỉ tay. Khi sữa ấm lên thì thả 2 lát phô mai vào, đảo đến khi đặc sánh mịn như kem.", voiceText: "Bước 2. Khuấy liên tục lửa nhỏ đến khi sánh đặc.", timerSeconds: 300 },
      { text: "Đổ ngay vào hộp vuông có lót màng bọc thực phẩm, dàn phẳng mặt, để nguội rồi làm lạnh 2 giờ cho đông cứng.", voiceText: "Bước 3. Đổ khuôn và làm lạnh 2 giờ.", timerSeconds: 120 },
      { text: "Cắt bánh thành miếng vuông vừa ăn, xếp lên khay lót giấy nến rồi phết mỏng 1 lớp lòng đỏ trứng gà lên mặt.", voiceText: "Bước 4. Cắt miếng và phết lòng đỏ trứng.", timerSeconds: 180 },
      { text: "Nướng nồi chiên không dầu 180°C trong 10–12 phút (hoặc áp chảo lửa nhỏ) đến khi mặt bánh vàng xém thơm lừng.", voiceText: "Bước 5. Nướng vàng mặt bánh sữa 10 đến 12 phút.", timerSeconds: 660 }
    ]
  },
  {
    title: "Bánh bông lan nồi cơm điện", category: "Làm bánh", emoji: "🍰", cookTime: 45, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 40000, calories: 270, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Trứng gà", amount: 4, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Bột mì số 8 hoặc đa dụng", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường cát", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sữa tươi không đường", amount: 45, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Dầu ăn thực vật", amount: 35, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Tách riêng lòng đỏ và lòng trắng trứng vào 2 tô khô sạch (lòng trắng tuyệt đối không dính dầu hoặc lòng đỏ).", voiceText: "Bước 1. Tách riêng lòng đỏ và lòng trắng trứng.", timerSeconds: 180 },
      { text: "Khuấy tan lòng đỏ với sữa tươi và dầu ăn, sau đó rây bột mì vào trộn theo vòng tròn vừa mịn thì dừng (không trộn dai).", voiceText: "Bước 2. Trộn lòng đỏ với sữa, dầu ăn và bột mì.", timerSeconds: 180 },
      { text: "Đánh bông lòng trắng với vài giọt chanh, chia 80g đường cho vào làm 3 lần, đánh đến khi nhấc que lên tạo chóp mềm hơi cong.", voiceText: "Bước 3. Đánh bông lòng trắng trứng với đường đến chóp mềm.", timerSeconds: 300 },
      { text: "Múc 1/3 lòng trắng trộn nhẹ vào tô lòng đỏ cho loãng, rồi đổ ngược vào tô lòng trắng trộn hất từ dưới lên (fold) tránh vỡ bọt khí.", voiceText: "Bước 4. Trộn nhẹ hất từ dưới lên cho đều bột.", timerSeconds: 180 },
      { text: "Quét lớp dầu mỏng quanh lòng nồi cơm điện, đổ bột vào, gõ nhẹ đáy nồi 2 cái cho vỡ bọt to. Phủ khăn mỏng lên miệng nồi nếu cần.", voiceText: "Bước 5. Đổ bột vào nồi cơm điện và gõ nhẹ.", timerSeconds: 120 },
      { text: "Bật chế độ Cook (nấu), khi nồi nhảy Keep Warm thì nghỉ 10 phút rồi bật Cook lần 2. Xiên tăm thấy khô sạch là bánh chín.", voiceText: "Bước 6. Nướng 2 lần chế độ Cook rồi thử tăm.", timerSeconds: 1800 }
    ]
  },

  // ==================== LÀM BÁNH - NỒI CHIÊN KHÔNG DẦU / LÒ NƯỚNG (7 món) ====================
  {
    title: "Bánh bông lan phô mai cháy (Basque Burnt Cheesecake)", category: "Làm bánh", emoji: "🧀", cookTime: 45, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 135000, calories: 410, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Cream cheese (để nhiệt độ phòng)", amount: 350, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Whipping cream (nhiệt độ phòng)", amount: 180, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Trứng gà (nhiệt độ phòng)", amount: 3, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Đường cát", amount: 65, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột bắp", amount: 12, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm nóng trước lò nướng ở 220°C (hoặc NCKD 200°C) trong 10 phút. Vò nhàu 1 tờ giấy nến rồi lót sát lòng khuôn tròn 15cm.", voiceText: "Bước 1. Làm nóng lò và lót giấy nến vào khuôn.", timerSeconds: 600 },
      { text: "Dùng phới lồng tán cream cheese thật mềm với đường cát đến khi không còn cục trắng.", voiceText: "Bước 2. Tán mịn cream cheese với đường.", timerSeconds: 180 },
      { text: "Đập từng quả trứng gà vào khuấy đều rồi mới cho quả tiếp theo (không đánh bọt khí).", voiceText: "Bước 3. Cho từng quả trứng vào khuấy đều.", timerSeconds: 180 },
      { text: "Thêm whipping cream và rây bột bắp vào trộn mượt, lọc toàn bộ qua rây rồi đổ vào khuôn, gõ nhẹ mặt bàn.", voiceText: "Bước 4. Trộn kem tươi, bột bắp rồi lọc rây đổ khuôn.", timerSeconds: 180 },
      { text: "Nướng lò 220°C trong 25–30 phút (hoặc NCKD 200°C khoảng 20–22 phút) đến khi mặt xém nâu caramel, lắc nhẹ thấy giữa bánh vẫn hơi rung.", voiceText: "Bước 5. Nướng đến khi mặt xém nâu caramel.", timerSeconds: 1500 },
      { text: "Lấy bánh ra để nguội hoàn toàn ở nhiệt độ phòng (bánh sẽ hơi xẹp giữa là đúng chuẩn), sau đó để ngăn mát qua đêm mới cắt.", voiceText: "Bước 6. Để nguội hẳn và làm lạnh qua đêm.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh bông lan trứng muối sốt dầu trứng", category: "Làm bánh", emoji: "🧁", cookTime: 60, difficulty: "Trung bình", region: "Làm bánh", isVeg: false,
    costVnd: 98000, calories: 395, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Trứng gà", amount: 4, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Bột mì số 8", amount: 90, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Lòng đỏ trứng muối", amount: 6, unit: "cái", aisle: "Trứng & Sữa" },
      { name: "Chà bông heo/gà", amount: 60, unit: "g", aisle: "Thịt & Cá" },
      { name: "Phô mai con bò cười", amount: 4, unit: "viên", aisle: "Trứng & Sữa" },
      { name: "Dầu ăn & bơ lạt (làm sốt dầu trứng)", amount: 100, unit: "ml", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Làm cốt bánh bông lan bằng 4 trứng gà, 90g bột mì số 8, 70g đường, 40ml sữa và 30ml dầu ăn. Nướng 160°C trong 30 phút rồi để nguội.", voiceText: "Bước 1. Nướng cốt bông lan 160 độ trong 30 phút.", timerSeconds: 1800 },
      { text: "Ngâm rửa lòng đỏ trứng muối với 1 muỗng rượu trắng và gừng 5 phút cho hết tanh, thấm khô, quét lớp dầu mỏng rồi nướng 160°C trong 7 phút.", voiceText: "Bước 2. Khử tanh và nướng lòng đỏ trứng muối 7 phút.", timerSeconds: 420 },
      { text: "Làm sốt dầu trứng an toàn: đánh 1 lòng đỏ trứng gà với 15g đường và chút muối, nhỏ từng giọt dầu ăn khuấy sệt, đặt tô lên nồi nước nóng (tắt bếp) khuấy ấm 1 phút cho tiệt trùng.", voiceText: "Bước 3. Đánh sốt dầu trứng chín ấm an toàn.", timerSeconds: 300 },
      { text: "Tán nhuyễn 4 viên phô mai với 2 muỗng sữa tươi hoặc whipping cream thành sốt phô mai mịn.", voiceText: "Bước 4. Tán mịn sốt phô mai.", timerSeconds: 120 },
      { text: "Cắt đôi cốt bánh, phết sốt dầu trứng và sốt phô mai vào giữa, lắp lại rồi phủ thêm sốt, rắc dày chà bông và xếp trứng muối lên trên.", voiceText: "Bước 5. Phết sốt, rắc chà bông và xếp trứng muối.", timerSeconds: 240 }
    ]
  },
  {
    title: "Bánh tart trứng vỏ ngàn lớp", category: "Làm bánh", emoji: "🥧", cookTime: 25, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 68000, calories: 280, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Đế bánh tart ngàn lớp đông lạnh", amount: 10, unit: "cái", aisle: "Gia vị & Đồ khô" },
      { name: "Lòng đỏ trứng gà", amount: 3, unit: "cái", aisle: "Trứng & Sữa" },
      { name: "Whipping cream", amount: 120, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Sữa tươi không đường", amount: 100, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Đường cát", amount: 35, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Lấy đế tart đông lạnh để ngoài nhiệt độ phòng khoảng 10 phút cho hết cứng đá (đừng để quá mềm sẽ mất lớp).", voiceText: "Bước 1. Rã đông nhẹ đế bánh tart 10 phút.", timerSeconds: 600 },
      { text: "Khuấy tan nhẹ 3 lòng đỏ trứng gà với 35g đường, 100ml sữa tươi và 120ml whipping cream. Không đánh mạnh tạo bọt.", voiceText: "Bước 2. Khuấy nhẹ hỗn hợp kem trứng.", timerSeconds: 180 },
      { text: "Lọc hỗn hợp kem trứng qua rây mịn rồi rót đầy khoảng 85% mỗi đế bánh (để chừa chỗ kem phồng khi nướng).", voiceText: "Bước 3. Lọc rây và rót vào đế bánh.", timerSeconds: 120 },
      { text: "Làm nóng NCKD trước 3 phút, nướng 180°C trong 12–15 phút (hoặc lò nướng 200°C khoảng 18–20 phút).", voiceText: "Bước 4. Nướng bánh tart 180 độ trong 12 đến 15 phút.", timerSeconds: 840 },
      { text: "Quan sát thấy vỏ vàng giòn tách lớp và mặt kem nổi đốm nâu xém nhẹ là đạt. Ăn nóng sẽ thơm béo nhất.", voiceText: "Bước 5. Kiểm tra mặt kem xém vàng và thưởng thức nóng.", timerSeconds: 0 }
    ]
  },
  {
    title: "Bánh Napoleon ngàn lớp kem custard", category: "Làm bánh", emoji: "🍰", cookTime: 40, difficulty: "Trung bình", region: "Làm bánh", isVeg: false,
    costVnd: 92000, calories: 360, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Lá bột ngàn lớp Puff Pastry làm sẵn", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sữa tươi không đường", amount: 300, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Lòng đỏ trứng gà", amount: 3, unit: "cái", aisle: "Trứng & Sữa" },
      { name: "Bột bắp & đường cát", amount: 80, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Whipping cream", amount: 120, unit: "ml", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Cắt lá bột ngàn lớp thành 4–6 tấm vuông bằng nhau, dùng nĩa xăm đều khắp mặt để bánh không phồng lệch quá cao.", voiceText: "Bước 1. Cắt tấm bột ngàn lớp và xăm nĩa đều.", timerSeconds: 180 },
      { text: "Nướng 190°C khoảng 14–16 phút đến khi bánh vàng rụm, tách rõ từng lớp giòn rồi để nguội hoàn toàn.", voiceText: "Bước 2. Nướng vàng giòn các tấm vỏ bánh.", timerSeconds: 900 },
      { text: "Đánh 3 lòng đỏ với 55g đường và 25g bột bắp, rót từ từ 300ml sữa ấm vào khuấy tan rồi bắc lên lửa nhỏ khuấy liên tục đến khi đặc mịn.", voiceText: "Bước 3. Nấu kem custard lửa nhỏ đến khi sánh mịn.", timerSeconds: 360 },
      { text: "Bọc kín mặt kem custard để nguội hẳn. Đánh bông whipping cream rồi trộn nhẹ vào kem custard cho bông mượt.", voiceText: "Bước 4. Để nguội kem rồi trộn whipping cream.", timerSeconds: 240 },
      { text: "Xếp xen kẽ 1 lớp đế bánh – 1 lớp kem. Giữ lại 1 tấm bánh bóp vụn phủ kín mặt trên và thành bánh.", voiceText: "Bước 5. Xếp lớp bánh và phủ vụn giòn.", timerSeconds: 240 }
    ]
  },
  {
    title: "Bánh quy Chocolate Chip giòn", category: "Làm bánh", emoji: "🍪", cookTime: 25, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 58000, calories: 250, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Bột mì đa dụng", amount: 180, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Baking soda (muối nở)", amount: 3, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bơ lạt để mềm", amount: 90, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Đường nâu & đường trắng", amount: 90, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà", amount: 1, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Chocolate chip", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Để bơ lạt mềm ở nhiệt độ phòng (ấn ngón tay thấy lún nhẹ, không chảy nước). Tán đều bơ với đường nâu và đường trắng.", voiceText: "Bước 1. Tán mịn bơ lạt mềm với đường.", timerSeconds: 180 },
      { text: "Thêm 1 quả trứng gà và chút muối nhỏ, khuấy đến khi hòa quyện hoàn toàn.", voiceText: "Bước 2. Thêm trứng gà và khuấy đều.", timerSeconds: 120 },
      { text: "Rây bột mì và baking soda vào, trộn nhẹ bằng phới dẹt vừa hết bột khô thì thêm chocolate chip (chừa ít viên ấn lên mặt).", voiceText: "Bước 3. Rây bột mì và trộn chocolate chip.", timerSeconds: 180 },
      { text: "Viên bột bằng muỗng canh, ấn dẹt nhẹ trên giấy nến, cách nhau ít nhất 3–4cm vì bánh sẽ chảy rộng khi nướng.", voiceText: "Bước 4. Tạo hình bánh cách nhau 3 đến 4 centimet.", timerSeconds: 180 },
      { text: "Nướng NCKD 160°C trong 10–12 phút (hoặc lò 175°C khoảng 12–14 phút). Mới lấy ra bánh sẽ hơi mềm, để nguội trên rack 15 phút là giòn rụm.", voiceText: "Bước 5. Nướng vàng rìa bánh rồi để nguội cho giòn.", timerSeconds: 660 }
    ]
  },
  {
    title: "Bánh Brownie ẩm đậm vị socola", category: "Làm bánh", emoji: "🍫", cookTime: 35, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 82000, calories: 370, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Socola đen (55–70%)", amount: 150, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bơ lạt", amount: 90, unit: "g", aisle: "Trứng & Sữa" },
      { name: "Trứng gà", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Đường cát", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột mì đa dụng & bột cacao", amount: 90, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Bẻ nhỏ socola đen cho vào tô chịu nhiệt cùng bơ lạt, đặt lên miệng nồi nước nóng (không chạm đáy nước) khuấy chảy mượt rồi để ấm.", voiceText: "Bước 1. Đun chảy socola và bơ lạt cách thủy.", timerSeconds: 240 },
      { text: "Ở tô khác, đánh tan 2 quả trứng gà với 100g đường khoảng 2 phút đến khi đường tan và mặt nổi bọt nhỏ sáng bóng.", voiceText: "Bước 2. Đánh tan trứng và đường.", timerSeconds: 150 },
      { text: "Rót từ từ hỗn hợp socola bơ ấm vào tô trứng khuấy đều tay.", voiceText: "Bước 3. Trộn socola bơ vào trứng đường.", timerSeconds: 90 },
      { text: "Rây 70g bột mì và 20g bột cacao vào, trộn nhẹ theo 1 chiều vừa hết vệt bột trắng thì dừng ngay (trộn quá lâu bánh sẽ bị dai).", voiceText: "Bước 4. Rây bột mì cacao và trộn nhẹ.", timerSeconds: 120 },
      { text: "Đổ vào khuôn vuông 16–18cm lót giấy nến, nướng 170°C khoảng 20–22 phút (NCKD 160°C khoảng 18 phút). Xiên tăm thấy dính vài vụn ẩm (không ướt nước) là chuẩn Brownie mềm ẩm.", voiceText: "Bước 5. Nướng giữ lõi ẩm rồi để nguội trước khi cắt.", timerSeconds: 1260 }
    ]
  },
  {
    title: "Bánh quy tuyết nứt (Crinkle Cookies)", category: "Làm bánh", emoji: "🍪", cookTime: 30, difficulty: "Dễ", region: "Làm bánh", isVeg: false,
    costVnd: 55000, calories: 215, spicy: 0, meals: ["Ăn vặt"],
    ingredients: [
      { name: "Bột mì đa dụng", amount: 130, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột cacao nguyên chất", amount: 45, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột nở (baking powder)", amount: 5, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường cát (trộn bột)", amount: 120, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Đường bột (để áo ngoài)", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Trứng gà & 50ml dầu ăn", amount: 2, unit: "quả", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Trộn đều 50ml dầu ăn, 120g đường cát và 45g cacao trong tô đến khi hỗn hợp đen bóng.", voiceText: "Bước 1. Trộn dầu ăn, đường và bột cacao.", timerSeconds: 120 },
      { text: "Đập từng quả trứng gà vào khuấy đều quyện rồi mới thêm quả thứ hai.", voiceText: "Bước 2. Thêm từng quả trứng vào khuấy đều.", timerSeconds: 120 },
      { text: "Rây bột mì, bột nở và nhúm muối nhỏ vào trộn đều thành khối bột hơi dính. Bọc kín để ngăn mát tủ lạnh 2 giờ cho bột se dễ viên.", voiceText: "Bước 3. Trộn bột khô rồi làm lạnh 2 giờ.", timerSeconds: 180 },
      { text: "Nặn bột thành viên tròn nhỏ bằng quả nhãn, lăn thật dày qua đường bột trắng sao cho phủ kín mặt bánh (bí quyết giúp vân tuyết rõ nét).", voiceText: "Bước 4. Viên bột và lăn thật dày qua đường bột.", timerSeconds: 240 },
      { text: "Xếp lên khay lót giấy nến cách nhau 3cm, nướng 175°C trong 10–12 phút (hoặc NCKD 160°C khoảng 10 phút) cho bánh nở nứt vân tuyết.", voiceText: "Bước 5. Nướng bánh quy nở vân tuyết 10 đến 12 phút.", timerSeconds: 660 }
    ]
  },

  // ==================== HOT TREND MXH ĐÃ KIỂM CHỨNG (9 món) ====================
  {
    title: "Bánh ram ít Huế", category: "Hot trend", emoji: "🥟", cookTime: 50, difficulty: "Trung bình", region: "Miền Trung", isVeg: false,
    costVnd: 72000, calories: 320, spicy: 1, meals: ["Trưa", "Tối"],
    verifiedNote: "Viral TikTok 2026: 2,9–4 triệu lượt xem; video @thespicyjuju gần 300.000 lượt thích",
    ingredients: [
      { name: "Bột nếp", amount: 250, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Tôm tươi băm nhỏ", amount: 150, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt ba chỉ băm nhỏ", amount: 120, unit: "g", aisle: "Thịt & Cá" },
      { name: "Mộc nhĩ ngâm nở băm nhỏ", amount: 20, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành lá, hành tím & nước mắm chua ngọt", amount: 80, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Nhồi 250g bột nếp với nước ấm (rót từ từ khoảng 180ml) và 1 muỗng dầu ăn đến khi bột mềm dẻo không dính tay. Chia 2 phần: 1 làm vỏ bánh ít, 1 làm đế ram.", voiceText: "Bước 1. Nhồi bột nếp dẻo mịn và chia 2 phần.", timerSeconds: 420 },
      { text: "Làm nhân: phi thơm hành tím, cho thịt ba chỉ, tôm băm và mộc nhĩ vào xào săn 5 phút, nêm 1 muỗng nước mắm, ít tiêu và hạt nêm rồi để nguội.", voiceText: "Bước 2. Xào thơm nhân tôm thịt mộc nhĩ.", timerSeconds: 360 },
      { text: "Ngắt phần bột bánh ít ấn dẹt, múc 1 muỗng nhân vào giữa rồi vo tròn kín mép. Đặt lên miếng lá chuối hoặc giấy nến phết dầu.", voiceText: "Bước 3. Nặn tròn bánh ít nhân tôm thịt.", timerSeconds: 420 },
      { text: "Hấp bánh ít lửa vừa 10–12 phút đến khi vỏ trong mềm là chín.", voiceText: "Bước 4. Hấp chín bánh ít 10 đến 12 phút.", timerSeconds: 660 },
      { text: "Phần bột đế ram ấn dẹt mỏng cỡ lòng bàn tay nhỏ, chiên ngập dầu lửa vừa đến khi phồng vàng giòn rụm hai mặt, vớt ra giấy thấm dầu.", voiceText: "Bước 5. Chiên đế ram vàng giòn rụm.", timerSeconds: 420 },
      { text: "Đặt bánh ít dẻo lên đế ram giòn, rưới mỡ hành nóng và chấm nước mắm pha chua ngọt loãng.", voiceText: "Bước 6. Trình bày và chấm nước mắm chua ngọt.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cơm tấm Tri Tôn", category: "Hot trend", emoji: "🍚", cookTime: 45, difficulty: "Trung bình", region: "Miền Tây", isVeg: false,
    costVnd: 95000, calories: 620, spicy: 1, meals: ["Trưa", "Tối"],
    verifiedNote: "Từ khóa Cơm tấm Tri Tôn đạt hàng triệu lượt xem trên MXH năm 2026",
    ingredients: [
      { name: "Gạo tấm", amount: 300, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Thịt heo khìa (ba chỉ hoặc nạc dăm)", amount: 250, unit: "g", aisle: "Thịt & Cá" },
      { name: "Tép đồng tươi", amount: 120, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng vịt", amount: 2, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Bì heo trộn thính", amount: 80, unit: "g", aisle: "Thịt & Cá" },
      { name: "Rau muống muối chua & nước dừa tươi", amount: 200, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Vo nhẹ gạo tấm 2 nước rồi nấu chín (mẹo: cho ít nước hơn gạo thường để hạt cơm tơi mềm, không nhão).", voiceText: "Bước 1. Vo và nấu cơm tấm tơi hạt.", timerSeconds: 1500 },
      { text: "Ướp thịt heo với tỏi băm, nước mắm, đường và ngũ vị hương 15 phút. Áp chảo săn mặt rồi đổ nước dừa tươi xâm xấp, khìa lửa nhỏ 20 phút đến khi sệt bóng.", voiceText: "Bước 2. Ướp và khìa thịt với nước dừa 20 phút.", timerSeconds: 1200 },
      { text: "Rửa sạch tép đồng để ráo. Phi thơm tỏi trên chảo, cho tép vào đảo lửa vừa với nước mắm và đường đến khi tép đỏ săn, ráo nước.", voiceText: "Bước 3. Rang tép đồng mặn ngọt đỏ đẹp.", timerSeconds: 360 },
      { text: "Đánh tan 2 quả trứng vịt với chút nước mắm, tráng thật mỏng trên chảo chống dính, lấy ra cuộn lại thái sợi nhỏ.", voiceText: "Bước 4. Tráng mỏng trứng vịt và thái sợi.", timerSeconds: 240 },
      { text: "Bày cơm tấm nóng ra đĩa, xếp thịt khìa thái lát, tép rang, trứng sợi, bì trộn thính, rau muống chua và chan nước mắm kẹo chua ngọt.", voiceText: "Bước 5. Xếp đầy đủ topping lên dĩa cơm tấm Tri Tôn.", timerSeconds: 0 }
    ]
  },
  {
    title: "Khoai mì quết (bản 2026)", category: "Hot trend", emoji: "🥥", cookTime: 40, difficulty: "Dễ", region: "Miền Tây", isVeg: true,
    costVnd: 35000, calories: 260, spicy: 0, meals: ["Ăn vặt"],
    verifiedNote: "Gây sốt TikTok tháng 7/2026, món quê miền Tây dễ làm tại nhà",
    ingredients: [
      { name: "Khoai mì (sắn) tươi", amount: 500, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Dừa nạo sợi", amount: 150, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Đậu phộng rang giã dập", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Mè trắng rang & đường muối", amount: 70, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Gọt bỏ hết lớp vỏ dày ngoài và lớp vỏ lụa hồng của khoai mì, ngâm trong nước muối loãng 15–20 phút để loại bỏ nhựa và vị chát.", voiceText: "Bước 1. Gọt sạch vỏ khoai mì và ngâm nước muối loãng.", timerSeconds: 900 },
      { text: "Cắt khoai thành khúc vừa, xếp xửng hấp chín mềm khoảng 20 phút (dùng đũa xiên dễ qua là đạt). Lấy ra bỏ hết phần lõi xơ cứng ở giữa.", voiceText: "Bước 2. Hấp chín mềm khoai mì và bỏ lõi xơ.", timerSeconds: 1200 },
      { text: "Mẹo nhỏ: quết hoặc giã khoai khi còn nóng thì mới dẻo mịn. Thêm 1/2 muỗng muối, 2 muỗng đường và một ít dừa nạo vào giã quyện.", voiceText: "Bước 3. Quết dẻo khoai mì ngay khi còn nóng.", timerSeconds: 360 },
      { text: "Cán hoặc dàn miếng khoai mì dày khoảng 1,5cm, cắt miếng vừa ăn. Rắc dừa nạo sợi, đậu phộng rang và muối mè đường lên trên.", voiceText: "Bước 4. Dàn mỏng, cắt miếng và phủ dừa nạo đậu phộng.", timerSeconds: 120 }
    ]
  },
  {
    title: "Bánh mì sốt gạch cua (bản tại nhà)", category: "Hot trend", emoji: "🦀", cookTime: 30, difficulty: "Trung bình", region: "Miền Nam", isVeg: false,
    costVnd: 110000, calories: 450, spicy: 0, meals: ["Sáng", "Ăn vặt"],
    verifiedNote: "Triệu view TikTok giữa năm 2025 tại TP.HCM, bản nấu tại nhà tiết chế béo",
    ingredients: [
      { name: "Thịt cua & gạch cua tươi", amount: 180, unit: "g", aisle: "Thịt & Cá" },
      { name: "Thịt heo băm", amount: 100, unit: "g", aisle: "Thịt & Cá" },
      { name: "Trứng cút luộc bóc vỏ", amount: 6, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Bánh mì Việt Nam giòn", amount: 2, unit: "ổ", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tỏi băm, dầu màu điều & bột bắp", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Cắt dọc ổ bánh mì làm đôi, nướng nóng giòn lại trên chảo khô hoặc NCKD 180°C trong 3 phút.", voiceText: "Bước 1. Cắt đôi và nướng giòn bánh mì.", timerSeconds: 180 },
      { text: "Phi thơm hành tím và tỏi băm với 1,5 muỗng dầu màu điều trên lửa vừa cho dậy màu cam đẹp.", voiceText: "Bước 2. Phi thơm hành tỏi với dầu điều.", timerSeconds: 120 },
      { text: "Cho thịt heo băm vào xào tơi săn lại, nêm chút nước mắm, hạt nêm và tiêu.", voiceText: "Bước 3. Xào săn thịt heo băm.", timerSeconds: 240 },
      { text: "Hạ lửa nhỏ, cho thịt cua và gạch cua vào đảo nhẹ tay 2 phút để không nát thớ cua. Thêm khoảng 150ml nước dùng/nước lọc.", voiceText: "Bước 4. Cho thịt cua và gạch cua vào đảo nhẹ.", timerSeconds: 180 },
      { text: "Hòa 1 muỗng bột bắp với 2 muỗng nước lạnh, đổ từ từ vào khuấy đến khi sốt sánh bóng. Cho trứng cút vào đảo ấm, rưới nóng lên bánh mì giòn.", voiceText: "Bước 5. Tạo độ sánh, thêm trứng cút và rưới lên bánh mì.", timerSeconds: 180 }
    ]
  },
  {
    title: "Khúc bạch vải thiều", category: "Hot trend", emoji: "🍧", cookTime: 30, difficulty: "Dễ", region: "Miền Bắc", isVeg: false,
    costVnd: 75000, calories: 240, spicy: 0, meals: ["Ăn vặt"],
    verifiedNote: "Món tráng miệng triệu view, hot nhất hè 2025",
    ingredients: [
      { name: "Whipping cream", amount: 200, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Sữa tươi không đường", amount: 200, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Gelatin (bột hoặc lá)", amount: 10, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Vải thiều tươi tách hạt", amount: 300, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hạnh nhân lát & đường phèn", amount: 110, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Ngâm nở 10g gelatin với 40ml nước lạnh khoảng 10 phút.", voiceText: "Bước 1. Ngâm nở gelatin 10 phút.", timerSeconds: 600 },
      { text: "Đun ấm 200ml sữa tươi, 200ml whipping cream và 35g đường trên lửa nhỏ (không để sôi), tắt bếp khuấy tan gelatin rồi lọc qua rây.", voiceText: "Bước 2. Đun ấm sữa kem và hòa tan gelatin.", timerSeconds: 240 },
      { text: "Đổ khuôn phẳng, để nguội rồi cất ngăn mát 3–4 giờ cho khúc bạch đông mịn.", voiceText: "Bước 3. Đổ khuôn và làm lạnh 3 đến 4 giờ.", timerSeconds: 120 },
      { text: "Rang hạnh nhân lát trên chảo khô lửa nhỏ 2–3 phút cho vàng thơm. Nấu 600ml nước với 45g đường phèn đến khi tan trong, để nguội hoàn toàn.", voiceText: "Bước 4. Rang hạnh nhân và nấu nước đường phèn.", timerSeconds: 360 },
      { text: "Cắt khúc bạch thành miếng vuông lượn sóng, xếp vào chén cùng vải thiều tươi, chan nước đường phèn lạnh và rắc hạnh nhân rang.", voiceText: "Bước 5. Cắt khúc bạch và hoàn thành chén chè.", timerSeconds: 0 }
    ]
  },
  {
    title: "Trà sữa cốm dẻo", category: "Hot trend", emoji: "🧋", cookTime: 30, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 62000, calories: 280, spicy: 0, meals: ["Ăn vặt"],
    verifiedNote: "Hot trend 2025 lan từ TP.HCM ra cả nước, kết hợp trà sữa & cốm non",
    ingredients: [
      { name: "Trà ô long hoặc trà xanh nhài", amount: 15, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Cốm tươi (hoặc cốm khô ngâm mềm)", amount: 100, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Bột năng", amount: 60, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Sữa tươi / bột kem béo", amount: 200, unit: "ml", aisle: "Trứng & Sữa" },
      { name: "Đường cát", amount: 50, unit: "g", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Hãm 15g trà với 300ml nước sôi (khoảng 85–90°C) trong 6 phút, lọc bỏ bã. Hòa đường và sữa/bột kem béo khi trà còn nóng rồi để nguội, làm lạnh.", voiceText: "Bước 1. Hãm trà và pha trà sữa để lạnh.", timerSeconds: 360 },
      { text: "Chia cốm làm 2 phần. Trộn 50g cốm với 60g bột năng, 1 muỗng đường và nước ấm (rót từ từ) nhồi thành khối bột dẻo mịn không nát.", voiceText: "Bước 2. Nhồi cốm với bột năng thành khối dẻo.", timerSeconds: 240 },
      { text: "Viên thành hạt nhỏ vừa ống hút, thả vào nồi nước sôi luộc đến khi nổi lên mặt 1 phút thì vớt ra ngâm nước đá cho giòn dai.", voiceText: "Bước 3. Luộc viên cốm dẻo và ngâm nước đá.", timerSeconds: 360 },
      { text: "Xào nhẹ 50g cốm còn lại với 2 muỗng nước và 1 muỗng đường lửa nhỏ 2 phút cho cốm mềm thơm.", voiceText: "Bước 4. Xào mềm phần cốm topping.", timerSeconds: 150 },
      { text: "Cho viên cốm dẻo vào ly, thêm đá và rót trà sữa, cuối cùng phủ lớp cốm xào mềm lên mặt.", voiceText: "Bước 5. Lắp ráp ly trà sữa cốm dẻo.", timerSeconds: 0 }
    ]
  },
  {
    title: "Gỏi gà măng cụt xanh", category: "Hot trend", emoji: "🥗", cookTime: 45, difficulty: "Khó", region: "Miền Nam", isVeg: false,
    costVnd: 165000, calories: 310, spicy: 1, meals: ["Trưa", "Tối"],
    verifiedNote: "Đặc sản Lái Thiêu viral triệu view bền bỉ mỗi mùa măng cụt",
    ingredients: [
      { name: "Gà ta (nửa con hoặc nguyên con nhỏ)", amount: 600, unit: "g", aisle: "Thịt & Cá" },
      { name: "Măng cụt xanh đã gọt vỏ", amount: 350, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Hành tây & cà rốt bào sợi", amount: 120, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Rau răm & đậu phộng rang", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Nước mắm, đường, chanh, tỏi ớt", amount: 4, unit: "muỗng canh", aisle: "Gia vị & Đồ khô" }
    ],
    steps: [
      { text: "Luộc gà ta với vài lát gừng và hành tím khoảng 20–25 phút. Vớt ra ngâm nước đun sôi để nguội cho da giòn rồi xé phay vừa ăn.", voiceText: "Bước 1. Luộc chín gà ta với gừng rồi xé phay.", timerSeconds: 1380 },
      { text: "Sơ chế măng cụt xanh: gọt trực tiếp trong chậu nước pha muối + chanh để nhựa không bám đen tay và ruột trắng đẹp. Cắt khoanh mỏng ngâm nước đá.", voiceText: "Bước 2. Gọt măng cụt trong nước muối chanh rồi ngâm đá.", timerSeconds: 600 },
      { text: "Pha nước trộn gỏi: khuấy đều 3 muỗng nước mắm, 2,5 muỗng đường, 2 muỗng nước cốt chanh và tỏi ớt băm.", voiceText: "Bước 3. Pha nước mắm trộn gỏi chua ngọt.", timerSeconds: 120 },
      { text: "Ngâm hành tây bào mỏng với đá lạnh 10 phút cho hết hăng rồi vắt ráo. Vớt măng cụt để thật ráo nước.", voiceText: "Bước 4. Ngâm đá hành tây và để ráo măng cụt.", timerSeconds: 180 },
      { text: "Trộn nhẹ tay thịt gà xé, măng cụt, cà rốt, hành tây với nước mắm trộn gỏi, nêm lại vừa ăn rồi rắc rau răm và đậu phộng rang.", voiceText: "Bước 5. Trộn gỏi gà măng cụt và rắc rau răm đậu phộng.", timerSeconds: 120 }
    ]
  },
  {
    title: "Trứng ngâm tương kiểu Hàn (Mayak Eggs)", category: "Hot trend", emoji: "🥚", cookTime: 15, difficulty: "Dễ", region: "Miền Nam", isVeg: false,
    costVnd: 32000, calories: 190, spicy: 1, meals: ["Trưa", "Tối"],
    verifiedNote: "Món cơm viral bền vững trên TikTok/Facebook, rẻ và cực đưa cơm",
    ingredients: [
      { name: "Trứng gà ta", amount: 6, unit: "quả", aisle: "Trứng & Sữa" },
      { name: "Nước tương ngon", amount: 100, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Đường hoặc mật ong", amount: 30, unit: "g", aisle: "Gia vị & Đồ khô" },
      { name: "Hành tây, hành lá cắt nhỏ", amount: 50, unit: "g", aisle: "Rau củ & Nấm" },
      { name: "Tỏi băm, ớt xanh/đỏ & mè rang", amount: 20, unit: "g", aisle: "Rau củ & Nấm" }
    ],
    steps: [
      { text: "Để trứng gà ở nhiệt độ phòng cho đỡ nứt vỏ. Đun sôi nồi nước với 1 muỗng cà phê muối và 1 muỗng giấm.", voiceText: "Bước 1. Đun sôi nước với muối và giấm.", timerSeconds: 240 },
      { text: "Hạ lửa vừa, thả nhẹ trứng vào luộc đúng 6 phút 30 giây – 7 phút để lòng đỏ sánh đào (nếu thích chín kỹ thì luộc 9 phút).", voiceText: "Bước 2. Luộc trứng đúng 6 phút rưỡi đến 7 phút.", timerSeconds: 400 },
      { text: "Vớt ngay trứng ra ngâm vào tô nước đá lạnh 5 phút rồi bóc vỏ nhẹ tay (bóc dưới nước giúp vỏ tróc trơn đẹp).", voiceText: "Bước 3. Ngâm trứng nước đá 5 phút và bóc vỏ.", timerSeconds: 300 },
      { text: "Pha nước ngâm: khuấy tan 100ml nước tương, 100ml nước lọc đun sôi để nguội, 2 muỗng đường/mật ong, rồi cho hành, tỏi, ớt và mè rang vào.", voiceText: "Bước 4. Pha hỗn hợp nước tương ngâm trứng.", timerSeconds: 120 },
      { text: "Xếp trứng vào hộp kín ngập mặt sốt (đặt miếng giấy ăn sạch lên trên nếu trứng nổi), cất ngăn mát 6–12 giờ rồi ăn với cơm nóng.", voiceText: "Bước 5. Ngâm trứng trong tủ lạnh 6 đến 12 giờ.", timerSeconds: 0 }
    ]
  },
  {
    title: "Cà phê kem Affogato", category: "Hot trend", emoji: "☕", cookTime: 10, difficulty: "Dễ", region: "Miền Nam", isVeg: true,
    costVnd: 30000, calories: 185, spicy: 0, meals: ["Ăn vặt"],
    verifiedNote: "Bùng nổ từ khóa TikTok tháng 10/2025, tối giản chỉ 2 nguyên liệu",
    ingredients: [
      { name: "Cà phê phin đậm đặc hoặc espresso nóng", amount: 40, unit: "ml", aisle: "Gia vị & Đồ khô" },
      { name: "Kem gelato vani (hoặc kem dừa)", amount: 2, unit: "viên", aisle: "Trứng & Sữa" }
    ],
    steps: [
      { text: "Cất ly thủy tinh vào ngăn đá 5 phút cho thật lạnh để kem chậm tan hơn.", voiceText: "Bước 1. Làm lạnh ly thủy tinh trong ngăn đá 5 phút.", timerSeconds: 300 },
      { text: "Pha 1 shot espresso nóng hoặc cà phê phin đậm đặc (không thêm đường).", voiceText: "Bước 2. Pha cà phê nóng đậm đặc.", timerSeconds: 180 },
      { text: "Múc 1–2 viên kem vani (hoặc kem dừa) cho vào ly lạnh.", voiceText: "Bước 3. Múc kem vào ly lạnh.", timerSeconds: 60 },
      { text: "Rót trực tiếp cà phê nóng lên viên kem ngay tại bàn và thưởng thức khi nóng – lạnh hòa quyện.", voiceText: "Bước 4. Rót cà phê nóng lên kem và thưởng thức ngay.", timerSeconds: 0 }
    ]
  }
]);
