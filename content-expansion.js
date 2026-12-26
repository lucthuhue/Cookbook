// CookBook — dữ liệu mở rộng vùng miền & mẹo bếp.
// Lượng nguyên liệu, thời gian và chi phí là ước tính cho phiên bản bếp gia đình.
// Ảnh món mới: minh họa AI, lưu cục bộ. Nguồn văn hóa/ẩm thực nằm trong source.
const newRegionalRecipes = [
  {
    "id": "regional-2026-pa-pinh-top",
    "code": "RG001",
    "title": "Pa pỉnh tộp",
    "region": "Tây Bắc",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "noi-chien",
    "deviceName": "Lò nướng / Bếp than",
    "image": "assets/regional/pa-pinh-top.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://dantoc.vietnamtourism.gov.vn/en/pa-pinh-top-the-renowned-grilled-fish-specialty-in-the-culinary-culture-of-the-thai-people/",
    "description": "Cá nướng gập của người Thái, có vị thơm của mắc khén, sả và rau thơm.",
    "prepTime": 25,
    "cookTime": 35,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 105000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Tây Bắc",
      "Đặc sản vùng miền",
      "Pa pỉnh tộp"
    ],
    "tips": [
      "Mắc khén thơm mạnh, cho từ từ để tránh đắng.",
      "Thời gian nướng phụ thuộc kích cỡ cá, ưu tiên kiểm tra nhiệt độ tâm."
    ],
    "ingredients": [
      {
        "name": "Cá chép đã làm sạch",
        "amount": 800,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sả",
        "amount": 2,
        "unit": "cây",
        "note": ""
      },
      {
        "name": "Gừng",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 4,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Hành tím",
        "amount": 3,
        "unit": "củ",
        "note": ""
      },
      {
        "name": "Mắc khén rang",
        "amount": 2,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Hạt dổi rang",
        "amount": 1,
        "unit": "hạt",
        "note": ""
      },
      {
        "name": "Rau húng và thì là",
        "amount": 40,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Ớt",
        "amount": 1,
        "unit": "quả",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị cá",
        "desc": "Thấm khô cá; rạch dọc sống lưng và mở cá để có thể gập ngang thân. Dùng dụng cụ riêng cho cá sống.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Làm hỗn hợp ướp",
        "desc": "Giã mắc khén, hạt dổi, sả, gừng, tỏi, hành, ớt; trộn với rau băm và nước mắm. Xoa vào mặt trong cá, gập và cố định bằng que tre chịu nhiệt.",
        "timer": 15
      },
      {
        "step": 3,
        "title": "Nướng cá",
        "desc": "Quét ít dầu, nướng lò khoảng 190°C hoặc trên vỉ than vừa, trở mặt khi cần. Nướng đến khi phần dày nhất đạt ít nhất 63°C.",
        "timer": 30
      },
      {
        "step": 4,
        "title": "Thưởng thức",
        "desc": "Gỡ que, bày lên lá chuối sạch, ăn cùng xôi nếp và chẩm chéo.",
        "timer": 5
      }
    ]
  },
  {
    "id": "regional-2026-cham-cheo",
    "code": "RG002",
    "title": "Chẩm chéo",
    "region": "Tây Bắc",
    "category": "mon-chay",
    "categoryName": "Món Chay Thanh Tịnh",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "bep-tu",
    "deviceName": "Chảo rang / Cối",
    "image": "assets/regional/cham-cheo.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://govietnam.travel/food/cham-cheo-cham-cheo-2-2/",
    "description": "Thức chấm núi rừng từ mắc khén, muối, tỏi, ớt và rau thơm, dùng cùng rau luộc, xôi hoặc cá nướng.",
    "prepTime": 10,
    "cookTime": 5,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 4,
    "estimatedCost": 15000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Tây Bắc",
      "Đặc sản vùng miền",
      "Chẩm chéo"
    ],
    "tips": [
      "Giã ngay trước bữa ăn để hương rau tươi rõ nhất.",
      "Không cần thêm nhiều nước; nếu thích dạng lỏng có thể thêm một ít nước đun sôi để nguội."
    ],
    "ingredients": [
      {
        "name": "Mắc khén",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Ớt tươi",
        "amount": 2,
        "unit": "quả",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 3,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Muối",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Rau mùi",
        "amount": 15,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Húng lủi",
        "amount": 10,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sả",
        "amount": 1,
        "unit": "cây",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Sơ chế rau",
        "desc": "Rửa rau dưới vòi nước sạch, để ráo; bóc tỏi, thái sả.",
        "timer": 5
      },
      {
        "step": 2,
        "title": "Rang gia vị",
        "desc": "Rang khô mắc khén trên lửa nhỏ đến khi thơm, để nguội. Áp chảo ớt và tỏi nếu thích vị dịu.",
        "timer": 5
      },
      {
        "step": 3,
        "title": "Giã chéo",
        "desc": "Giã tỏi, ớt, sả với muối và mắc khén; thêm rau thơm, giã vừa nhuyễn.",
        "timer": 5
      },
      {
        "step": 4,
        "title": "Nêm và dùng",
        "desc": "Nếm một ít bằng thìa sạch, điều chỉnh muối hoặc ớt. Dùng với món nướng hoặc rau.",
        "timer": null
      }
    ]
  },
  {
    "id": "regional-2026-be-chao-moc-chau",
    "code": "RG003",
    "title": "Bê chao Mộc Châu",
    "region": "Tây Bắc",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "chao-chong-dinh",
    "deviceName": "Chảo sâu lòng",
    "image": "assets/regional/be-chao-moc-chau.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://govietnam.travel/food/be-chao-moc-chau-2/",
    "description": "Bê thái miếng vừa ăn, chao vàng và thơm sả gừng, dùng với tương bần.",
    "prepTime": 25,
    "cookTime": 15,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 145000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Tây Bắc",
      "Đặc sản vùng miền",
      "Bê chao Mộc Châu"
    ],
    "tips": [
      "Không để nước rơi vào chảo dầu.",
      "Không cho quá nhiều thịt vào một mẻ để nhiệt dầu ổn định."
    ],
    "ingredients": [
      {
        "name": "Thịt bê nguyên miếng",
        "amount": 500,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sả",
        "amount": 3,
        "unit": "cây",
        "note": ""
      },
      {
        "name": "Gừng",
        "amount": 40,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Hành tím",
        "amount": 3,
        "unit": "củ",
        "note": ""
      },
      {
        "name": "Lá chanh",
        "amount": 5,
        "unit": "lá",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Tiêu",
        "amount": 0.5,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 250,
        "unit": "ml",
        "note": ""
      },
      {
        "name": "Tương bần",
        "amount": 3,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Thái bê",
        "desc": "Thấm khô thịt, thái miếng đều khoảng 2 cm; thái sả, gừng và lá chanh.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Ướp thịt",
        "desc": "Trộn thịt với hành băm, chút sả, gừng, mắm và tiêu; ướp trong ngăn mát 15 phút.",
        "timer": 15
      },
      {
        "step": 3,
        "title": "Chao dầu",
        "desc": "Đun dầu ở lửa vừa, chia thịt thành mẻ nhỏ, cho vào bằng kẹp khô. Chao đến khi vàng và tâm thịt đạt ít nhất 63°C; để nghỉ 3 phút.",
        "timer": 12
      },
      {
        "step": 4,
        "title": "Trình bày",
        "desc": "Vớt thịt ra để ráo dầu, rắc gừng, sả và lá chanh, ăn cùng tương bần.",
        "timer": 3
      }
    ]
  },
  {
    "id": "regional-2026-thit-trau-gac-bep",
    "code": "RG004",
    "title": "Thịt trâu gác bếp",
    "region": "Tây Bắc",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "chao-chong-dinh",
    "deviceName": "Xửng hấp",
    "image": "assets/regional/thit-trau-gac-bep.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://nongthon.vietnamtourism.gov.vn/lai-chau-than-uyen-xay-dung-va-giu-vung-san-pham-ocop/",
    "description": "Cách làm nóng và thưởng thức thịt trâu gác bếp thành phẩm cùng chẩm chéo; không hướng dẫn tự hong khói thịt sống tại nhà.",
    "prepTime": 5,
    "cookTime": 15,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 4,
    "estimatedCost": 180000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Tây Bắc",
      "Đặc sản vùng miền",
      "Thịt trâu gác bếp"
    ],
    "tips": [
      "Không suy đoán độ an toàn của thịt tự hong khói chỉ qua màu sắc.",
      "Dùng sản phẩm chế biến sẵn và làm theo nhãn."
    ],
    "ingredients": [
      {
        "name": "Thịt trâu gác bếp đóng gói đã chín",
        "amount": 300,
        "unit": "g",
        "note": "Mua từ cơ sở uy tín, còn hạn dùng"
      },
      {
        "name": "Chẩm chéo",
        "amount": 40,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Dưa leo",
        "amount": 1,
        "unit": "quả",
        "note": ""
      },
      {
        "name": "Gừng",
        "amount": 15,
        "unit": "g",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Kiểm tra sản phẩm",
        "desc": "Đọc hướng dẫn bao bì: chỉ dùng loại thành phẩm đã chín, bảo quản đúng quy định và không có dấu hiệu hư hỏng.",
        "timer": 2
      },
      {
        "step": 2,
        "title": "Chuẩn bị hấp",
        "desc": "Cho nước vào nồi, đun sôi; đặt thịt vào xửng sạch và thêm gừng nếu thích.",
        "timer": 3
      },
      {
        "step": 3,
        "title": "Làm nóng",
        "desc": "Hấp theo hướng dẫn nhà sản xuất cho đến khi nóng đều; với thịt cần hâm lại, kiểm tra đạt 74°C.",
        "timer": 15
      },
      {
        "step": 4,
        "title": "Xé và bày",
        "desc": "Dùng dụng cụ sạch xé dọc thớ, chấm cùng chẩm chéo và ăn với dưa leo.",
        "timer": null
      }
    ]
  },
  {
    "id": "regional-2026-don-quang-ngai",
    "code": "RG005",
    "title": "Don Quảng Ngãi",
    "region": "Miền Trung",
    "category": "mon-nuoc",
    "categoryName": "Món Nước Chuẩn Vị",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "noi-canh",
    "deviceName": "Nồi canh",
    "image": "assets/regional/don-quang-ngai.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://tuoitre.vn/don-quang-ngai-20251014170056514.htm",
    "description": "Món don sông nước có nước dùng thanh ngọt, hành, ớt và bánh tráng nướng.",
    "prepTime": 25,
    "cookTime": 15,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 65000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Miền Trung",
      "Đặc sản vùng miền",
      "Don Quảng Ngãi"
    ],
    "tips": [
      "Don khác hến; nếu dùng hến thay, ghi là món biến tấu.",
      "Không dùng nhuyễn thể lấy từ nguồn nước không rõ an toàn."
    ],
    "ingredients": [
      {
        "name": "Don tươi nguyên vỏ",
        "amount": 1000,
        "unit": "g",
        "note": "Mua nơi kiểm soát nguồn gốc"
      },
      {
        "name": "Nước",
        "amount": 1.2,
        "unit": "lít",
        "note": ""
      },
      {
        "name": "Hành tây",
        "amount": 0.5,
        "unit": "củ",
        "note": ""
      },
      {
        "name": "Hành lá",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Ngò rí",
        "amount": 10,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Bánh tráng nướng",
        "amount": 4,
        "unit": "cái",
        "note": ""
      },
      {
        "name": "Ớt",
        "amount": 1,
        "unit": "quả",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Tiêu",
        "amount": 0.5,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Làm sạch don",
        "desc": "Loại bỏ con vỡ vỏ hoặc không còn sống; làm sạch cát bám vỏ bằng nước sạch.",
        "timer": 15
      },
      {
        "step": 2,
        "title": "Luộc và lọc nước",
        "desc": "Luộc don đến khi mở vỏ, tiếp tục đun sôi thêm 3 phút; bỏ con còn đóng. Lọc nước dùng qua rây lót khăn sạch, tách thịt don.",
        "timer": 10
      },
      {
        "step": 3,
        "title": "Nêm",
        "desc": "Đun sôi lại nước, cho thịt don, hành tây thái mỏng, nêm mắm và tiêu vừa miệng.",
        "timer": 5
      },
      {
        "step": 4,
        "title": "Dọn món",
        "desc": "Cho hành lá, ngò và bánh tráng bẻ vừa ăn vào tô; chan nước nóng, thêm ớt tùy thích.",
        "timer": 5
      }
    ]
  },
  {
    "id": "regional-2026-banh-hong-binh-dinh",
    "code": "RG006",
    "title": "Bánh hồng Bình Định",
    "region": "Miền Trung",
    "category": "banh-anvat",
    "categoryName": "Bánh & Tráng Miệng",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "bep-tu",
    "deviceName": "Chảo / Nồi",
    "image": "assets/regional/banh-hong-binh-dinh.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://vinpearl.com/vi/banh-hong-binh-dinh-dac-san-lam-qua-nuc-danh-xu-nau",
    "description": "Bánh nếp dẻo ngọt kết hợp dừa nạo và lớp bột áo trắng, thường gắn với dịp cưới hỏi.",
    "prepTime": 20,
    "cookTime": 30,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 45000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Miền Trung",
      "Đặc sản vùng miền",
      "Bánh hồng Bình Định"
    ],
    "tips": [
      "Thêm nước từng ít vì độ hút nước của bột khác nhau.",
      "Đây là phiên bản dùng bột nếp tiện cho bếp gia đình."
    ],
    "ingredients": [
      {
        "name": "Bột nếp",
        "amount": 200,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Dừa nạo",
        "amount": 100,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Đường",
        "amount": 140,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước",
        "amount": 220,
        "unit": "ml",
        "note": ""
      },
      {
        "name": "Bột năng",
        "amount": 25,
        "unit": "g",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Rây bột nếp, trộn với khoảng một nửa lượng nước đến khi thành hỗn hợp sệt; để dừa ráo.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Nấu đường dừa",
        "desc": "Đun lượng nước còn lại với đường đến khi tan, cho dừa vào đảo với lửa nhỏ.",
        "timer": 5
      },
      {
        "step": 3,
        "title": "Sên bột",
        "desc": "Cho hỗn hợp bột nếp vào từ từ, khuấy liên tục trên lửa nhỏ đến khi bột chín trong, dẻo và tạo khối, không còn mùi bột sống.",
        "timer": 20
      },
      {
        "step": 4,
        "title": "Tạo hình",
        "desc": "Rang riêng bột năng làm áo cho chín, để nguội. Rải lên khay sạch, dàn bánh dày 1–2 cm, để nguội rồi cắt miếng.",
        "timer": 15
      }
    ]
  },
  {
    "id": "regional-2026-bun-ca-ngu-mien-trung",
    "code": "RG007",
    "title": "Bún cá ngừ miền Trung",
    "region": "Miền Trung",
    "category": "mon-nuoc",
    "categoryName": "Món Nước Chuẩn Vị",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "noi-canh",
    "deviceName": "Nồi canh",
    "image": "assets/regional/bun-ca-ngu-mien-trung.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://vnexpress.net/nau-bun-ca-ngu-dung-kieu-mien-trung-3680119.html",
    "description": "Bún tươi với cá ngừ nấu cùng dứa và cà chua, vị chua nhẹ và thơm rau răm.",
    "prepTime": 20,
    "cookTime": 30,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 115000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Miền Trung",
      "Đặc sản vùng miền",
      "Bún cá ngừ miền Trung"
    ],
    "tips": [
      "Giữ cá ở nhiệt độ lạnh trước khi nấu; không dùng cá có dấu hiệu hư hỏng.",
      "Đun sôi nhẹ để cá không bị nát."
    ],
    "ingredients": [
      {
        "name": "Cá ngừ cắt khoanh",
        "amount": 650,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Bún tươi",
        "amount": 800,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Dứa",
        "amount": 200,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Cà chua",
        "amount": 250,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Hành tím",
        "amount": 3,
        "unit": "củ",
        "note": ""
      },
      {
        "name": "Hành lá và rau răm",
        "amount": 40,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước",
        "amount": 1.5,
        "unit": "lít",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 2,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Ớt",
        "amount": 1,
        "unit": "quả",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Thấm khô cá, ướp nửa lượng nước mắm với hành băm trong ngăn mát; thái dứa, bổ cà chua.",
        "timer": 15
      },
      {
        "step": 2,
        "title": "Nấu nền nước dùng",
        "desc": "Phi hành trong chút dầu, đảo cà chua, thêm dứa và nước, đun sôi.",
        "timer": 10
      },
      {
        "step": 3,
        "title": "Nấu cá",
        "desc": "Thả cá vào nước đang sôi nhẹ; không dùng nước ướp cá sống. Nêm mắm và nấu đến khi phần dày nhất của cá đạt 63°C.",
        "timer": 15
      },
      {
        "step": 4,
        "title": "Hoàn thành",
        "desc": "Trụng bún, chia vào tô, xếp cá, dứa, cà chua, chan nước dùng và rắc rau răm.",
        "timer": 5
      }
    ]
  },
  {
    "id": "regional-2026-lau-mam",
    "code": "RG008",
    "title": "Lẩu mắm",
    "region": "Miền Nam",
    "category": "mon-nuoc",
    "categoryName": "Món Nước Chuẩn Vị",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "noi-ninh",
    "deviceName": "Nồi lẩu / Bếp ga",
    "image": "assets/regional/lau-mam.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://vietnamtourism.vn/index.php/news/items/25791",
    "description": "Lẩu Nam Bộ với nước mắm cá đậm đà, tôm, cá, thịt và nhiều loại rau vườn.",
    "prepTime": 30,
    "cookTime": 40,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 240000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Miền Nam",
      "Đặc sản vùng miền",
      "Lẩu mắm"
    ],
    "tips": [
      "Dùng đũa riêng để gắp thực phẩm sống vào nồi.",
      "Mắm đã mặn; nếm trước khi thêm muối hoặc nước mắm."
    ],
    "ingredients": [
      {
        "name": "Mắm cá linh",
        "amount": 100,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Mắm cá sặc",
        "amount": 100,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Thịt ba chỉ",
        "amount": 250,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Cá lóc",
        "amount": 350,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Tôm",
        "amount": 250,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Cà tím",
        "amount": 200,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sả",
        "amount": 3,
        "unit": "cây",
        "note": ""
      },
      {
        "name": "Bún tươi",
        "amount": 700,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Rau ăn lẩu",
        "amount": 500,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước dùng xương",
        "amount": 1.7,
        "unit": "lít",
        "note": ""
      },
      {
        "name": "Ớt",
        "amount": 1,
        "unit": "quả",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Cắt thịt, cá, cà tím; sơ chế tôm; rửa và để ráo các loại rau. Để riêng thực phẩm sống và rau.",
        "timer": 20
      },
      {
        "step": 2,
        "title": "Nấu mắm",
        "desc": "Đun hai loại mắm với 600 ml nước dùng đến khi rã, lọc kỹ xương và bã qua rây.",
        "timer": 15
      },
      {
        "step": 3,
        "title": "Nấu lẩu",
        "desc": "Phi sả, đảo ba chỉ cho săn rồi thêm phần nước mắm lọc và nước dùng còn lại; đun nhỏ lửa, thêm cà tím, nếm trước khi thêm gia vị.",
        "timer": 20
      },
      {
        "step": 4,
        "title": "Dùng nóng",
        "desc": "Chuyển nước lẩu sang nồi dùng tại bàn; cho cá và tôm vào từng lượt, đun tới chín kỹ trước khi ăn với bún và rau.",
        "timer": 5
      }
    ]
  },
  {
    "id": "regional-2026-goi-sau-dau",
    "code": "RG009",
    "title": "Gỏi sầu đâu An Giang",
    "region": "Miền Nam",
    "category": "mon-goi",
    "categoryName": "Gỏi & Cuốn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "chao-chong-dinh",
    "deviceName": "Chảo / Nồi",
    "image": "assets/regional/goi-sau-dau.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://checkinangiang.vn/vi/detailnews/?id=cuisine_10350&t=goi-kho-ca-loc-sau-dau",
    "description": "Gỏi miền sông nước kết hợp lá sầu đâu ăn được, khô cá lóc, xoài xanh và nước mắm me.",
    "prepTime": 20,
    "cookTime": 15,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 90000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Miền Nam",
      "Đặc sản vùng miền",
      "Gỏi sầu đâu An Giang"
    ],
    "tips": [
      "Không dùng lá cây tự hái nếu không chắc chắn nhận dạng; lá xoan có thể gây ngộ độc.",
      "Khô cá đã mặn, thêm nước chấm từ từ."
    ],
    "ingredients": [
      {
        "name": "Lá sầu đâu loại thực phẩm",
        "amount": 100,
        "unit": "g",
        "note": "Mua tại nơi bán rau ăn đáng tin cậy; không tự hái cây xoan"
      },
      {
        "name": "Khô cá lóc",
        "amount": 160,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Xoài xanh",
        "amount": 200,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Dưa leo",
        "amount": 150,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Thịt ba chỉ",
        "amount": 150,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Me chín",
        "amount": 25,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1.5,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Đường",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Ớt",
        "amount": 1,
        "unit": "quả",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Sơ chế",
        "desc": "Chỉ chọn sầu đâu được xác định dùng làm thực phẩm, tuyệt đối không thay bằng lá xoan hay lá không rõ loại. Rửa lá, dưa và xoài dưới vòi nước sạch.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Làm chín cá và thịt",
        "desc": "Nướng hoặc áp chảo khô cá theo hướng dẫn bao bì; luộc ba chỉ chín (tâm ít nhất 63°C, nghỉ 3 phút), để nguội rồi thái mỏng. Xé cá.",
        "timer": 15
      },
      {
        "step": 3,
        "title": "Pha mắm me",
        "desc": "Dằm me với nước ấm, lọc hạt; hòa nước mắm, đường và ớt.",
        "timer": 5
      },
      {
        "step": 4,
        "title": "Trộn gỏi",
        "desc": "Bào xoài, thái dưa, trộn nhẹ cùng lá, cá, thịt và nước mắm me. Dùng ngay.",
        "timer": 5
      }
    ]
  }
];

