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

initialRecipes.unshift(...newRegionalRecipes);
kitchenTips.unshift(...newKitchenTips);