const newKitchenTips = [
  {
    "category": "Sơ chế & Khử mùi",
    "title": "Cắt hành tây gọn và ít cay mắt",
    "desc": "Dao sắc và hành mát giúp hạn chế làm dập tế bào hành.",
    "points": [
      "Để hành trong ngăn mát trước khi cắt khoảng 15 phút.",
      "Dùng dao sắc, giữ phần gốc cho đến cuối.",
      "Thái ở nơi thoáng khí, tránh cúi sát mặt thớt."
    ]
  },
  {
    "category": "Sơ chế & Khử mùi",
    "title": "Rửa rau thơm mà không làm dập lá",
    "desc": "Rau ráo nước giúp gỏi, cuốn và món ăn kèm ngon hơn.",
    "points": [
      "Nhặt bỏ lá dập, rửa từng ít dưới vòi nước sạch.",
      "Không dùng xà phòng hoặc nước rửa chén cho rau.",
      "Để ráo trên rổ sạch hoặc dùng dụng cụ quay rau."
    ]
  },
  {
    "category": "Sơ chế & Khử mùi",
    "title": "Sơ chế đậu phụ trước khi áp chảo",
    "desc": "Giảm nước trên bề mặt để đậu ít dính và vàng đều.",
    "points": [
      "Thấm đậu bằng khăn giấy sạch.",
      "Cắt miếng đều và chờ ráo trước khi cho vào chảo.",
      "Lật khi mặt dưới đã vàng, không đảo liên tục."
    ]
  },
  {
    "category": "Kỹ thuật chiên",
    "title": "Bánh xèo có viền giòn",
    "desc": "Điều chỉnh độ nóng chảo và lượng bột để bánh mỏng.",
    "points": [
      "Pha bột theo hướng dẫn công thức, khuấy lại trước mỗi lần đổ.",
      "Làm nóng chảo, tráng một lớp bột mỏng.",
      "Mở nắp cuối quá trình để hơi nước thoát ra; lấy bánh khi viền vàng."
    ]
  },
  {
    "category": "Kỹ thuật chiên",
    "title": "Chiên cá không bị dính chảo",
    "desc": "Bề mặt khô và việc lật đúng lúc giúp cá giữ hình dạng.",
    "points": [
      "Thấm khô cá và dùng lượng dầu phù hợp.",
      "Làm nóng chảo ở lửa vừa, đặt cá nhẹ nhàng.",
      "Đợi mặt dưới vàng và tự bong rồi mới lật bằng xẻng."
    ]
  },
  {
    "category": "Kỹ thuật kho & Nước dùng",
    "title": "Cứu món canh bị nêm mặn",
    "desc": "Tăng lượng nguyên liệu không nêm thay vì chỉ thêm đường.",
    "points": [
      "Múc bớt một phần nước canh mặn nếu có thể.",
      "Thêm nước nóng hoặc nước dùng chưa nêm.",
      "Thêm rau hoặc đậu phụ phù hợp, đun chín và nếm lại."
    ]
  },
  {
    "category": "Kỹ thuật kho & Nước dùng",
    "title": "Nước kho sánh mà thịt không cháy đáy",
    "desc": "Lửa nhỏ và theo dõi lượng nước giúp kho đều.",
    "points": [
      "Ướp gia vị trong ngăn mát trước khi nấu.",
      "Sau khi nước kho sôi, hạ lửa và trở mặt nguyên liệu khi cần.",
      "Nếu nước cạn quá nhanh, thêm từng ít nước nóng; nếm lại trước khi tắt."
    ]
  },
  {
    "category": "Kỹ thuật xào rau",
    "title": "Xào nấm ít ra nước",
    "desc": "Nấm để ráo và chảo không quá đầy sẽ giảm hiện tượng hấp hơi.",
    "points": [
      "Làm sạch, để ráo và cắt miếng đều.",
      "Xào từng mẻ với chảo đủ nóng ở mức phù hợp dụng cụ.",
      "Nêm cuối, đảo đều rồi dùng ngay."
    ]
  },
  {
    "category": "Kỹ thuật xào rau",
    "title": "Giá đỗ xào giòn",
    "desc": "Thao tác nhanh sau khi chuẩn bị sẵn rau và gia vị.",
    "points": [
      "Rửa sạch giá, để ráo; chuẩn bị tỏi và gia vị trước.",
      "Xào trên lửa vừa đến lớn tùy loại chảo, đảo nhanh.",
      "Nấu giá chín kỹ, đặc biệt khi phục vụ người có nguy cơ ngộ độc thực phẩm cao."
    ]
  },
  {
    "category": "Thiết bị nhà bếp",
    "title": "Dùng cân điện tử để đong nguyên liệu",
    "desc": "Đong theo gram giúp công thức dễ lặp lại.",
    "points": [
      "Đặt cân trên mặt phẳng, chọn đơn vị gram hoặc ml phù hợp.",
      "Đặt tô lên cân rồi bấm TARE về 0.",
      "Cân từng loại nguyên liệu; không để nước chảy lên bảng điều khiển."
    ]
  },
  {
    "category": "Thiết bị nhà bếp",
    "title": "Vệ sinh cối xay đúng cách",
    "desc": "Giảm mùi bám và tránh chạm vào lưỡi dao.",
    "points": [
      "Rút phích điện trước khi tháo cối và lưỡi dao.",
      "Làm theo hướng dẫn của máy; rửa bộ phận được phép tiếp xúc nước.",
      "Để khô hoàn toàn rồi lắp lại; không ngâm thân máy."
    ]
  },
  {
    "category": "Gia vị & Nêm nếm",
    "title": "Pha mắm me cân bằng chua ngọt",
    "desc": "Hòa gia vị từng ít để dễ điều chỉnh.",
    "points": [
      "Dằm me chín với chút nước ấm, lọc hạt và xơ.",
      "Khuấy đường cho tan rồi thêm nước mắm từ từ.",
      "Thêm tỏi, ớt và nếm bằng thìa sạch."
    ]
  },
  {
    "category": "Gia vị & Nêm nếm",
    "title": "Rang mắc khén và hạt dổi thơm",
    "desc": "Lửa nhỏ giúp hương gia vị núi rừng không bị khét.",
    "points": [
      "Dùng chảo khô, rang lượng nhỏ ở lửa thấp.",
      "Đảo liên tục và tắt bếp khi gia vị vừa dậy mùi.",
      "Để nguội rồi giã; thêm từng chút vào món ăn."
    ]
  },
  {
    "category": "Gia vị & Nêm nếm",
    "title": "Giữ rau thơm rõ vị trong món nóng",
    "desc": "Rau thơm mềm thường được cho cuối quá trình nấu.",
    "points": [
      "Chuẩn bị rau sạch và để ráo trước.",
      "Cho phần cuống cứng vào sớm nếu công thức cần.",
      "Thêm lá mềm lúc gần tắt bếp hoặc lúc bày món."
    ]
  },
  {
    "category": "An toàn & Bảo quản",
    "title": "Tách thớt đồ sống và đồ chín",
    "desc": "Giảm nguy cơ nhiễm chéo giữa thịt cá sống và thực phẩm ăn ngay.",
    "points": [
      "Dùng thớt, đĩa và kẹp riêng cho thịt cá sống.",
      "Rửa tay bằng xà phòng ít nhất 20 giây sau khi chạm đồ sống.",
      "Rửa dụng cụ và mặt bếp bằng nước nóng pha xà phòng sau khi sử dụng."
    ],
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety"
  },
  {
    "category": "An toàn & Bảo quản",
    "title": "Rã đông và ướp thịt an toàn",
    "desc": "Không để thịt sống rã đông hoặc ướp lâu ở nhiệt độ phòng.",
    "points": [
      "Rã đông trong ngăn mát, đặt thịt trong hộp kín chống rỉ nước.",
      "Nếu dùng lò vi sóng để rã đông, nấu ngay sau đó.",
      "Không tái sử dụng nước ướp thịt sống làm nước chấm."
    ],
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety"
  },
  {
    "category": "An toàn & Bảo quản",
    "title": "Cất thức ăn thừa đúng thời điểm",
    "desc": "Chia nhỏ thức ăn để làm lạnh nhanh, không đợi nguội hoàn toàn ngoài bàn.",
    "points": [
      "Cho đồ dễ hỏng vào hộp nông, đậy kín và làm lạnh trong vòng 2 giờ; trong thời tiết trên 32°C, trong vòng 1 giờ.",
      "Giữ lạnh ở mức 4°C hoặc thấp hơn.",
      "Khi hâm thức ăn thừa, kiểm tra phần giữa đạt ít nhất 74°C."
    ],
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety"
  },
  {
    "category": "An toàn & Bảo quản",
    "title": "Kiểm tra gà chín bằng nhiệt kế",
    "desc": "Màu thịt và thời gian nấu không đủ để khẳng định thực phẩm chín an toàn.",
    "points": [
      "Đo phần dày nhất của thịt, tránh chạm xương.",
      "Với thịt gia cầm, nhiệt độ tâm tối thiểu là 74°C.",
      "Rửa đầu đo trước và sau mỗi lần dùng."
    ],
    "source": "https://akaprod-www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
  },
  {
    "category": "Nấu cơm & Xôi",
    "title": "Hấp xôi đều hơi, hạt rời mềm",
    "desc": "Giữ đường thoát hơi và kiểm tra nước trong nồi.",
    "points": [
      "Ngâm nếp theo công thức, để ráo rồi cho vào xửng.",
      "Tạo vài lỗ nhỏ giữa lớp nếp để hơi nước đi lên.",
      "Đảo nhẹ khi gần chín, thêm nước nóng vào nồi nếu cần, tránh nước chạm nếp."
    ]
  },
  {
    "category": "Cứu cánh món ăn",
    "title": "Pha nước sốt bị quá đặc",
    "desc": "Chỉnh độ sánh theo món và nêm lại sau khi pha loãng.",
    "points": [
      "Hạ lửa, thêm nước nóng hoặc nước dùng không nêm từng muỗng.",
      "Khuấy đều, đun nhẹ đến khi đạt độ sánh mong muốn.",
      "Nếm và điều chỉnh gia vị, không đổ nhiều nước một lúc."
    ]
  }
];

if (typeof cookbookCatalogFromSQLite === 'undefined') {
  initialRecipes.unshift(...newRegionalRecipes);
  kitchenTips.unshift(...newKitchenTips);
}

// Nội dung bổ sung 26/12/2026: công thức vùng cao, bếp gia đình, dụng cụ.
// Nội dung biên soạn riêng; nguồn tham khảo văn hóa và an toàn được lưu theo món.
const newCookbookRecipes = [
  {
    "id": "cookbook-vungcao-xoi-vo-dau-xanh",
    "code": "VC001",
    "title": "Xôi vò đậu xanh",
    "region": "Miền Bắc",
    "category": "mon-com",
    "categoryName": "Món Cơm & Xôi",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Xửng hấp",
    "deviceName": "Xửng hấp",
    "image": "assets/regional/xoi-vo-dau-xanh.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://vietnamnet.vn/huong-dan-nau-xoi-vo-va-ruou-nep-than-cho-ngay-tet-doan-ngo-308271.html",
    "sourceLabel": "Nguồn tham khảo món ăn và văn hóa",
    "description": "Xôi nếp dẻo tơi, từng hạt áo đậu xanh bùi; món nếp phổ biến ở miền Bắc, phù hợp mâm cơm vùng cao.",
    "prepTime": 25,
    "cookTime": 45,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 4,
    "estimatedCost": 45000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Miền Bắc",
      "Xửng hấp",
      "Ẩm thực vùng cao",
      "Xôi vò đậu xanh"
    ],
    "tips": [
      "Nếp phải ráo để đậu bám đều và xôi không vón.",
      "Đậu nghiền lúc ấm dễ tơi hơn."
    ],
    "ingredients": [
      {
        "name": "Gạo nếp",
        "amount": 400,
        "unit": "g",
        "note": "Ngâm 4–6 giờ trong ngăn mát"
      },
      {
        "name": "Đậu xanh cà vỏ",
        "amount": 200,
        "unit": "g",
        "note": "Ngâm 2–3 giờ"
      },
      {
        "name": "Muối",
        "amount": 0.5,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị nếp và đậu",
        "desc": "Vo nếp, đậu riêng; ngâm theo ghi chú rồi để thật ráo. Thời gian ngâm không tính vào thời gian nấu.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Hấp đậu xanh",
        "desc": "Hấp đậu đến mềm, nghiền hoặc giã khi còn ấm cho thật tơi.",
        "timer": 20
      },
      {
        "step": 3,
        "title": "Trộn và hấp nếp",
        "desc": "Trộn nếp ráo với muối, dầu và khoảng hai phần ba đậu. Dàn vào xửng, chừa lỗ thoát hơi và hấp tới khi nếp chín mềm.",
        "timer": 25
      },
      {
        "step": 4,
        "title": "Vò xôi",
        "desc": "Trải xôi ra khay sạch, rắc phần đậu còn lại, đảo tơi và dùng ấm.",
        "timer": 10
      }
    ]
  },
  {
    "id": "cookbook-vungcao-ga-nuong-mac-khen",
    "code": "VC002",
    "title": "Gà nướng mắc khén",
    "region": "Tây Bắc",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Lò nướng",
    "deviceName": "Lò nướng",
    "image": "assets/regional/ga-nuong-mac-khen.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://dantoc.vietnamtourism.gov.vn/nhung-mon-am-thuc-dac-trung-vung-tay-bac/",
    "sourceLabel": "Nguồn tham khảo món ăn và văn hóa",
    "description": "Gà nướng thơm mắc khén, sả, hạt dổi theo cảm hứng ẩm thực người Thái vùng Tây Bắc.",
    "prepTime": 25,
    "cookTime": 45,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 165000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Tây Bắc",
      "Lò nướng",
      "Ẩm thực vùng cao",
      "Gà nướng mắc khén"
    ],
    "tips": [
      "Hạt dổi có mùi đậm; không dùng quá nhiều.",
      "Dùng nhiệt kế thực phẩm thay vì chỉ dựa màu da."
    ],
    "ingredients": [
      {
        "name": "Đùi gà nguyên xương",
        "amount": 800,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Mắc khén rang",
        "amount": 2,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Hạt dổi rang",
        "amount": 1,
        "unit": "hạt",
        "note": ""
      },
      {
        "name": "Sả",
        "amount": 2,
        "unit": "cây",
        "note": ""
      },
      {
        "name": "Gừng",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 3,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1.5,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Làm gia vị",
        "desc": "Giã mắc khén và hạt dổi rang cùng sả, tỏi, gừng; trộn mắm và dầu.",
        "timer": 8
      },
      {
        "step": 2,
        "title": "Ướp gà",
        "desc": "Thấm khô gà, xoa gia vị đều; ướp trong ngăn mát ít nhất 30 phút, có thể chuẩn bị trước.",
        "timer": 15
      },
      {
        "step": 3,
        "title": "Nướng",
        "desc": "Làm nóng lò theo hướng dẫn; đặt gà lên khay, nướng khoảng 190°C, trở nếu cần. Kiểm tra phần dày nhất đạt ít nhất 74°C.",
        "timer": 40
      },
      {
        "step": 4,
        "title": "Bày món",
        "desc": "Để gà nghỉ vài phút, bày với xôi và chẩm chéo. Không dùng nước ướp thịt sống làm nước chấm.",
        "timer": 5
      }
    ]
  },
  {
    "id": "cookbook-vungcao-lon-ban-nuong-rieng-sa",
    "code": "VC003",
    "title": "Thịt lợn bản nướng riềng sả",
    "region": "Tây Bắc",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Lò nướng",
    "deviceName": "Lò nướng",
    "image": "assets/regional/lon-ban-nuong-rieng-sa.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://dantoc.vietnamtourism.gov.vn/nhung-mon-am-thuc-dac-trung-vung-tay-bac/",
    "sourceLabel": "Nguồn tham khảo món ăn và văn hóa",
    "description": "Thịt vai nướng thơm riềng, sả, gia vị núi rừng; phiên bản dễ chế biến tại nhà.",
    "prepTime": 25,
    "cookTime": 30,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 130000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Tây Bắc",
      "Lò nướng",
      "Ẩm thực vùng cao",
      "Thịt lợn bản nướng riềng sả"
    ],
    "tips": [
      "Nếu dùng thịt thái mỏng, kiểm tra sớm để tránh khô.",
      "Chỉ dùng mật ong lượng nhỏ để hạn chế cháy ngoài."
    ],
    "ingredients": [
      {
        "name": "Thịt vai lợn nguyên miếng",
        "amount": 600,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Riềng",
        "amount": 35,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sả",
        "amount": 3,
        "unit": "cây",
        "note": ""
      },
      {
        "name": "Mắc khén rang",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Hành tím",
        "amount": 3,
        "unit": "củ",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1.5,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Mật ong",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Thái thịt",
        "desc": "Thấm khô, thái miếng dày đều khoảng 1,5–2 cm.",
        "timer": 7
      },
      {
        "step": 2,
        "title": "Ướp",
        "desc": "Băm riềng, sả, hành và trộn cùng gia vị; ướp thịt trong ngăn mát 30 phút hoặc lâu hơn nếu thuận tiện.",
        "timer": 15
      },
      {
        "step": 3,
        "title": "Nướng",
        "desc": "Nướng ở khoảng 190°C, trở mặt giữa chừng. Kiểm tra thịt nguyên miếng đạt 63°C ở tâm, nghỉ ít nhất 3 phút.",
        "timer": 25
      },
      {
        "step": 4,
        "title": "Hoàn thành",
        "desc": "Bày thịt với rau sạch, cơm và chẩm chéo.",
        "timer": 5
      }
    ]
  },
  {
    "id": "cookbook-vungcao-men-men-ha-giang",
    "code": "VC004",
    "title": "Mèn mén Hà Giang",
    "region": "Đông Bắc",
    "category": "mon-com",
    "categoryName": "Món Cơm & Xôi",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Xửng hấp",
    "deviceName": "Xửng hấp",
    "image": "assets/regional/men-men-ha-giang.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://govietnam.travel/food/men-men-men-men-ngo-2/",
    "sourceLabel": "Nguồn tham khảo món ăn và văn hóa",
    "description": "Ngô tẻ xay đồ hai lượt thành hạt vàng tơi, món lương thực truyền thống của người Mông ở cao nguyên đá.",
    "prepTime": 20,
    "cookTime": 50,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 30000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Đông Bắc",
      "Xửng hấp",
      "Ẩm thực vùng cao",
      "Mèn mén Hà Giang"
    ],
    "tips": [
      "Đừng nén bột chặt vì hơi nước cần lưu thông.",
      "Thêm nước từ từ, không dùng hết nếu bột đã ẩm."
    ],
    "ingredients": [
      {
        "name": "Bột ngô tẻ xay vừa",
        "amount": 300,
        "unit": "g",
        "note": "Loại dùng làm thực phẩm, không phải bột bắp tinh luyện"
      },
      {
        "name": "Nước sạch",
        "amount": 180,
        "unit": "ml",
        "note": "Thêm dần, lượng thực tế tùy độ ẩm bột"
      },
      {
        "name": "Muối",
        "amount": 0.25,
        "unit": "thìa cà phê",
        "note": "Tùy khẩu vị"
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Làm ẩm bột",
        "desc": "Sàng bỏ vón lớn, rưới phần nước từng ít và bóp tơi đến khi bột ẩm đều, không nhão.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Đồ lần một",
        "desc": "Dàn bột vào khăn hấp sạch trong xửng, hấp đến khi hơi lên đều và bột kết lại nhẹ.",
        "timer": 20
      },
      {
        "step": 3,
        "title": "Làm tơi",
        "desc": "Đổ ra khay sạch, để bớt nóng, tách hạt và rưới chút nước nếu khô.",
        "timer": 10
      },
      {
        "step": 4,
        "title": "Đồ lần hai",
        "desc": "Đồ đến khi ngô mềm, mềm bùi và không còn vị bột sống; ăn cùng canh rau.",
        "timer": 30
      }
    ]
  },
  {
    "id": "cookbook-vungcao-ga-den-ham-nam-huong",
    "code": "VC005",
    "title": "Gà đen hầm nấm hương",
    "region": "Đông Bắc",
    "category": "mon-canh",
    "categoryName": "Món Canh Thanh Mát",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Nồi hầm",
    "deviceName": "Nồi hầm",
    "image": "assets/regional/ga-den-ham-nam-huong.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://dantoc.vietnamtourism.gov.vn/ga-den-bo-duong-cua-dong-bao-mong-xu-tuyen/",
    "sourceLabel": "Nguồn tham khảo món ăn và văn hóa",
    "description": "Món hầm gia đình lấy cảm hứng từ giống gà đen của đồng bào vùng cao, nấu cùng nấm và gừng.",
    "prepTime": 20,
    "cookTime": 65,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 210000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Đông Bắc",
      "Nồi hầm",
      "Ẩm thực vùng cao",
      "Gà đen hầm nấm hương"
    ],
    "tips": [
      "Hầm sôi nhẹ để nước dùng đỡ đục.",
      "Không rửa gà sống dưới vòi nước làm bắn nước sang khu vực chế biến."
    ],
    "ingredients": [
      {
        "name": "Gà đen đã sơ chế tại nơi bán",
        "amount": 800,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nấm hương khô",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Gừng",
        "amount": 25,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Hành tím",
        "amount": 3,
        "unit": "củ",
        "note": ""
      },
      {
        "name": "Nước",
        "amount": 1.3,
        "unit": "lít",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Hành lá",
        "amount": 15,
        "unit": "g",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Ngâm nấm theo hướng dẫn, bỏ chân cứng. Thấm khô gà và chặt khúc bằng dụng cụ riêng.",
        "timer": 15
      },
      {
        "step": 2,
        "title": "Nấu nền",
        "desc": "Đun nước với hành và gừng, cho gà vào; hớt bọt khi sôi.",
        "timer": 10
      },
      {
        "step": 3,
        "title": "Hầm",
        "desc": "Hạ lửa nhỏ, thêm nấm và hầm tới mềm; kiểm tra tâm thịt gà ít nhất 74°C.",
        "timer": 50
      },
      {
        "step": 4,
        "title": "Nêm",
        "desc": "Nêm nước mắm, thêm hành lá và dùng nóng.",
        "timer": 5
      }
    ]
  },
  {
    "id": "cookbook-vungcao-banh-tam-giac-mach-ap-chao",
    "code": "VC006",
    "title": "Bánh tam giác mạch áp chảo",
    "region": "Đông Bắc",
    "category": "banh-anvat",
    "categoryName": "Bánh & Tráng Miệng",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Chảo chống dính",
    "deviceName": "Chảo chống dính",
    "image": "assets/regional/banh-tam-giac-mach-ap-chao.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://nongthon.vietnamtourism.gov.vn/tu-hoa-tam-giac-mach-den-nhung-mon-ngon-lam-say-long-du-khach/",
    "sourceLabel": "Nguồn tham khảo món ăn và văn hóa",
    "description": "Bánh từ bột hạt tam giác mạch, phiên bản áp chảo lấy cảm hứng từ bánh dân dã của Hà Giang.",
    "prepTime": 15,
    "cookTime": 25,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 40000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Đông Bắc",
      "Chảo chống dính",
      "Ẩm thực vùng cao",
      "Bánh tam giác mạch áp chảo"
    ],
    "tips": [
      "Chọn bột hạt tam giác mạch thực phẩm, không dùng hạt giống gieo trồng.",
      "Nặn bánh mỏng đều để chín bên trong."
    ],
    "ingredients": [
      {
        "name": "Bột tam giác mạch",
        "amount": 180,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Bột gạo",
        "amount": 40,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước ấm",
        "amount": 150,
        "unit": "ml",
        "note": ""
      },
      {
        "name": "Đường",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Muối",
        "amount": 0.25,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Trộn bột",
        "desc": "Trộn hai loại bột, đường, muối; rót nước ấm từng ít tới khi có khối bột mềm, nặn được.",
        "timer": 7
      },
      {
        "step": 2,
        "title": "Tạo bánh",
        "desc": "Chia thành 8 bánh nhỏ, ép dẹt khoảng 0,7 cm.",
        "timer": 8
      },
      {
        "step": 3,
        "title": "Áp chảo",
        "desc": "Phết dầu mỏng lên chảo ở lửa vừa nhỏ, áp hai mặt, đậy hé nắp tới khi bánh chín xuyên tâm, không còn bột sống.",
        "timer": 25
      },
      {
        "step": 4,
        "title": "Thưởng thức",
        "desc": "Dùng bánh còn ấm; có thể thêm chút mật ong khi ăn.",
        "timer": null
      }
    ]
  },
  {
    "id": "cookbook-vungcao-khoai-lang-nuong-noi-chien",
    "code": "VC007",
    "title": "Khoai lang nướng nồi chiên không dầu",
    "region": "Bếp gia đình",
    "category": "banh-anvat",
    "categoryName": "Bánh & Tráng Miệng",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Nồi chiên không dầu",
    "deviceName": "Nồi chiên không dầu",
    "image": "assets/regional/khoai-lang-nuong-noi-chien.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://extension.umaine.edu/food-health/2026/05/07/air-fryer-101/",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Khoai nướng vỏ thơm, ruột mềm; dễ làm với nồi chiên.",
    "prepTime": 10,
    "cookTime": 35,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 3,
    "estimatedCost": 35000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Nồi chiên không dầu",
      "Nấu cùng thiết bị",
      "Khoai lang nướng nồi chiên không dầu"
    ],
    "tips": [
      "Không nhồi đầy giỏ, để khí nóng lưu thông.",
      "Củ nhỏ chín sớm hơn, lấy ra trước."
    ],
    "ingredients": [
      {
        "name": "Khoai lang",
        "amount": 600,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": "Không bắt buộc"
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Rửa khoai dưới vòi nước, thấm khô; chọn củ cùng cỡ.",
        "timer": 8
      },
      {
        "step": 2,
        "title": "Xếp khoai",
        "desc": "Châm vài lỗ nhỏ, phết lớp dầu rất mỏng nếu muốn; xếp một lớp trong giỏ.",
        "timer": 2
      },
      {
        "step": 3,
        "title": "Nướng",
        "desc": "Nướng khoảng 180°C, lật một lần; thời gian 25–35 phút tùy kích cỡ, xiên thử thấy mềm xuyên tâm.",
        "timer": 35
      },
      {
        "step": 4,
        "title": "Dùng",
        "desc": "Gắp bằng kẹp chịu nhiệt, để bớt nóng rồi bổ đôi.",
        "timer": 3
      }
    ]
  },
  {
    "id": "cookbook-vungcao-ca-hoi-toi-noi-chien",
    "code": "VC008",
    "title": "Cá hồi tỏi bằng nồi chiên không dầu",
    "region": "Bếp gia đình",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Nồi chiên không dầu",
    "deviceName": "Nồi chiên không dầu",
    "image": "assets/regional/ca-hoi-toi-noi-chien.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Phi lê cá hồi ướp tỏi, chanh và tiêu; nướng nhanh cho bề mặt vàng nhẹ.",
    "prepTime": 15,
    "cookTime": 14,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 2,
    "estimatedCost": 135000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Nồi chiên không dầu",
      "Nấu cùng thiết bị",
      "Cá hồi tỏi bằng nồi chiên không dầu"
    ],
    "tips": [
      "Thời gian thay đổi theo độ dày và công suất nồi.",
      "Không quét lại sốt đã chạm cá sống."
    ],
    "ingredients": [
      {
        "name": "Phi lê cá hồi",
        "amount": 300,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 2,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Chanh",
        "amount": 0.5,
        "unit": "quả",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 2,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Tiêu",
        "amount": 0.25,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Muối",
        "amount": 0.25,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Thấm khô cá bằng khăn sạch, kiểm tra xương dăm.",
        "timer": 5
      },
      {
        "step": 2,
        "title": "Ướp",
        "desc": "Trộn tỏi băm, dầu, muối và tiêu; phết lên cá.",
        "timer": 10
      },
      {
        "step": 3,
        "title": "Nướng",
        "desc": "Xếp cá không chồng lên nhau. Nướng khoảng 180°C, kiểm tra sớm từ phút 8; cá chín khi tâm đạt 63°C.",
        "timer": 12
      },
      {
        "step": 4,
        "title": "Hoàn thành",
        "desc": "Gắp cá ra đĩa sạch, thêm nước chanh và ăn ngay.",
        "timer": 2
      }
    ]
  },
  {
    "id": "cookbook-vungcao-dui-ga-sua-chua-noi-chien",
    "code": "VC009",
    "title": "Đùi gà ướp sữa chua nướng nồi chiên",
    "region": "Bếp gia đình",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Nồi chiên không dầu",
    "deviceName": "Nồi chiên không dầu",
    "image": "assets/regional/dui-ga-sua-chua-noi-chien.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://extension.umaine.edu/food-health/2026/05/07/air-fryer-101/",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Đùi gà ướp sữa chua không đường, tỏi và nghệ, lớp ngoài vàng thơm.",
    "prepTime": 15,
    "cookTime": 28,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 3,
    "estimatedCost": 85000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Nồi chiên không dầu",
      "Nấu cùng thiết bị",
      "Đùi gà ướp sữa chua nướng nồi chiên"
    ],
    "tips": [
      "Ướp trong ngăn mát, không để thịt sống ngoài lâu.",
      "Không dựa vào màu da để xác định gà đã chín."
    ],
    "ingredients": [
      {
        "name": "Đùi gà",
        "amount": 600,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sữa chua không đường",
        "amount": 100,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 3,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Bột nghệ",
        "amount": 0.5,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Ướp",
        "desc": "Thấm khô gà, trộn sữa chua, tỏi, nghệ và mắm; ướp trong ngăn mát 30 phút.",
        "timer": 15
      },
      {
        "step": 2,
        "title": "Xếp giỏ",
        "desc": "Gạt bớt lớp sốt dày dễ cháy, xếp gà một lớp, quét dầu mỏng.",
        "timer": 3
      },
      {
        "step": 3,
        "title": "Nướng",
        "desc": "Nướng khoảng 180°C, trở khi giữa thời gian; kiểm tra phần dày nhất đạt tối thiểu 74°C, không chạm xương.",
        "timer": 25
      },
      {
        "step": 4,
        "title": "Dùng",
        "desc": "Cho gà ra đĩa sạch, để nghỉ vài phút và ăn với rau.",
        "timer": 3
      }
    ]
  },
  {
    "id": "cookbook-vungcao-khoai-tay-hap-vi-song",
    "code": "VC010",
    "title": "Khoai tây hấp bằng lò vi sóng",
    "region": "Bếp gia đình",
    "category": "mon-hap",
    "categoryName": "Món Hấp",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Lò vi sóng",
    "deviceName": "Lò vi sóng",
    "image": "assets/regional/khoai-tay-hap-vi-song.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Khoai tây cắt miếng hấp nhanh bằng hơi nước trong lò vi sóng.",
    "prepTime": 7,
    "cookTime": 8,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 2,
    "estimatedCost": 25000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Lò vi sóng",
      "Nấu cùng thiết bị",
      "Khoai tây hấp bằng lò vi sóng"
    ],
    "tips": [
      "Không dùng tô có viền kim loại.",
      "Cẩn thận hơi nóng khi mở nắp."
    ],
    "ingredients": [
      {
        "name": "Khoai tây",
        "amount": 350,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước",
        "amount": 2,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ô liu",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Hành lá",
        "amount": 10,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Muối",
        "amount": 0.25,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Sơ chế",
        "desc": "Bỏ củ xanh hoặc mọc mầm; rửa, cắt miếng đều khoảng 2–3 cm.",
        "timer": 5
      },
      {
        "step": 2,
        "title": "Cho vào tô",
        "desc": "Dùng tô chịu vi sóng, thêm nước, đậy nắp có lỗ thoát hơi; không đậy kín.",
        "timer": 2
      },
      {
        "step": 3,
        "title": "Hấp",
        "desc": "Ở khoảng 700–800W, quay 4 phút, đảo rồi quay từng 1–2 phút tới khi khoai mềm. Để yên 1 phút.",
        "timer": 8
      },
      {
        "step": 4,
        "title": "Nêm",
        "desc": "Mở nắp tránh hơi nóng, thêm dầu, hành và muối.",
        "timer": 2
      }
    ]
  },
  {
    "id": "cookbook-vungcao-yen-mach-chuoi-vi-song",
    "code": "VC011",
    "title": "Yến mạch chuối bằng lò vi sóng",
    "region": "Bếp gia đình",
    "category": "thuc-uong",
    "categoryName": "Đồ Uống & Ăn Sáng",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Lò vi sóng",
    "deviceName": "Lò vi sóng",
    "image": "assets/regional/yen-mach-chuoi-vi-song.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Cháo yến mạch chuối mềm thơm, món ăn sáng nhanh với tô chịu vi sóng.",
    "prepTime": 5,
    "cookTime": 5,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 1,
    "estimatedCost": 20000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Lò vi sóng",
      "Nấu cùng thiết bị",
      "Yến mạch chuối bằng lò vi sóng"
    ],
    "tips": [
      "Tô nên lớn gấp vài lần phần cháo để tránh trào.",
      "Công suất và loại yến mạch ảnh hưởng thời gian; dừng kiểm tra thường xuyên."
    ],
    "ingredients": [
      {
        "name": "Yến mạch cán",
        "amount": 45,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sữa tươi hoặc nước",
        "amount": 200,
        "unit": "ml",
        "note": ""
      },
      {
        "name": "Chuối chín",
        "amount": 1,
        "unit": "quả",
        "note": ""
      },
      {
        "name": "Bột quế",
        "amount": 0.25,
        "unit": "thìa cà phê",
        "note": "Tùy thích"
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Trộn",
        "desc": "Dằm nửa quả chuối trong tô lớn an toàn vi sóng, cho yến mạch và sữa vào khuấy.",
        "timer": 3
      },
      {
        "step": 2,
        "title": "Quay",
        "desc": "Quay ở 700W khoảng 1–2 phút, dừng khuấy để hạn chế trào.",
        "timer": 2
      },
      {
        "step": 3,
        "title": "Nấu tiếp",
        "desc": "Quay từng 30–60 giây tới khi yến mạch mềm và sôi nhẹ; để yên 1 phút.",
        "timer": 3
      },
      {
        "step": 4,
        "title": "Bày",
        "desc": "Thêm lát chuối còn lại và quế khi dùng.",
        "timer": 2
      }
    ]
  },
  {
    "id": "cookbook-vungcao-bong-cai-hap-vi-song",
    "code": "VC012",
    "title": "Bông cải xanh hấp lò vi sóng",
    "region": "Bếp gia đình",
    "category": "mon-hap",
    "categoryName": "Món Hấp",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Lò vi sóng",
    "deviceName": "Lò vi sóng",
    "image": "assets/regional/bong-cai-hap-vi-song.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Bông cải xanh hấp nhanh bằng chút nước, nêm dầu mè sau khi chín.",
    "prepTime": 7,
    "cookTime": 6,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 2,
    "estimatedCost": 30000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Lò vi sóng",
      "Nấu cùng thiết bị",
      "Bông cải xanh hấp lò vi sóng"
    ],
    "tips": [
      "Không dùng dụng cụ kim loại hoặc hộp nhựa không có nhãn an toàn vi sóng.",
      "Thêm thời gian từng ít để rau không mềm quá."
    ],
    "ingredients": [
      {
        "name": "Bông cải xanh",
        "amount": 300,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước",
        "amount": 2,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu mè",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Muối",
        "amount": 0.25,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Rửa bông cải, cắt bông nhỏ đều và thái phần cuống mềm.",
        "timer": 5
      },
      {
        "step": 2,
        "title": "Xếp tô",
        "desc": "Cho rau và nước vào tô chịu vi sóng, đậy nắp thoát hơi.",
        "timer": 2
      },
      {
        "step": 3,
        "title": "Hấp",
        "desc": "Quay ở 700–800W trong 3 phút, kiểm tra rồi thêm từng 30–60 giây tới độ chín mong muốn.",
        "timer": 5
      },
      {
        "step": 4,
        "title": "Nêm",
        "desc": "Để yên 1 phút, mở nắp hướng ra xa mặt, trộn dầu mè và muối.",
        "timer": 1
      }
    ]
  },
  {
    "id": "cookbook-vungcao-bo-ham-khoai-tay-ap-suat",
    "code": "VC013",
    "title": "Bò hầm khoai tây bằng nồi áp suất",
    "region": "Bếp gia đình",
    "category": "mon-kho",
    "categoryName": "Món Kho Đậm Đà",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Nồi áp suất",
    "deviceName": "Nồi áp suất",
    "image": "assets/regional/bo-ham-khoai-tay-ap-suat.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://instantpot.com/pages/frequently-asked-questions/",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Thịt bò hầm mềm cùng khoai tây, cà rốt; phiên bản nồi áp suất có nước dùng đủ.",
    "prepTime": 20,
    "cookTime": 60,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 185000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Nồi áp suất",
      "Nấu cùng thiết bị",
      "Bò hầm khoai tây bằng nồi áp suất"
    ],
    "tips": [
      "Không ép mở nắp hoặc che van thoát hơi.",
      "Tính thời gian tăng và giảm áp riêng; làm theo hướng dẫn từng model."
    ],
    "ingredients": [
      {
        "name": "Thịt bò bắp",
        "amount": 500,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Khoai tây",
        "amount": 300,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Cà rốt",
        "amount": 150,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Cà chua",
        "amount": 150,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Hành tây",
        "amount": 100,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 3,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Nước dùng",
        "amount": 500,
        "unit": "ml",
        "note": "Tuân thủ lượng chất lỏng tối thiểu của nồi"
      },
      {
        "name": "Nước mắm",
        "amount": 1.5,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Sơ chế",
        "desc": "Thái bò khối, cắt khoai và cà rốt miếng lớn, băm hành tỏi.",
        "timer": 15
      },
      {
        "step": 2,
        "title": "Xào và thêm nước",
        "desc": "Phi hành tỏi ở chế độ xào hoặc chảo riêng, đảo bò săn, thêm cà chua và nước dùng loãng. Cạo đáy sạch cặn cháy.",
        "timer": 10
      },
      {
        "step": 3,
        "title": "Hầm",
        "desc": "Kiểm tra gioăng và van, không vượt mức nồi. Nấu áp suất theo hướng dẫn khoảng 20–25 phút, để xả tự nhiên; chỉ mở khi hết áp.",
        "timer": 35
      },
      {
        "step": 4,
        "title": "Thêm rau",
        "desc": "Mở nắp an toàn, thêm khoai cà rốt, nấu không áp suất đến mềm. Nêm và ăn nóng.",
        "timer": 15
      }
    ]
  },
  {
    "id": "cookbook-vungcao-com-ga-nam-noi-com",
    "code": "VC014",
    "title": "Cơm gà nấm hương trộn bằng nồi cơm điện",
    "region": "Bếp gia đình",
    "category": "mon-com",
    "categoryName": "Món Cơm & Xôi",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Nồi cơm điện",
    "deviceName": "Nồi cơm điện",
    "image": "assets/regional/com-ga-nam-noi-com.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Cơm nấm nấu bằng nồi cơm điện, trộn cùng thịt gà đã nấu chín và hành lá.",
    "prepTime": 20,
    "cookTime": 35,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 4,
    "estimatedCost": 100000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Nồi cơm điện",
      "Nấu cùng thiết bị",
      "Cơm gà nấm hương trộn bằng nồi cơm điện"
    ],
    "tips": [
      "Không mặc định chế độ cơm sẽ làm gà sống chín tới tâm.",
      "Không cất cơm hoặc gà lâu ở nhiệt độ phòng."
    ],
    "ingredients": [
      {
        "name": "Gạo tẻ",
        "amount": 350,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Thịt đùi gà đã chín",
        "amount": 350,
        "unit": "g",
        "note": "Vừa nấu chín hoặc bảo quản lạnh đúng cách"
      },
      {
        "name": "Nấm hương tươi",
        "amount": 120,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Gừng",
        "amount": 15,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Hành lá",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước dùng gà",
        "amount": 450,
        "unit": "ml",
        "note": "Điều chỉnh theo vạch nồi"
      },
      {
        "name": "Nước mắm",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Chuẩn bị",
        "desc": "Vo gạo; thái nấm, gừng và gà chín thành miếng vừa.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Nấu cơm",
        "desc": "Cho gạo, nấm, gừng và nước dùng theo vạch phù hợp của nồi; nấu chương trình cơm.",
        "timer": 30
      },
      {
        "step": 3,
        "title": "Thêm gà",
        "desc": "Hâm riêng gà đã bảo quản lạnh đến 74°C; trộn vào cơm nóng cùng mắm rồi đậy 5 phút.",
        "timer": 5
      },
      {
        "step": 4,
        "title": "Hoàn thành",
        "desc": "Đảo tơi, thêm hành và dùng ngay; cất phần thừa trong hộp nông đúng thời gian an toàn.",
        "timer": 5
      }
    ]
  },
  {
    "id": "cookbook-vungcao-ca-bong-kho-nghe-noi-dat",
    "code": "VC015",
    "title": "Cá bống kho nghệ nồi đất",
    "region": "Bếp gia đình",
    "category": "mon-kho",
    "categoryName": "Món Kho Đậm Đà",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Nồi đất",
    "deviceName": "Nồi đất",
    "image": "assets/regional/ca-bong-kho-nghe-noi-dat.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Cá bống kho nghệ, hành tím và tiêu trong nồi đất, nước kho sánh vừa.",
    "prepTime": 20,
    "cookTime": 35,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 3,
    "estimatedCost": 75000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Nồi đất",
      "Nấu cùng thiết bị",
      "Cá bống kho nghệ nồi đất"
    ],
    "tips": [
      "Không đặt nồi đất thường lên bếp nếu nhà sản xuất không cho phép.",
      "Tránh sốc nhiệt, không đổ nước lạnh vào nồi đang nóng."
    ],
    "ingredients": [
      {
        "name": "Cá bống đã làm sạch",
        "amount": 450,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nghệ tươi",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Hành tím",
        "amount": 3,
        "unit": "củ",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 2,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Đường",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Nước",
        "amount": 150,
        "unit": "ml",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa cà phê",
        "note": ""
      },
      {
        "name": "Tiêu",
        "amount": 0.5,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Ướp cá",
        "desc": "Thấm khô cá; trộn với nghệ giã, hành, mắm, đường, tiêu trong ngăn mát.",
        "timer": 15
      },
      {
        "step": 2,
        "title": "Chuẩn bị nồi",
        "desc": "Dùng nồi đất loại đặt bếp trực tiếp được, cho dầu và cá, thêm nước.",
        "timer": 5
      },
      {
        "step": 3,
        "title": "Kho",
        "desc": "Đun từ lửa nhỏ, sôi nhẹ khoảng 25–30 phút, kiểm tra cá chín ít nhất 63°C; thêm nước nóng khi cần.",
        "timer": 30
      },
      {
        "step": 4,
        "title": "Dọn",
        "desc": "Nêm lại, rắc tiêu, dùng với cơm.",
        "timer": 5
      }
    ]
  },
  {
    "id": "cookbook-vungcao-dau-phu-ap-chao-sa-ot",
    "code": "VC016",
    "title": "Đậu phụ áp chảo sả ớt",
    "region": "Bếp gia đình",
    "category": "mon-chay",
    "categoryName": "Món Chay Thanh Tịnh",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Chảo chống dính",
    "deviceName": "Chảo chống dính",
    "image": "assets/regional/dau-phu-ap-chao-sa-ot.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Đậu phụ vàng giòn mặt, quyện sả băm và ớt; món chay dễ làm.",
    "prepTime": 15,
    "cookTime": 15,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 3,
    "estimatedCost": 35000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Chảo chống dính",
      "Nấu cùng thiết bị",
      "Đậu phụ áp chảo sả ớt"
    ],
    "tips": [
      "Đậu ráo giúp dầu ít bắn.",
      "Không dùng dụng cụ kim loại làm xước chảo phủ chống dính."
    ],
    "ingredients": [
      {
        "name": "Đậu phụ chắc",
        "amount": 400,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Sả",
        "amount": 3,
        "unit": "cây",
        "note": ""
      },
      {
        "name": "Ớt",
        "amount": 1,
        "unit": "quả",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 2,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Nước tương",
        "amount": 1.5,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 2,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Sơ chế",
        "desc": "Thấm đậu khô, cắt khối đều; băm sả, tỏi, ớt.",
        "timer": 10
      },
      {
        "step": 2,
        "title": "Áp chảo",
        "desc": "Làm ấm chảo ở lửa vừa, thêm dầu, áp đậu từng mặt tới vàng.",
        "timer": 10
      },
      {
        "step": 3,
        "title": "Đảo gia vị",
        "desc": "Gạt đậu sang bên, phi sả tỏi ớt ở lửa nhỏ, thêm nước tương rồi đảo đều.",
        "timer": 5
      },
      {
        "step": 4,
        "title": "Bày",
        "desc": "Dùng đậu nóng cùng cơm và rau.",
        "timer": 2
      }
    ]
  },
  {
    "id": "cookbook-vungcao-suon-nuong-mat-ong-lo-nuong",
    "code": "VC017",
    "title": "Sườn nướng mật ong bằng lò nướng",
    "region": "Bếp gia đình",
    "category": "mon-nuong",
    "categoryName": "Chiên & Nướng Giòn",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Lò nướng",
    "deviceName": "Lò nướng",
    "image": "assets/regional/suon-nuong-mat-ong-lo-nuong.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Sườn lợn nướng lò, phết sốt mật ong cuối thời gian nướng để tạo màu.",
    "prepTime": 20,
    "cookTime": 45,
    "difficulty": "Dễ",
    "difficultyLevel": "easy",
    "defaultServings": 4,
    "estimatedCost": 150000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Lò nướng",
      "Nấu cùng thiết bị",
      "Sườn nướng mật ong bằng lò nướng"
    ],
    "tips": [
      "Đường mật ong dễ cháy nên phết vào cuối.",
      "Không đo nhiệt kế sát xương."
    ],
    "ingredients": [
      {
        "name": "Sườn lợn",
        "amount": 650,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Mật ong",
        "amount": 2,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Nước mắm",
        "amount": 1.5,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Tỏi",
        "amount": 3,
        "unit": "tép",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Tiêu",
        "amount": 0.5,
        "unit": "thìa cà phê",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Ướp",
        "desc": "Thấm khô sườn, trộn tỏi, mắm, dầu, tiêu. Chia riêng mật ong sạch để phết sau; ướp ngăn mát.",
        "timer": 20
      },
      {
        "step": 2,
        "title": "Nướng lần đầu",
        "desc": "Làm nóng lò khoảng 180°C theo hướng dẫn. Xếp sườn trên khay và nướng tới gần chín.",
        "timer": 30
      },
      {
        "step": 3,
        "title": "Phết sốt",
        "desc": "Phết mật ong sạch, nướng thêm đến khi vàng. Kiểm tra thịt đạt ít nhất 63°C và nghỉ 3 phút; nếu muốn mềm hơn nướng thêm ở lửa vừa.",
        "timer": 15
      },
      {
        "step": 4,
        "title": "Dọn",
        "desc": "Cho sườn ra đĩa sạch, cắt miếng và ăn nóng.",
        "timer": 5
      }
    ]
  },
  {
    "id": "cookbook-vungcao-banh-bao-nhan-nam-hap",
    "code": "VC018",
    "title": "Bánh bao nhân nấm hấp",
    "region": "Bếp gia đình",
    "category": "banh-anvat",
    "categoryName": "Bánh & Tráng Miệng",
    "cuisine": "vietnam",
    "cuisineName": "Món Việt",
    "device": "Xửng hấp",
    "deviceName": "Xửng hấp",
    "image": "assets/regional/banh-bao-nhan-nam-hap.webp",
    "imageCredit": "Ảnh minh họa tạo bằng AI",
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety",
    "sourceLabel": "Nguồn tham khảo an toàn khi chế biến",
    "description": "Bánh bao mềm với nhân nấm hương, mộc nhĩ, cà rốt; phiên bản chay gia đình.",
    "prepTime": 35,
    "cookTime": 25,
    "difficulty": "Trung bình",
    "difficultyLevel": "medium",
    "defaultServings": 4,
    "estimatedCost": 65000,
    "rating": 0,
    "ratingCount": 0,
    "tags": [
      "Bếp gia đình",
      "Xửng hấp",
      "Nấu cùng thiết bị",
      "Bánh bao nhân nấm hấp"
    ],
    "tips": [
      "Nhân phải ráo để không làm ướt vỏ.",
      "Không để nước hấp chạm bánh và tránh mở nắp liên tục."
    ],
    "ingredients": [
      {
        "name": "Bột mì đa dụng",
        "amount": 300,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Men nở instant",
        "amount": 3,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Đường",
        "amount": 20,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước ấm",
        "amount": 170,
        "unit": "ml",
        "note": ""
      },
      {
        "name": "Nấm hương tươi",
        "amount": 100,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Mộc nhĩ khô",
        "amount": 10,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Cà rốt",
        "amount": 80,
        "unit": "g",
        "note": ""
      },
      {
        "name": "Nước tương",
        "amount": 1.5,
        "unit": "thìa canh",
        "note": ""
      },
      {
        "name": "Dầu ăn",
        "amount": 1,
        "unit": "thìa canh",
        "note": ""
      }
    ],
    "steps": [
      {
        "step": 1,
        "title": "Nhào bột",
        "desc": "Trộn bột, men, đường và nước ấm. Nhào mịn rồi ủ có che phủ đến nở rõ, khoảng 45–60 phút không tính vào thời gian chế biến.",
        "timer": 15
      },
      {
        "step": 2,
        "title": "Làm nhân",
        "desc": "Ngâm mộc nhĩ theo hướng dẫn, thái nhỏ với nấm và cà rốt, xào đến chín và ráo; nêm nước tương, để nguội.",
        "timer": 10
      },
      {
        "step": 3,
        "title": "Tạo hình",
        "desc": "Chia bột làm 8 phần, cán và gói nhân, đặt giấy lót phù hợp; để nghỉ 10 phút.",
        "timer": 15
      },
      {
        "step": 4,
        "title": "Hấp",
        "desc": "Chừa khoảng cách giữa bánh; hấp nước sôi nhẹ khoảng 15–20 phút tới khi vỏ chín, để yên vài phút rồi mở nắp tránh hơi.",
        "timer": 20
      }
    ]
  }
];

const additionalKitchenTips = [
  {
    "category": "Ẩm thực vùng cao",
    "title": "Vò xôi đậu xanh để hạt xôi rời",
    "desc": "Mẻ xôi vò tơi nhờ đậu nghiền khô và nếp ráo.",
    "points": [
      "Ngâm nếp và đậu riêng; để nếp ráo hẳn.",
      "Nghiền đậu chín khi còn ấm, trộn một phần trước khi hấp.",
      "Rắc phần còn lại vào xôi chín rồi xới nhẹ bằng đũa."
    ],
    "source": "https://vietnamnet.vn/huong-dan-nau-xoi-vo-va-ruou-nep-than-cho-ngay-tet-doan-ngo-308271.html"
  },
  {
    "category": "Ẩm thực vùng cao",
    "title": "Ướp gà nướng mắc khén đúng cách",
    "desc": "Gia vị thơm của Tây Bắc cần được dùng vừa phải.",
    "points": [
      "Rang và giã mắc khén, hạt dổi lượng nhỏ.",
      "Xoa đều sả, gừng và gia vị; ướp gà trong ngăn mát.",
      "Nướng tới khi nhiệt độ tâm ít nhất 74°C."
    ],
    "source": "https://dantoc.vietnamtourism.gov.vn/nhung-mon-am-thuc-dac-trung-vung-tay-bac/"
  },
  {
    "category": "Ẩm thực vùng cao",
    "title": "Làm mèn mén tơi bằng hai lần đồ",
    "desc": "Phân bố độ ẩm đều để bột ngô không bị vón.",
    "points": [
      "Rưới nước từng ít rồi bóp tơi bột.",
      "Đồ lần đầu cho hơi lên đều, đổ ra khay rồi làm tơi.",
      "Đồ lần thứ hai tới khi bột chín, không còn vị bột sống."
    ],
    "source": "https://govietnam.travel/food/men-men-men-men-ngo-2/"
  },
  {
    "category": "Ẩm thực vùng cao",
    "title": "Nướng thịt lợn bản riềng sả không khô",
    "desc": "Thái đều và kiểm tra độ chín bằng nhiệt kế.",
    "points": [
      "Thái miếng dày tương đương, ướp ngăn mát.",
      "Trở đều, tránh cháy đen bên ngoài.",
      "Thịt lợn nguyên miếng đạt 63°C và nghỉ 3 phút trước khi ăn."
    ],
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
  },
  {
    "category": "Ẩm thực vùng cao",
    "title": "Hầm gà đen cùng nấm hương",
    "desc": "Thời gian ninh phụ thuộc kích cỡ gà, không chỉ màu thịt.",
    "points": [
      "Ngâm nấm đúng hướng dẫn và thái gà bằng dụng cụ riêng.",
      "Hầm sôi nhẹ, hớt bọt khi cần.",
      "Đo tâm thịt gà đạt 74°C, sau đó nêm vừa ăn."
    ],
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
  },
  {
    "category": "Ẩm thực vùng cao",
    "title": "Nặn bánh tam giác mạch mềm đều",
    "desc": "Điều chỉnh nước theo khả năng hút nước của bột.",
    "points": [
      "Chọn bột tam giác mạch thực phẩm.",
      "Thêm nước từng ít, nặn bánh đều độ dày.",
      "Áp chảo lửa vừa nhỏ tới khi bột chín xuyên tâm."
    ],
    "source": "https://nongthon.vietnamtourism.gov.vn/tu-hoa-tam-giac-mach-den-nhung-mon-ngon-lam-say-long-du-khach/"
  },
  {
    "category": "Thiết bị & Nồi chiên",
    "title": "Không xếp kín giỏ nồi chiên không dầu",
    "desc": "Luồng khí nóng cần khoảng trống giữa các miếng.",
    "points": [
      "Xếp một lớp, tránh chồng kín thực phẩm.",
      "Chia mẻ khi giỏ nhỏ; lật hoặc xóc nếu phù hợp món.",
      "Kiểm tra nhiệt độ tâm của thịt và cá trước khi ăn."
    ],
    "source": "https://extension.umaine.edu/food-health/2026/05/07/air-fryer-101/"
  },
  {
    "category": "Thiết bị & Nồi chiên",
    "title": "Vệ sinh nồi chiên sau khi nấu",
    "desc": "Làm sạch khay giúp hạn chế cặn cháy và mùi cũ.",
    "points": [
      "Tắt điện, rút phích, chờ thiết bị nguội.",
      "Rửa giỏ và khay theo hướng dẫn từng model.",
      "Lau khoang bằng khăn phù hợp, tránh nước vào phần điện."
    ],
    "source": "https://extension.umaine.edu/food-health/2026/05/07/air-fryer-101/"
  },
  {
    "category": "Thiết bị & Nồi chiên",
    "title": "Điều chỉnh thời gian nướng cá hồi",
    "desc": "Độ dày miếng cá ảnh hưởng thời gian chín.",
    "points": [
      "Chọn miếng cá cỡ tương đương; thấm khô.",
      "Kiểm tra sớm hơn thời gian dự kiến.",
      "Dùng nhiệt kế xác nhận tâm cá đạt 63°C."
    ],
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
  },
  {
    "category": "Thiết bị & Lò vi sóng",
    "title": "Chọn tô dùng trong lò vi sóng",
    "desc": "Dùng dụng cụ có ký hiệu an toàn cho vi sóng.",
    "points": [
      "Ưu tiên thủy tinh hoặc sứ có chỉ định chịu vi sóng.",
      "Không dùng kim loại, nhôm hoặc đồ viền kim loại nếu chế độ vi sóng không cho phép.",
      "Không sử dụng hộp kín; chừa lỗ thoát hơi."
    ],
    "source": "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens"
  },
  {
    "category": "Thiết bị & Lò vi sóng",
    "title": "Hâm món ăn đều nhiệt",
    "desc": "Lò vi sóng có thể tạo vùng nóng và vùng lạnh.",
    "points": [
      "Xếp món đều, đậy nắp thoát hơi.",
      "Khuấy hoặc xoay giữa chừng, để yên thời gian theo chỉ dẫn.",
      "Hâm đồ ăn thừa đến ít nhất 74°C ở nhiều điểm."
    ],
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety"
  },
  {
    "category": "Thiết bị & Lò vi sóng",
    "title": "Tránh bỏng hơi khi hấp rau",
    "desc": "Tô và hơi nước có thể rất nóng.",
    "points": [
      "Dùng găng chịu nhiệt khi lấy tô.",
      "Chờ thời gian nghỉ ngắn; mở nắp theo hướng xa mặt.",
      "Không đun hộp đóng kín hoặc trứng nguyên vỏ."
    ],
    "source": "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens"
  },
  {
    "category": "Thiết bị & Lò vi sóng",
    "title": "Nấu yến mạch không trào",
    "desc": "Tô đủ lớn và các khoảng quay ngắn giúp dễ kiểm soát.",
    "points": [
      "Chọn tô cao, dùng với mức công suất phù hợp.",
      "Dừng khuấy giữa các đợt quay ngắn.",
      "Để yên 1 phút rồi kiểm tra độ sánh."
    ],
    "source": "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens"
  },
  {
    "category": "Thiết bị & Nồi áp suất",
    "title": "Kiểm tra van và gioăng trước khi hầm",
    "desc": "Nồi áp suất cần hoạt động theo hướng dẫn của nhà sản xuất.",
    "points": [
      "Kiểm tra gioăng lắp đúng và đường thoát hơi không mắc cặn.",
      "Cho đủ chất lỏng tối thiểu, không vượt vạch tối đa.",
      "Không ép mở nắp, chỉ mở khi đã xả hết áp."
    ],
    "source": "https://instantpot.com/pages/frequently-asked-questions/"
  },
  {
    "category": "Thiết bị & Nồi áp suất",
    "title": "Hầm súp và món nở an toàn",
    "desc": "Đậu, gạo và một số loại thực phẩm nở khi nấu.",
    "points": [
      "Kiểm tra vạch giới hạn riêng của model cho thực phẩm nở.",
      "Không tự thay đổi van hoặc che đường thoát áp.",
      "Chọn chế độ xả theo đúng hướng dẫn món và nồi."
    ],
    "source": "https://instantpot.com/pages/frequently-asked-questions/"
  },
  {
    "category": "Thiết bị & Nồi cơm điện",
    "title": "Cơm gà nấm không bị nhão",
    "desc": "Lượng nước cần phù hợp loại gạo và chương trình nấu.",
    "points": [
      "Đong gạo và nước theo vạch nồi.",
      "Để ráo nấm, dùng gà đã làm chín an toàn rồi trộn sau.",
      "Xới tơi khi hoàn thành, bảo quản phần thừa đúng cách."
    ],
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety"
  },
  {
    "category": "Thiết bị & Nồi cơm điện",
    "title": "Vệ sinh mâm nhiệt nồi cơm điện",
    "desc": "Bề mặt khô và sạch giúp thiết bị tiếp xúc tốt.",
    "points": [
      "Rút điện và đợi nguội.",
      "Lau hạt cơm, nước và bụi bẩn bằng khăn phù hợp.",
      "Không nhúng thân nồi vào nước; lau đáy lòng nồi khô trước khi đặt lại."
    ]
  },
  {
    "category": "Thiết bị & Chảo chống dính",
    "title": "Bảo vệ bề mặt chảo chống dính",
    "desc": "Dùng dụng cụ và nhiệt phù hợp lớp phủ.",
    "points": [
      "Dùng thìa gỗ, silicone hoặc dụng cụ được hãng cho phép.",
      "Không đốt chảo rỗng ở nhiệt rất cao.",
      "Chờ nguội trước khi rửa, không chà bằng vật sắc."
    ]
  },
  {
    "category": "Thiết bị & Chảo gang",
    "title": "Làm sạch và giữ chảo gang khô",
    "desc": "Chảo gang trần cần tránh đọng ẩm kéo dài.",
    "points": [
      "Làm sạch theo hướng dẫn chảo, tránh sốc nhiệt.",
      "Lau và hong khô sau khi rửa.",
      "Phết lớp dầu rất mỏng nếu loại chảo cần tôi dầu."
    ]
  },
  {
    "category": "Thiết bị & Nồi đất",
    "title": "Kho cá bằng nồi đất không nứt",
    "desc": "Nồi đất chỉ đặt bếp khi được thiết kế cho mục đích đó.",
    "points": [
      "Kiểm tra nồi phù hợp loại bếp.",
      "Tăng nhiệt từ từ, không đun nồi rỗng.",
      "Tránh cho nước lạnh vào nồi nóng và đặt lên bề mặt lạnh."
    ]
  },
  {
    "category": "Thiết bị & Xửng hấp",
    "title": "Xếp bánh hấp để hơi lưu thông",
    "desc": "Chừa khoảng trống giúp bánh và xôi chín đều.",
    "points": [
      "Đun nước phù hợp đáy xửng, tránh chạm thực phẩm.",
      "Đặt bánh cách nhau; chừa lỗ thoát hơi cho xôi.",
      "Dùng găng và mở nắp tránh hơi nóng."
    ]
  },
  {
    "category": "Thiết bị & Lò nướng",
    "title": "Phết sốt mật ong vào cuối",
    "desc": "Đường gặp nhiệt lâu dễ cháy mặt món nướng.",
    "points": [
      "Tách sốt sạch riêng trước khi ướp thịt sống.",
      "Phết sốt ở giai đoạn cuối, theo dõi màu.",
      "Đo nhiệt độ tâm để xác nhận độ chín."
    ],
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
  },
  {
    "category": "Thiết bị & Nồi canh",
    "title": "Nấu canh hầm không sôi trào",
    "desc": "Chọn dung tích phù hợp và điều chỉnh lửa khi nước sôi.",
    "points": [
      "Cho nguyên liệu và nước dưới mức an toàn của nồi.",
      "Hạ lửa khi sôi, không để nồi nóng không người trông.",
      "Dùng vá dài, mở nắp từ từ tránh hơi."
    ]
  },
  {
    "category": "Thiết bị & Máy xay",
    "title": "Xay sốt sả tỏi an toàn",
    "desc": "Giới hạn dung tích và thao tác lưỡi dao theo hướng dẫn.",
    "points": [
      "Cắt nhỏ nguyên liệu cứng; không vượt mức cho phép.",
      "Đóng nắp đúng vị trí, xay theo nhịp nếu máy hỗ trợ.",
      "Rút phích trước khi lấy lưỡi dao hoặc vệ sinh."
    ]
  }
];

const cookingDeviceGuides = [
  {
    "id": "air-fryer",
    "label": "Nồi chiên không dầu",
    "icon": "🍗",
    "aliases": [
      "noi chien",
      "air fryer"
    ],
    "use": "Nướng khoai, cá, thịt và làm giòn món ăn.",
    "how": "Xếp một lớp, chừa khoảng trống để khí nóng lưu thông; kiểm tra và trở giữa chừng.",
    "safety": "Nhiệt độ và thời gian tùy model; đo tâm thịt/cá để xác nhận chín.",
    "source": "https://extension.umaine.edu/food-health/2026/05/07/air-fryer-101/"
  },
  {
    "id": "microwave",
    "label": "Lò vi sóng",
    "icon": "📡",
    "aliases": [
      "lo vi song",
      "vi song",
      "microwave"
    ],
    "use": "Hâm nóng, hấp rau, khoai và nấu yến mạch.",
    "how": "Dùng tô có nhãn microwave-safe, đậy nắp thoát hơi, quay ngắn và kiểm tra.",
    "safety": "Không dùng hộp kín, trứng nguyên vỏ hoặc kim loại không được hãng cho phép; cẩn thận hơi nóng.",
    "source": "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens"
  },
  {
    "id": "rice-cooker",
    "label": "Nồi cơm điện",
    "icon": "🍚",
    "aliases": [
      "noi com dien",
      "rice cooker"
    ],
    "use": "Nấu cơm, xôi và các món cơm trộn.",
    "how": "Đong nước theo loại gạo và vạch nồi; lau khô đáy lòng nồi.",
    "safety": "Không suy đoán thịt sống đã chín chỉ vì nồi chuyển giữ ấm.",
    "source": "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety"
  },
  {
    "id": "pressure",
    "label": "Nồi áp suất",
    "icon": "⏱️",
    "aliases": [
      "ap suat",
      "pressure cooker"
    ],
    "use": "Hầm bò, đậu, xương và món cần làm mềm nhanh.",
    "how": "Kiểm tra gioăng, van và lượng chất lỏng tối thiểu; chọn chương trình phù hợp.",
    "safety": "Không vượt mức tối đa; chỉ mở nắp sau khi áp suất đã hết.",
    "source": "https://instantpot.com/pages/frequently-asked-questions/"
  },
  {
    "id": "pot",
    "label": "Nồi canh / Nồi hầm / Nồi lẩu",
    "icon": "🍲",
    "aliases": [
      "noi canh",
      "noi ham",
      "noi ninh",
      "nuoc dung",
      "noi lau",
      "noi da nang"
    ],
    "use": "Nấu canh, nước dùng, hầm thịt và lẩu.",
    "how": "Chọn dung tích phù hợp; đun sôi rồi giảm lửa để ninh.",
    "safety": "Tránh trào, bỏng hơi; kiểm tra nhiệt độ tâm thịt.",
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
  },
  {
    "id": "clay",
    "label": "Nồi đất / Nồi kho",
    "icon": "🥘",
    "aliases": [
      "noi dat",
      "noi kho"
    ],
    "use": "Kho cá, thịt, đậu phụ với nước sốt.",
    "how": "Dùng nồi được thiết kế cho loại bếp; tăng nhiệt từ từ.",
    "safety": "Tránh sốc nhiệt và không dùng nồi nứt.",
    "source": null
  },
  {
    "id": "steamer",
    "label": "Nồi hấp / Xửng hấp",
    "icon": "♨️",
    "aliases": [
      "noi hap",
      "xung hap",
      "xu ng hap",
      "cho hap",
      "hap"
    ],
    "use": "Hấp xôi, mèn mén, bánh bao và rau củ.",
    "how": "Chừa khoảng trống cho hơi nước; không để nước chạm phần hấp.",
    "safety": "Mở nắp hướng ra xa mặt, tránh bỏng hơi.",
    "source": null
  },
  {
    "id": "pan",
    "label": "Chảo & áp chảo",
    "icon": "🍳",
    "aliases": [
      "chao chống dính",
      "chao chong dinh",
      "chao ap",
      "chao chien",
      "chao /",
      "chao"
    ],
    "use": "Chiên, áp chảo, làm bánh và xào món nhanh.",
    "how": "Làm nóng vừa phải, dùng dụng cụ mềm, không xếp quá đầy.",
    "safety": "Dùng dụng cụ phù hợp vật liệu; với chảo chống dính, tránh đốt rỗng ở nhiệt cao.",
    "source": null
  },
  {
    "id": "nonstick",
    "label": "Chảo chống dính",
    "icon": "🍳",
    "aliases": [
      "chao chong dinh",
      "nonstick",
      "non stick"
    ],
    "use": "Áp chảo đậu phụ, trứng, bánh và chiên món ít dính.",
    "how": "Làm nóng ở mức vừa, dùng thìa gỗ hoặc silicone nếu phù hợp lớp phủ.",
    "safety": "Không đốt chảo rỗng ở nhiệt cao, không chà bằng vật sắc; làm theo hướng dẫn của hãng.",
    "source": null
  },
  {
    "id": "wok",
    "label": "Chảo xào / Chảo sâu lòng",
    "icon": "🥬",
    "aliases": [
      "chao xao",
      "chao sau long",
      "wok"
    ],
    "use": "Xào rau, thịt hoặc đảo món sốt.",
    "how": "Chuẩn bị nguyên liệu trước; xào lượng nhỏ từng lần.",
    "safety": "Tránh đổ nước vào dầu nóng và kiểm soát lửa.",
    "source": null
  },
  {
    "id": "cast-iron",
    "label": "Chảo gang",
    "icon": "🥩",
    "aliases": [
      "chao gang",
      "cast iron"
    ],
    "use": "Áp chảo thịt, rau củ và món cần giữ nhiệt.",
    "how": "Làm nóng dần; dùng dụng cụ phù hợp bề mặt chảo.",
    "safety": "Chảo rất nóng; tránh sốc nhiệt, làm sạch và giữ khô theo hướng dẫn.",
    "source": null
  },
  {
    "id": "oven",
    "label": "Lò nướng / Bếp than",
    "icon": "🔥",
    "aliases": [
      "lo nuong",
      "bep than",
      "oven"
    ],
    "use": "Nướng gà, sườn, cá và bánh.",
    "how": "Làm nóng theo hướng dẫn; xếp khay đều và theo dõi độ chín.",
    "safety": "Dùng găng chịu nhiệt; bếp than chỉ sử dụng nơi ngoài trời thông thoáng.",
    "source": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
  },
  {
    "id": "blender",
    "label": "Máy xay",
    "icon": "🥤",
    "aliases": [
      "may xay",
      "sinh to",
      "blender"
    ],
    "use": "Xay sinh tố, sốt, gia vị.",
    "how": "Cắt nhỏ, không vượt vạch, đậy nắp đúng cách.",
    "safety": "Rút điện trước khi tháo lưỡi dao; chỉ xay nóng nếu máy cho phép.",
    "source": null
  }
];

if (typeof cookbookCatalogFromSQLite === 'undefined') {
  initialRecipes.unshift(...newCookbookRecipes);
  kitchenTips.unshift(...additionalKitchenTips);
}


if (typeof cookbookDevicesFromSQLite !== "undefined") {
  cookingDeviceGuides.splice(0, cookingDeviceGuides.length, ...cookbookDevicesFromSQLite);
}
