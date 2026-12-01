// Ngân hàng câu hỏi trắc nghiệm Logistics & Chuỗi cung ứng
const appDatabase = {
  "kinh-te": {
    "name": "Logistics và quản lý chuỗi cung ứng",
    "subjects": {
      "vi-mo": {
        "name": "Kinh tế vi mô",
        "lessons": {
          "chuong-1": {
            "title": "Chương 1: Kinh tế vi mô và những vấn đề cơ bản (6 câu)",
            "questions": [
              {
                "q": "Trong nền kinh tế chỉ huy, tác nhân kinh tế nào đóng vai trò chủ đạo?",
                "opts": [
                  "Thị trường",
                  "Nhà nước",
                  "Người dân",
                  "Các doanh nghiệp"
                ],
                "ans": 1,
                "exp": "Trong nền kinh tế chỉ huy, Nhà nước quyết định toàn bộ việc phân bổ nguồn lực và sản xuất thông qua kế hoạch tập trung."
              },
              {
                "q": "Trong mô hình kinh tế thị trường, các vấn đề cơ bản của hệ thống kinh tế được giải quyết:",
                "opts": [
                  "Thông qua thị trường.",
                  "Thông qua các vấn đề của chính phủ.",
                  "Thông qua chỉ tiêu pháp lệnh của nhà nước",
                  "Thông qua thị trường và các kế hoạch của chính phủ."
                ],
                "ans": 0,
                "exp": "Cơ chế thị trường tự do tự điều tiết cung cầu và giá cả để giải quyết các vấn đề kinh tế cơ bản."
              },
              {
                "q": "Câu nào dưới đây thuộc về kinh tế vĩ mô?",
                "opts": [
                  "Tác động của thâm hụt ngân sách đến lạm phát.",
                  "Các nguyên nhân làm giảm mức giá lúa.",
                  "Công ty may 10 áp dụng công nghệ sản xuất mới khiến cho sản lượng cung ứng tăng.",
                  "Các nguyên nhân làm giá cam giảm."
                ],
                "ans": 0,
                "exp": "Lạm phát và thâm hụt ngân sách là các biến số tổng thể của toàn bộ nền kinh tế, thuộc phạm vi nghiên cứu của Kinh tế vĩ mô."
              },
              {
                "q": "Ưu điểm của mô hình kinh tế chỉ huy là:",
                "opts": [
                  "Giải quyết được những nhu cầu công cộng xã hội.",
                  "Phát huy tính năng động, sáng tạo của các chủ thể kinh tế.",
                  "Bảo đảm cho các nhà sản xuất kinh doanh tự do lựa chọn và quyết định việc sản xuất kinh doanh và tiêu dùng của mình.",
                  "Đáp ứng kịp thời những nhu cầu luôn luôn thay đổi của thị trường."
                ],
                "ans": 0,
                "exp": "Kinh tế chỉ huy do Nhà nước điều hành tập trung nên có ưu thế tập trung nguồn lực giải quyết các mục tiêu xã hội, công trình công cộng."
              },
              {
                "q": "Câu nào sau đây thuộc kinh tế vi mô:",
                "opts": [
                  "Tỷ lệ lạm phát ở Việt Nam năm 2016 không quá mức 2 con số",
                  "Tốc độ tăng trưởng kinh tế của Việt Nam năm 2020 thấp hơn với năm 2019.",
                  "Trong quá trình kinh doanh, các doanh nghiệp luôn hướng vào mục tiêu tối đa hóa lợi nhuận.",
                  "Chính phủ nên thực hiện chính sách tài khóa mở rộng để kích cầu tiêu dùng của nền kinh tế."
                ],
                "ans": 2,
                "exp": "Kinh tế vi mô nghiên cứu hành vi của các chủ thể kinh tế riêng lẻ như hộ gia đình và doanh nghiệp (mục tiêu tối đa hóa lợi nhuận). Lạm phát, tăng trưởng GDP và chính sách tài khóa thuộc kinh tế vĩ mô."
              },
              {
                "q": "Một người có 100 triệu đồng, anh ta đưa ra ba phương án:\nPA1: Gửi tiết kiệm (được 10%/năm)\nPA2: Cất trong két sắt (được 0%/năm)\nPA3: Đầu tư kinh doanh (được 15%/năm)\nPA4: Cho bạn vay (được 8%/năm)\nNếu anh ta chọn phương án thứ 1 thì chi phí cơ hội của việc lựa chọn phương án này là:",
                "opts": [
                  "Giá trị của phương án thứ 2",
                  "Giá trị của phương án thứ 3",
                  "Giá trị của phương án thứ 1",
                  "Giá trị của phương án thứ 4"
                ],
                "ans": 1,
                "exp": "Chi phí cơ hội là giá trị của phương án tốt nhất bị bỏ qua khi đưa ra lựa chọn. Khi chọn PA1 (10%/năm), phương án tốt nhất bị bỏ qua là PA3 (đầu tư kinh doanh 15%/năm)."
              }
            ]
          },
          "chuong-2": {
            "title": "Chương 2: Cung – Cầu hàng hóa (22 câu)",
            "questions": [
              {
                "q": "Vấn đề nào dưới đây không thuộc kinh tế vi mô:",
                "opts": [
                  "Sự khác biệt thu nhập của quốc gia",
                  "Cung cầu",
                  "Tiêu dùng",
                  "Sự thay đổi công nghệ"
                ],
                "ans": 0,
                "exp": "Thu nhập quốc gia thuộc phạm vi nghiên cứu của Kinh tế vĩ mô."
              },
              {
                "q": "Chủ đề mang tính trọng tâm nhất mà kinh tế học nghiên cứu là gì?",
                "opts": [
                  "Sự khan hiếm nguồn lực.",
                  "Tối đa hóa lợi nhuận.",
                  "Tiền tệ.",
                  "Cơ chế giá cả."
                ],
                "ans": 0,
                "exp": "Kinh tế học nghiên cứu cách phân bổ nguồn lực khan hiếm để thỏa mãn nhu cầu vô hạn của con người."
              },
              {
                "q": "Cách tiếp cận một cách khoa học và khách quan để nghiên cứu các quan hệ kinh tế là",
                "opts": [
                  "Kinh tế học chuẩn tắc.",
                  "Kinh tế học vĩ mô.",
                  "Kinh tế chính trị.",
                  "Kinh tế học thực chứng."
                ],
                "ans": 3,
                "exp": "Kinh tế học thực chứng giải thích các hiện tượng kinh tế một cách khách quan dựa trên thực tế kiểm chứng."
              },
              {
                "q": "Kinh tế học vi mô tập trung nghiên cứu kinh tế dưới góc độ nào?",
                "opts": [
                  "Hành vi của người tiêu dùng và doanh nghiệp.",
                  "Thị trường chứng khoán.",
                  "Toàn bộ nền kinh tế.",
                  "Chính phủ."
                ],
                "ans": 0,
                "exp": "Kinh tế vi mô tập trung vào hành vi của các cá nhân và doanh nghiệp đơn lẻ."
              },
              {
                "q": "Câu nào sau đây thuộc kinh tế vi mô:",
                "opts": [
                  "Chính sách thuế và chi tiêu của chính phủ là công cụ để chính phủ điều tiết nền kinh tế",
                  "Lợi nhuận kinh tế là động lực thu hút các doanh nghiệp mới gia nhập vào ngành sản xuất",
                  "Khi Chính phủ tăng thuế thì đường tổng cầu sẽ dịch chuyển sang trái",
                  "Tỷ lệ thất nghiệp ở Việt Nam hiện nay ở mức cao"
                ],
                "ans": 1,
                "exp": "Hành vi doanh nghiệp gia nhập thị trường là vấn đề vi mô."
              },
              {
                "q": "Do nhiều người từ các tỉnh nhập cư vào thành phố Hà Nội kết quả là đường cầu mặt hàng gạo ở Hà Nội:",
                "opts": [
                  "Vận động dọc",
                  "Dịch chuyển sang phải.",
                  "Dịch chuyển sang trái.",
                  "Không dịch chuyển."
                ],
                "ans": 1,
                "exp": "Số lượng người tiêu dùng tăng làm tăng cầu tại mọi mức giá, khiến đường cầu dịch chuyển sang phải."
              },
              {
                "q": "Đường cầu thị trường có thể được xác định:",
                "opts": [
                  "Cộng tất cả đường cầu cá nhân theo chiều dọc",
                  "Cộng lượng mua của các người mua lớn",
                  "Không câu nào đúng",
                  "Cộng tất cả đường cầu của các cá nhân theo chiều ngang"
                ],
                "ans": 3,
                "exp": "Đường cầu thị trường bằng tổng lượng cầu của các cá nhân ở mỗi mức giá (cộng theo chiều ngang)."
              },
              {
                "q": "Hàm số cầu của một hàng hóa là sự tương quan giữa:",
                "opts": [
                  "Lượng cầu hàng hóa đó với tổng hữu dụng.",
                  "Lượng cầu hàng hóa đó với giá cả của nó.",
                  "Lượng cầu hàng hóa đó với tổng số doanh thu của người bán.",
                  "Lượng cầu hàng hóa đó với tổng số chi tiêu của người tiêu dùng."
                ],
                "ans": 1,
                "exp": "Hàm cầu biểu thị mối quan hệ giữa lượng cầu Qd và mức giá P."
              },
              {
                "q": "Hiện tượng nào sau đây không gây ra sự dịch chuyển của đường cầu:",
                "opts": [
                  "Sự gia tăng giá mặt hàng thay thế.",
                  "Sự gia tăng giá mặt hàng bổ sung.",
                  "Sự thay đổi giá bán của bản thân mặt hàng đó.",
                  "Sự giảm sụt của thu nhập."
                ],
                "ans": 2,
                "exp": "Giá của chính hàng hóa đó thay đổi chỉ gây ra sự di chuyển dọc trên đường cầu, không làm dịch chuyển đường cầu."
              },
              {
                "q": "Nếu giá hàng hoá A tăng lên gây ra sự dịch chuyển của đường cầu đối với hàng hoá B về phía bên trái:",
                "opts": [
                  "B là hàng hoá cấp thấp",
                  "A và B là hàng hoá thay thế trong tiêu dùng",
                  "A và B là hàng hóa bổ sung trong tiêu dùng",
                  "A là hàng hóa cấp thấp"
                ],
                "ans": 2,
                "exp": "Giá A tăng làm giảm lượng mua A, kéo theo giảm lượng mua B -> A và B là hàng hóa bổ sung."
              },
              {
                "q": "Quy luật cầu chỉ ra rằng nếu các yếu tố không đổi thì:",
                "opts": [
                  "Giữa lượng cầu và thu nhập có mối quan hệ đồng biến.",
                  "Giữa số lượng hàng hóa và giá cả hàng hóa có mối quan hệ nghịch biến",
                  "Giữa số lượng hàng hóa và sở thích có mối quan hệ đồng biến.",
                  "Giữa lượng cầu hàng hóa này và giá hàng hóa thay thế có mối liên hệ với nhau."
                ],
                "ans": 1,
                "exp": "Quy luật cầu: Giá và lượng cầu có quan hệ nghịch biến (ceteris paribus)."
              },
              {
                "q": "Trong điều kiện giá cả không đổi, đường cầu dịch chuyển là do tác động của các nhân tố:",
                "opts": [
                  "Giá cả sản phẩm thay thế.",
                  "Công nghệ.",
                  "Chính sách trợ cấp của chính phủ dành cho người tiêu dùng.",
                  "Dự báo của nhà sản xuất về tình trạng cung cầu trong tương lai."
                ],
                "ans": 0,
                "exp": "Giá mặt hàng thay thế là yếu tố ngoại sinh làm dịch chuyển đường cầu."
              },
              {
                "q": "Khi thu nhập của người tiêu dùng tăng lên:",
                "opts": [
                  "Cầu của hàng hóa thông thường, cao cấp giảm",
                  "Cầu của hàng hóa thông thường, cao cấp không đổi",
                  "Cầu hàng hóa thứ cấp tăng",
                  "Cầu hàng hóa thông thường, cao cấp tăng"
                ],
                "ans": 3,
                "exp": "Hàng thông thường và cao cấp có cầu tăng khi thu nhập của người tiêu dùng tăng."
              },
              {
                "q": "Nhân tố nào sau đây làm dịch chuyển đường cầu của máy ảnh sang phải:",
                "opts": [
                  "Chính phủ đánh thuế vào ngành kinh doanh máy ảnh.",
                  "Giá phim tăng.",
                  "Giá máy ảnh giảm.",
                  "Thu nhập dân chúng tăng."
                ],
                "ans": 3,
                "exp": "Máy ảnh là hàng hóa thông thường, khi thu nhập dân chúng tăng sẽ làm tăng nhu cầu mua máy ảnh tại mọi mức giá -> đường cầu dịch sang phải."
              },
              {
                "q": "Trường hợp nào sau đây gây ra sự di chuyển hay sự vận động dọc theo đường cung của xăng:",
                "opts": [
                  "Mức lương của công nhân lọc dầu tăng lên.",
                  "Giá xăng giảm.",
                  "Người mua dự đoán giá xăng sẽ giảm trong thời gian tới.",
                  "Có sự cải tiến trong công nghệ lọc dầu."
                ],
                "ans": 1,
                "exp": "Sự thay đổi của chính mức giá bán sản phẩm (giá xăng) dẫn đến sự vận động dọc theo đường cung."
              },
              {
                "q": "Đường cầu của nước rửa chén Sunlight dịch chuyển sang phải là do:",
                "opts": [
                  "Giá nước rửa chén Sunlight giảm.",
                  "Giá của nước rửa chén Sunlight tăng.",
                  "Giá các loại nước rửa chén khác tăng.",
                  "Giá của nước rửa chén khác giảm."
                ],
                "ans": 2,
                "exp": "Các loại nước rửa chén khác là hàng hóa thay thế cho Sunlight; khi giá đối thủ tăng, người tiêu dùng chuyển sang mua Sunlight nhiều hơn -> Cầu Sunlight dịch phải."
              },
              {
                "q": "Nhân tố nào dưới đây không làm dịch chuyển đường cung của Tivi:",
                "opts": [
                  "Sự tăng lên trong giá của Tivi",
                  "Chính phủ đánh thuế vào người sản xuất",
                  "Sự cải tiến công nghệ sản xuất Tivi",
                  "Nguyên liệu sản xuất Ti vi tăng"
                ],
                "ans": 0,
                "exp": "Giá cả hàng hóa thay đổi dẫn đến sự di chuyển của đường cung hay vận động dọc theo đường cung. Còn các nhân tố như công nghệ sản xuất ti vi, nguyên liệu sản xuất tivi tăng, chính phủ đánh thuế vào người sản xuất sẽ dẫn đến sự dịch chuyển của đường cung."
              },
              {
                "q": "Nếu giá hàng hoá A tăng lên gây ra sự dịch chuyển của đường cầu đối với hàng hoá B về phía bên phải:",
                "opts": [
                  "A là hàng hóa cấp thấp",
                  "A và B là hàng hóa bổ sung trong tiêu dùng",
                  "A và B là hàng hoá thay thế trong tiêu dùng",
                  "B là hàng hoá cấp thấp"
                ],
                "ans": 2,
                "exp": "Giá hàng hóa A tăng gây ra sự dịch chuyển cầu hàng hóa B về phía bên phải => giá hàng hóa A tăng => cầu hàng hóa A giảm, cầu hàng hóa B tăng => A và B là hàng hóa thay thế cho nhau trong tiêu dùng (dùng B thay cho dùng A)."
              },
              {
                "q": "Điều nào dưới đây không làm dịch chuyển đường cầu đối với thịt bò:",
                "opts": [
                  "Thị hiếu đối với thịt bò thay đổi",
                  "Thu nhập của người tiêu dùng tăng lên",
                  "Giá thịt bò giảm xuống",
                  "Giá hàng hoá thay thế cho thịt bò tăng lên"
                ],
                "ans": 2,
                "exp": "Giá cả bản thân hàng hóa thay đổi chỉ gây ra sự di chuyển trên đường cầu mà không gây ra sự dịch chuyển của đường cầu."
              },
              {
                "q": "Biểu cung về hàng hoá X trên thị trường như sau:\n\nP (1000đ/sp) | Qs (sản phẩm)\n10 | 20\n15 | 25\n20 | 30\n25 | 35\n30 | 40\nHàm cung về hàng hoá X trên thị trường là",
                "opts": [
                  "Ps = Q +5",
                  "Ps = Q - 5",
                  "Qs = P - 10",
                  "Qs = P+10"
                ],
                "ans": 3,
                "exp": "Từ biểu cung, khi P tăng 5 đơn vị thì Qs tăng 5 đơn vị (hệ số góc = 1). Thay P = 10, Qs = 20 vào Qs = a + P ta được a = 10 ⇒ Hàm cung là Qs = P + 10."
              },
              {
                "q": "Cung hàng hoá thay đổi khi:",
                "opts": [
                  "Sự xuất hiện của người tiêu dùng mới",
                  "Thu nhập của người tiêu dùng tăng lên",
                  "Công nghệ sản xuất thay đổi",
                  "Thị hiếu của người tiêu dùng thay đổi"
                ],
                "ans": 2,
                "exp": "Công nghệ sản xuất thay đổi tác động trực tiếp đến chi phí và năng lực sản xuất nên làm thay đổi cung hàng hóa. Các yếu tố người tiêu dùng, thu nhập và thị hiếu tác động đến cầu."
              },
              {
                "q": "Khi chính phủ trợ cấp cho người sản xuất ô tô trong nước thì:",
                "opts": [
                  "Đường cung ô tô sẽ dịch chuyển sang trái",
                  "Có hiện tượng vận động dọc trên đường cung ô tô",
                  "Đường cung ô tô giữ nguyên",
                  "Đường cung ô tô dịch chuyển sang phải"
                ],
                "ans": 3,
                "exp": "Trợ cấp của chính phủ giúp giảm chi phí sản xuất, khuyến khích doanh nghiệp cung ứng nhiều hơn tại mọi mức giá nên đường cung dịch chuyển sang phải."
              }
            ]
          },
          "chuong-3": {
            "title": "Chương 3: Cân bằng cung cầu và hệ số co giãn của cầu (15 câu)",
            "questions": [
              {
                "q": "Khi thu nhập giảm các yếu tố khác không đổi, giá cả và sản lượng cân bằng mới của hàng hóa thông thường sẽ:",
                "opts": [
                  "Giá thấp hơn và lượng cân bằng nhỏ hơn.",
                  "Giá thấp hơn và lượng cân bằng lớn hơn.",
                  "Không thay đổi.",
                  "Giá cao hơn và lượng cân bằng nhỏ hơn."
                ],
                "ans": 0,
                "exp": "Hàng hóa thông thường có cầu đồng biến với thu nhập. Khi thu nhập giảm → Cầu giảm (đường cầu dịch trái) → Giá cân bằng giảm và lượng cân bằng giảm."
              },
              {
                "q": "Dư cầu:",
                "opts": [
                  "Chỉ xuất hiện khi giá thấp hơn giá cân bằng.",
                  "Do cung quá cao.",
                  "Đồng nghĩa với dư thừa hàng hóa.",
                  "Không duy trì lâu trong thị trường và giá sẽ giảm."
                ],
                "ans": 0,
                "exp": "Dư cầu (thiếu hụt hàng hóa) xảy ra khi lượng cầu lớn hơn lượng cung, tức là khi giá thị trường thấp hơn mức giá cân bằng."
              },
              {
                "q": "Hàm cung và cầu về cam trên thị trường: Ps = 60 + 5Q; Pd = 80 - 5Q, khi đó giá cân bằng trên thị trường sẽ là:",
                "opts": [
                  "50",
                  "80",
                  "60",
                  "70"
                ],
                "ans": 3,
                "exp": "Tại điểm cân bằng: Ps = Pd ⇔ 60 + 5Q = 80 - 5Q ⇔ 10Q = 20 ⇔ Q = 2. Thay Q = 2 vào hàm giá: P = 60 + 5(2) = 70."
              },
              {
                "q": "Hàm cung và cầu về cam trên thị trường: Ps = 50 + 5Q; Pd = 100 - 5Q, khi đó lượng cân bằng trên thị trường là:",
                "opts": [
                  "6",
                  "8",
                  "7",
                  "5"
                ],
                "ans": 3,
                "exp": "Tại điểm cân bằng: Ps = Pd ⇔ 50 + 5Q = 100 - 5Q ⇔ 10Q = 50 ⇔ Q = 5."
              },
              {
                "q": "Hàm cung và cầu về cam trên thị trường: Ps = 50 + 5Q; Pd = 100 - 5Q, khi đó hệ số co dãn của cầu tại mức giá cân bằng là:",
                "opts": [
                  "1",
                  "-1",
                  "-3",
                  "3"
                ],
                "ans": 2,
                "exp": "Từ Q cân bằng = 5 suy ra P cân bằng = 75. Hàm cầu: Pd = 100 - 5Q ⇔ Qd = 20 - 0,2P. Hệ số co giãn: Ed = (Qd)' * (P/Q) = (-0,2) * (75 / 5) = -3."
              },
              {
                "q": "Trong nền kinh tế thị trường, giá cân bằng được xác định bởi:",
                "opts": [
                  "Cầu hàng hoá",
                  "Chi phí sản xuất hàng hoá",
                  "Cung hàng hoá",
                  "Tương tác giữa cung và cầu"
                ],
                "ans": 3,
                "exp": "Giá cân bằng là mức giá mà tại đó lượng cung bằng lượng cầu, được quyết định bởi sự tương tác lẫn nhau giữa cả cung và cầu trên thị trường."
              },
              {
                "q": "Dư cung:",
                "opts": [
                  "Chỉ xuất hiện khi giá cao hơn giá cân bằng.",
                  "Không duy trì lâu trong thị trường và giá sẽ tăng.",
                  "Đồng nghĩa với thiếu hụt hàng hóa.",
                  "Do cầu quá cao."
                ],
                "ans": 0,
                "exp": "Dư cung (thừa hàng) xuất hiện khi lượng cung vượt quá lượng cầu, điều này chỉ xảy ra khi mức giá thực tế cao hơn giá cân bằng."
              },
              {
                "q": "Trạng thái thiếu hụt hàng hóa là trạng thái mà ở đó:",
                "opts": [
                  "Lượng cầu bằng lượng cung",
                  "Lượng cầu nhỏ hơn lượng cung",
                  "Lượng cầu hàng hóa bằng không",
                  "Lượng cầu vượt quá lượng cung"
                ],
                "ans": 3,
                "exp": "Thiếu hụt hàng hóa (dư cầu) xảy ra khi lượng người mua muốn mua (lượng cầu Qd) lớn hơn lượng người bán sẵn sàng bán (lượng cung Qs)."
              },
              {
                "q": "Nếu giá trần thấp hơn giá cân bằng, sẽ không dẫn đến điều nào dưới đây:",
                "opts": [
                  "Dư thừa hàng hóa.",
                  "Thị trường chợ đen và tham nhũng.",
                  "Phi hiệu quả về kinh tế.",
                  "Thiết hụt hàng hóa."
                ],
                "ans": 0,
                "exp": "Giá trần (Pmax) đặt dưới giá cân bằng sẽ kích thích cầu và kìm hãm cung, gây ra thiếu hụt hàng hóa chứ không bao giờ dẫn đến dư thừa hàng hóa."
              },
              {
                "q": "Khi thu nhập tăng các yếu tố khác không đổi, giá cả và sản lượng cân bằng mới của hàng hóa thông thường sẽ:",
                "opts": [
                  "Giá cao hơn và lượng cân bằng lớn hơn.",
                  "Giá cao hơn và lượng cân bằng nhỏ hơn.",
                  "Không thay đổi.",
                  "Giá thấp hơn và lượng cân bằng nhỏ hơn."
                ],
                "ans": 0,
                "exp": "Với hàng hóa thông thường, thu nhập tăng làm cầu tăng (đường cầu dịch phải) → Điểm cân bằng mới dịch chuyển dọc theo đường cung dẫn tới giá cao hơn và lượng cân bằng lớn hơn."
              },
              {
                "q": "Giá trần luôn dẫn tới:",
                "opts": [
                  "Sự dư cung.",
                  "Sự thiếu hụt hàng hóa.",
                  "Sự gia nhập ngành.",
                  "Sự cân bằng thị trường."
                ],
                "ans": 1,
                "exp": "Giá trần (Pmax) luôn được áp dưới giá cân bằng để bảo vệ người mua, dẫn đến lượng cầu vượt lượng cung (gây thiếu hụt hàng hóa)."
              },
              {
                "q": "Hàm cung và cầu về cam trên thị trường: Ps = 60 + 5Q; Pd = 80 - 5Q. Khi đó lượng cân bằng trên thị trường sẽ là:",
                "opts": [
                  "5.",
                  "3.",
                  "2.",
                  "4."
                ],
                "ans": 2,
                "exp": "Tại điểm cân bằng: Ps = Pd <=> 60 + 5Q = 80 - 5Q <=> 10Q = 20 <=> Q = 2."
              },
              {
                "q": "Hình vẽ sau thể hiện cung - cầu về một loại sản phẩm. Điểm cân bằng ban đầu là điểm A. Nếu chi phí đầu vào để sản xuất sản phẩm giảm đáng kể, điểm cân bằng mới sẽ là:",
                "opts": [
                  "Điểm J.",
                  "Điểm M.",
                  "Điểm L.",
                  "Điểm K."
                ],
                "ans": 1,
                "exp": "Chi phí đầu vào giảm làm cung tăng (đường cung S dịch chuyển sang phải và xuống dưới), cắt đường cầu D tại điểm cân bằng mới M có sản lượng cao hơn và giá thấp hơn."
              },
              {
                "q": "Hàm cung và cầu về cam trên thị trường: Ps = 60 + 5Q; Pd = 80- 5Q khi đó hệ số co dãn của cầu tại mức giá cân bằng là:",
                "opts": [
                  "8",
                  "-8",
                  "7",
                  "-7"
                ],
                "ans": 2,
                "exp": "EDP=(Qd)’.(Pe/Qe)=-0,2*(70/2)"
              },
              {
                "q": "Hệ số co dãn của cầu theo giá là:",
                "opts": [
                  "Luôn bằng 0",
                  "Là một số âm",
                  "Luôn bằng 1",
                  "Là một số dương"
                ],
                "ans": 1,
                "exp": "Hệ số co giãn của cầu theo giá cho biết sự thay đổi của lượng cầu khi giá cả thay đổi. Mà giữa giá và lượng cầu có mối quan hệ tỉ lệ nghịch với nhau. Khi giá tăng lượng cầu giảm và ngược lại => độ co giãn của cầu theo giá luôn mang giá trị âm."
              }
            ]
          },
          "chuong-4": {
            "title": "Chương 4: Lý thuyết hành vi người tiêu dùng (14 câu)",
            "questions": [
              {
                "q": "Nếu giá hàng hóa A tăng lên gây ra sự dịch chuyển của đường cầu đối với hàng hóa B về phía bên phải:",
                "opts": [
                  "A là hàng hóa cấp thấp.",
                  "A và B là hàng hóa bổ sung trong tiêu dùng.",
                  "A và B là hàng hóa thay thế trong tiêu dùng.",
                  "B là hàng hóa cấp thấp."
                ],
                "ans": 2,
                "exp": "Giá A tăng -> người tiêu dùng giảm mua A và chuyển sang mua hàng hóa thay thế B -> Cầu hàng B tăng (dịch chuyển sang phải)."
              },
              {
                "q": "Hàm cung và cầu về cam trên thị trường: Ps = 60 + 5Q; Pd = 80 - 5Q. Khi đó hệ số co giãn của cầu tại mức giá cân bằng là:",
                "opts": [
                  "8.",
                  "-8.",
                  "7.",
                  "-7."
                ],
                "ans": 3,
                "exp": "Cân bằng: 60 + 5Q = 80 - 5Q <=> 10Q = 20 <=> Q = 2, P = 70. Hàm cầu Qd = 16 - 0.2P. Ed = (Qd)' * (P/Q) = (-0.2) * (70 / 2) = -7."
              },
              {
                "q": "Hàm cung và cầu về cam trên thị trường: Ps = 50 + 5Q; Pd = 100 - 5Q. Khi đó hệ số co giãn của cầu tại mức giá cân bằng là:",
                "opts": [
                  "3.",
                  "-1.",
                  "1.",
                  "-3."
                ],
                "ans": 3,
                "exp": "Cân bằng: 50 + 5Q = 100 - 5Q <=> 10Q = 50 <=> Q = 5, P = 75. Qd = 20 - 0.2P. Ed = (-0.2) * (75 / 5) = -3."
              },
              {
                "q": "Hệ số co giãn của cầu theo giá là:",
                "opts": [
                  "Luôn bằng 0.",
                  "Là một số âm.",
                  "Luôn bằng 1.",
                  "Là một số dương."
                ],
                "ans": 1,
                "exp": "Do quy luật cầu (giá và lượng cầu nghịch biến), hệ số co giãn của cầu theo giá Ed = (% delta Q) / (% delta P) luôn mang dấu âm."
              },
              {
                "q": "Khi thu nhập tăng lên (các yếu tố khác không đổi), đường ngân sách sẽ:",
                "opts": [
                  "Dịch chuyển song song vào bên trong",
                  "Thoải hơn đường ngân sách cũ",
                  "Dốc hơn đường ngân sách cũ",
                  "Dịch chuyển song song ra bên ngoài"
                ],
                "ans": 3,
                "exp": "Khi thu nhập I tăng trong khi giá hàng hóa Px, Py không đổi, độ dốc không đổi (-Px/Py) và đường ngân sách dịch chuyển song song ra ngoài."
              },
              {
                "q": "Câu nào sau đây không đúng?",
                "opts": [
                  "Đường bàng quan có độ dốc âm",
                  "Các đường bàng quan luôn cắt nhau",
                  "Các điểm trên một đường bàng quan có độ ưa thích như nhau",
                  "Đường bàng quan có dạng lồi so với gốc tọa độ"
                ],
                "ans": 1,
                "exp": "Theo tiên đề về tính bắc cầu, các đường bàng quan của một người tiêu dùng không bao giờ cắt nhau."
              },
              {
                "q": "Tổng lợi ích (TU) là:",
                "opts": [
                  "Số đơn vị hàng hóa Y cần phải từ bỏ khi tăng thêm một đơn vị hàng hóa X",
                  "Mức độ hài lòng do tiêu dùng một đơn vị sản phẩm cuối cùng mang lại",
                  "Tỷ giá giữa hai hàng hóa",
                  "Tổng thể sự hài lòng do toàn bộ sự tiêu dùng hàng hóa và dịch vụ mang lại"
                ],
                "ans": 3,
                "exp": "Tổng lợi ích (Total Utility) là tổng mức độ thỏa mãn thu được từ việc tiêu dùng một lượng hàng hóa, dịch vụ nhất định."
              },
              {
                "q": "Phối hợp tối ưu của người tiêu dùng là phối hợp thỏa mãn điều kiện:",
                "opts": [
                  "Độ dốc của đường đồng lượng bằng độ dốc của đường đồng phí",
                  "Đường đồng phí tiếp xúc với đường đồng lượng",
                  "Độ dốc của đường ngân sách bằng với độ dốc của đường bàng quan",
                  "Thu nhập không đổi, giá cả của hàng hóa thay đổi"
                ],
                "ans": 2,
                "exp": "Tại điểm tối ưu, đường ngân sách tiếp xúc với đường bàng quan, tức độ dốc của hai đường bằng nhau (MRSxy = Px/Py)."
              },
              {
                "q": "Một người tiêu dùng có thu nhập I = 1.200 dùng để mua hai sản phẩm X và Y với giá tương ứng là PX = 100; PY = 300. Lợi ích người này được thể hiện qua hàm số TU = XY. Phương án tiêu dùng tối ưu là:",
                "opts": [
                  "X = 3 và Y= 2",
                  "X = 2 và Y= 6",
                  "X = 2 và Y= 3",
                  "X = 6 và Y = 2"
                ],
                "ans": 3,
                "exp": "MUx = Y, MUy = X. MUx/Px = MUy/Py <=> Y/100 = X/300 <=> X = 3Y. 100X + 300Y = 1200 <=> 100(3Y) + 300Y = 1200 <=> 600Y = 1200 => Y = 2, X = 6."
              },
              {
                "q": "Tổng lợi ích của người tiêu dùng A được thể hiện qua hàm số TU = XY. Lợi ích cận biên của mỗi hàng hóa là:",
                "opts": [
                  "MUx = Y/X, MUy = X/Y",
                  "MUx = X, MUy = Y",
                  "MUx = Y, MUy = X",
                  "MUx = X/Y, MUy = Y/X"
                ],
                "ans": 2,
                "exp": "MUx = d(TU)/dX = Y; MUy = d(TU)/dY = X."
              },
              {
                "q": "Lợi ích (U) được hiểu là:",
                "opts": [
                  "Mức độ hài lòng do tiêu dùng một đơn vị sản phẩm cuối cùng mang lại",
                  "Tỷ giá giữa hai hàng hóa",
                  "Sự như ý, hài lòng do tiêu dùng hàng hóa và dịch vụ mang lại",
                  "Số đơn vị hàng hóa Y cần phải từ bỏ khi tăng thêm một đơn vị hàng hóa X"
                ],
                "ans": 2,
                "exp": "Lợi ích (U) được hiểu là sự thỏa mãn và hài lòng do tiêu dùng hàng hóa hay dịch vụ mang lại."
              },
              {
                "q": "Với hai hàng hóa được sử dụng trong đường ngân sách, độ dốc đường ngân sách sẽ được xác định bởi:",
                "opts": [
                  "Thu nhập của hộ gia đình và giá của hai hàng hóa",
                  "Thu nhập và của cải của hộ gia đình này",
                  "Thu nhập nhưng không tính đến của cải của hộ gia đình này",
                  "Giá của hai hàng hóa"
                ],
                "ans": 3,
                "exp": "Độ dốc của đường ngân sách = ΔY/ΔX = (I/Py)/ (I/Px) = Px/Py\nĐộ dốc của đường ngân sách bằng tỷ số giá của hai hàng hóa."
              },
              {
                "q": "Đường ngân sách là đường biểu thị mối quan hệ giữa:",
                "opts": [
                  "Giá sản phẩm và thu nhập của người tiêu thụ.",
                  "Giá của sản phẩm này và lượng của sản phẩm bổ sung cho nó.",
                  "Thu nhập và số lượng sản phẩm được mua",
                  "Giá sản phẩm và số lượng sản phẩm được mua."
                ],
                "ans": 0,
                "exp": "Đường ngân sách là tập hợp các điểm mô tả các phương án kết hợp tối đa về hàng hóa hay dịch vụ mà người tiêu dùng có thể mua được với mức ngân sách nhất định và giá cả của hàng hóa hay dịch vụ là biết trước."
              },
              {
                "q": "Nếu (MUX/ PX) > (MUY/ PY) thì:",
                "opts": [
                  "Giảm chi tiêu 1 đồng cho hàng hóa X và chuyển sang chi tiêu cho hàng hóa Y sẽ làm tăng tổng lợi ích.",
                  "Giảm chi tiêu 1 đồng cho hàng hóa Y và chuyển sang chi tiêu cho hàng hóa X sẽ làm tăng tổng lợi ích.",
                  "Hàng hóa X giá cao hơn hàng hóa Y.",
                  "Hàng hóa X rẻ hơn hàng hóa Y."
                ],
                "ans": 1,
                "exp": "Nếu (MUX/ PX) > (MUY/ PY) thì tiêu dùng 1 đồng mua hàng hóa X sẽ đem lại nhiều lợi ích hơn so với hàng hóa Y => Giảm chi tiêu 1 đồng cho hàng hóa Y và chuyển sang chi tiêu cho hàng hóa X sẽ làm tăng tổng lợi ích."
              }
            ]
          },
          "chuong-5": {
            "title": "Chương 5: Lý thuyết về hành vi của doanh nghiệp (24 câu)",
            "questions": [
              {
                "q": "Lợi ích cận biên (MU) phản ánh:",
                "opts": [
                  "Tỷ giá giữa hai hàng hóa.",
                  "Tổng thể sự hài lòng do toàn bộ sự tiêu dùng hàng hóa và dịch vụ mang lại.",
                  "Số đơn vị hàng hóa Y cần phải từ bỏ khi tăng thêm một đơn vị hàng hóa X.",
                  "Mức độ hài lòng do tiêu dùng một đơn vị sản phẩm cuối cùng mang lại."
                ],
                "ans": 3,
                "exp": "Lợi ích cận biên (Marginal Utility) là độ thỏa dụng tăng thêm khi tiêu dùng thêm một đơn vị sản phẩm (MU = delta TU / delta Q)."
              },
              {
                "q": "Trong giới hạn ngân sách và sở thích, để tối đa hóa lợi ích người dùng nên mua số lượng sản phẩm theo nguyên tắc:",
                "opts": [
                  "Lợi ích biên của các sản phẩm phải bằng nhau.",
                  "Ưu tiên mua các sản phẩm có mức giá rẻ hơn.",
                  "Lợi ích biên trên mỗi đơn vị giá cả của các sản phẩm phải bằng nhau.",
                  "Số tiền chi tiêu cho các sản phẩm phải bằng nhau."
                ],
                "ans": 2,
                "exp": "Nguyên tắc tối đa hóa hữu dụng: MUx / Px = MUy / Py = ... (lợi ích cận biên trên một đồng chi tiêu phải bằng nhau)."
              },
              {
                "q": "Khi đạt tối đa hóa lợi ích thì lợi ích cận biên từ đơn vị cuối cùng của các hàng hóa phải bằng nhau (MUx=MUy=…=MUn). Điều này:",
                "opts": [
                  "Đúng hay sai tùy theo sở thích người tiêu dùng.",
                  "Luôn luôn sai",
                  "Đúng hay sai tùy theo thu nhập của người tiêu dùng.",
                  "Đúng khi giá các hàng hóa bằng nhau."
                ],
                "ans": 3,
                "exp": "Công thức tổng quát là MUx/Px = MUy/Py. Do đó MUx = MUy chỉ đúng khi Px = Py (giá các hàng hóa bằng nhau)."
              },
              {
                "q": "Đường biểu thị mối quan hệ giữa giá sản phẩm và thu nhập của người tiêu thụ là đường:",
                "opts": [
                  "Đường bàng quan",
                  "Đường đồng phí",
                  "Đường ngân sách",
                  "Đường đồng lượng"
                ],
                "ans": 2,
                "exp": "Phương trình đường ngân sách: I = Px*X + Py*Y, thể hiện mối quan hệ giữa thu nhập I và giá các sản phẩm."
              },
              {
                "q": "Tỷ lệ thay thế biên của hàng hóa X cho hàng hóa Y (MRSx/y) thể hiện:",
                "opts": [
                  "Tỷ lệ đánh đổi giữa 2 sản phẩm trên thị trường",
                  "Số đơn vị hàng hóa Y cần phải từ bỏ khi tăng thêm một đơn vị hàng hóa X",
                  "Tỷ giá giữa 2 sản phẩm",
                  "Độ dốc của đường ngân sách"
                ],
                "ans": 1,
                "exp": "MRSxy = -delta Y / delta X, cho biết số lượng hàng Y mà người tiêu dùng sẵn sàng từ bỏ để tiêu dùng thêm 1 đơn vị hàng X mà độ thỏa dụng không đổi."
              },
              {
                "q": "Giá trị tuyệt đối của độ dốc của một đường bàng quan điển hình với Y ở trục tung và X ở trục hoành được tính bằng:",
                "opts": [
                  "MUy/MUx",
                  "MUx/MUy",
                  "Px/Py",
                  "Py/Px"
                ],
                "ans": 1,
                "exp": "Độ dốc của đường bàng quan chính là MRSxy = MUx / MUy."
              },
              {
                "q": "Điểm phối hợp tối ưu (đạt TUmax) giữa hai sản phẩm X và Y là:",
                "opts": [
                  "Tiếp điểm giữa đường bàng quan và đường đồng phí",
                  "Tiếp điểm giữa đường đồng lượng và đường đồng phí",
                  "Tiếp điểm giữa đường đồng lượng và đường ngân sách",
                  "Tiếp điểm giữa đường bàng quan và đường ngân sách"
                ],
                "ans": 3,
                "exp": "Điểm cân bằng tiêu dùng tối ưu là tiếp điểm giữa đường bàng quan cao nhất có thể với đường ngân sách."
              },
              {
                "q": "Giả định nhà sản xuất chỉ sử dụng 2 yếu tố sản xuất K và L thì tại điểm tương ứng với mức sản lượng tối đa:",
                "opts": [
                  "Năng suất biên tính trên giá của mỗi yếu tố sản xuất phải bằng nhau đồng thời số lượng các yếu tố đưa vào sản xuất cũng phải bằng nhau.",
                  "Độ dốc của đường đồng lượng bằng độ dốc của đường bàng quan.",
                  "Năng suất biên tính trên giá của mỗi yếu tố sản xuất phải bằng nhau và số lượng các yếu tố sản xuất phải nằm trong giới hạn tổng chi phí doanh nghiệp bỏ ra kinh doanh.",
                  "Tỷ lệ thay thế biên bằng tỷ lệ giá cả của hai yếu tố sản xuất K và L."
                ],
                "ans": 2,
                "exp": "Điều kiện tối ưu sản xuất: MPk / Pk = MPl / Pl và Pk*K + Pl*L = TC."
              },
              {
                "q": "Một nhà sản xuất cần 2 yếu tố K và L để sản xuất sản phẩm. Biết người này đã chi ra một khoản tiền là TC = 35.600 để mua 2 yếu tố này với giá tương ứng PK = 200; PL = 400. Cho biết hàm sản xuất là Q = 3K (L-1). Phương án sản xuất tối ưu là:",
                "opts": [
                  "K= 88, L= 44",
                  "K= 89, L= 44",
                  "K= 88, L= 45",
                  "K= 90, L= 45"
                ],
                "ans": 2,
                "exp": "MPk/Pk = MPl/Pl <=> 3(L-1)/200 = 3K/400 <=> K = 2L - 2. Thay vào 200K + 400L = 35600 giải ra L = 45, K = 88."
              },
              {
                "q": "Chi phí biên (MC) là:",
                "opts": [
                  "Chi phí tăng thêm trong tổng chi phí sản xuất khi sản xuất thêm một đơn vị sản phẩm.",
                  "Chi phí tăng thêm khi sử dụng thêm một đơn vị yếu tố sản xuất.",
                  "Chi phí tăng thêm khi sử dụng thêm một đơn vị sản phẩm.",
                  "Chi phí tăng thêm trong tổng chi phí sản xuất khi sử dụng thêm một yếu tố sản xuất."
                ],
                "ans": 0,
                "exp": "Chi phí biên MC = delta TC / delta Q, là phần chi phí tăng thêm khi sản xuất thêm một đơn vị sản phẩm đầu ra."
              },
              {
                "q": "Cho biết hàm sản xuất là Q = 3K (L-1). Hàm năng suất biên của các yếu tố K và L là:",
                "opts": [
                  "MPK = L – 1; MPL = 3K",
                  "MPK = 3L- 3; MPL = 3K",
                  "MPK = L- 1; MPL = 3K- 3",
                  "MPK = 3L- 3; MPL = 3K- 3"
                ],
                "ans": 1,
                "exp": "MPk = dQ/dK = 3(L - 1) = 3L - 3; MPl = dQ/dL = 3K."
              },
              {
                "q": "Câu phát biểu nào dưới đây không đúng với khái niệm dài hạn trong kinh tế học:",
                "opts": [
                  "Không có yếu tố sản xuất nào là cố định.",
                  "Dài hạn là khoảng thời gian từ 5 năm trở lên.",
                  "Các doanh nghiệp có thể thay đổi quy mô sản xuất.",
                  "Các doanh nghiệp ra khỏi ngành khi giá bán nhỏ hơn chi phí sản xuất trung bình."
                ],
                "ans": 1,
                "exp": "Trong kinh tế học, dài hạn được định nghĩa là khoảng thời gian đủ để doanh nghiệp thay đổi tất cả các yếu tố sản xuất, không quy định mốc thời gian cố định 5 năm."
              },
              {
                "q": "Điều kiện tối đa hóa lợi nhuận của doanh nghiệp trong ngắn hạn là",
                "opts": [
                  "Doanh thu cận biên bằng không.",
                  "Chi phí cận biên bằng doanh thu cận biên.",
                  "Doanh thu cận biên bằng với mức giá.",
                  "Doanh thu trung bình bằng với mức giá"
                ],
                "ans": 1,
                "exp": "Mọi doanh nghiệp muốn tối đa hóa lợi nhuận đều phải sản xuất tại mức sản lượng có MR = MC."
              },
              {
                "q": "Tổng chi phí sản xuất sản phẩm A là TC = 400 + 3Q + Q2. Chi phí biến đổi trung bình là:",
                "opts": [
                  "(400/Q) + 3 + Q",
                  "3Q + Q2",
                  "400",
                  "3 + Q"
                ],
                "ans": 3,
                "exp": "VC = 3Q + Q^2 => AVC = VC / Q = 3 + Q."
              },
              {
                "q": "Năng suất biên (MP) của một yếu tố sản xuất biến đổi là:",
                "opts": [
                  "Số sản phẩm tăng thêm trong tổng sản phẩm của các yếu tố sản xuất.",
                  "Số sản phẩm tăng thêm trong tổng sản phẩm khi sử dụng thêm một đồng chi phí của các yếu tố sản xuất biến đổi.",
                  "Số sản phẩm trung bình tính cho mỗi đơn vị yếu tố sản xuất biến đổi.",
                  "Số sản phẩm tăng thêm trong tổng sản phẩm khi sử dụng thêm một đơn vị yếu tố sản xuất biến đổi, các yếu tố sản xuất còn lại giữ nguyên."
                ],
                "ans": 3,
                "exp": "Năng suất biên của một yếu tố phản ánh sự gia tăng của tổng sản lượng khi tăng thêm 1 đơn vị yếu tố đó, các yếu tố khác giữ nguyên."
              },
              {
                "q": "Tổng chi phí sản xuất sản phẩm A là TC = 400 + 3Q + Q2. Chi phí cố định trung bình là:",
                "opts": [
                  "3Q + Q2",
                  "400/Q",
                  "3 + Q",
                  "(400/Q) + 3 + Q"
                ],
                "ans": 1,
                "exp": "FC = 400 => AFC = FC / Q = 400 / Q."
              },
              {
                "q": "Một nhà sản xuất cần 2 yếu tố K và L để sản xuất sản phẩm. Biết người này đã chi ra một khoản tiền là TC = 35.600 để mua 2 yếu tố này với giá tương ứng PK = 200; PL = 400. Cho biết hàm sản xuất là Q = 3K (L-1). Nhà sản xuất muốn sản xuất 1014 đơn vị sản lượng. Phương án sản xuất tối ưu với điều kiện chi phí sản xuất tối thiểu là:",
                "opts": [
                  "K=26; L=13",
                  "K= 28; L= 14",
                  "K= 28; L= 13",
                  "K= 26; L =14"
                ],
                "ans": 3,
                "exp": "Từ điều kiện tối ưu K = 2(L-1). Thay vào Q = 3 * 2(L-1) * (L-1) = 6(L-1)^2 = 1014 => (L-1)^2 = 169 => L - 1 = 13 => L = 14, K = 26."
              },
              {
                "q": "Nguyên tắc tối đa hóa lợi nhuận trong ngắn hạn:",
                "opts": [
                  "MR= MC",
                  "MR= ATC",
                  "MR > MC",
                  "MR < MC"
                ],
                "ans": 0,
                "exp": "Mọi doanh nghiệp đều tối đa hóa lợi nhuận khi sản xuất ở mức sản lượng thỏa mãn MR = MC."
              },
              {
                "q": "Một nhà sản xuất cần 2 yếu tố K và L để sản xuất sản phẩm X. Biết người này đã chi ra một khoản tiền là TC = 15.000 để mua 2 yếu tố này với giá tương ứng PK = 600; PL = 300. Cho biết hàm sản xuất là Q = 2K(L-2). Sản lượng tối đa đạt được là:",
                "opts": [
                  "Q = 240",
                  "Q = 520",
                  "Q = 1248",
                  "Q = 576"
                ],
                "ans": 3,
                "exp": "Tại điểm tối ưu K = 12, L = 26 => Q = 2 * 12 * (26 - 2) = 24 * 24 = 576."
              },
              {
                "q": "Chi phí cố định bình quân (AFC) được tính bằng:",
                "opts": [
                  "ATC ở điểm cực tiểu",
                  "TC+ VC",
                  "A.VC+ MC",
                  "ATC- AVC"
                ],
                "ans": 3,
                "exp": "Vì ATC = AFC + AVC nên AFC = ATC - AVC."
              },
              {
                "q": "Một nhà sản xuất cần 2 yếu tố K và L để sản xuất sản phẩm. Biết người này đã chi ra một khoản tiền là TC = 35.600 để mua 2 yếu tố này với giá tương ứng PK = 200; PL = 400 (đơn vị tính là đô la). Cho biết hàm sản xuất là Q = 3K (L-1). Nhà sản xuất muốn sản xuất 1014 đơn vị sản lượng. Phương án sản xuất tối ưu với điều kiện chi phí sản xuất tối thiểu là:",
                "opts": [
                  "K=26; L=13",
                  "K= 28; L= 14",
                  "K= 28; L= 13",
                  "K= 26; L =14"
                ],
                "ans": 3,
                "exp": "Dựa vào lý thuyết lựa chọn đầu vào tối ưu"
              },
              {
                "q": "Lựa chọn đầu vào tối ưu của doanh nghiệp:",
                "opts": [
                  "Độ dốc của đường đồng lượng bằng độ dốc của đường đồng phí",
                  "Năng suất biên đạt cực đại và tỷ lê thay thế kỹ thuật biên không đổi",
                  "Đường đồng lượng ở xa gốc tọa độ nhất",
                  "Tại điểm đó chi phí biến đổi là tối thiểu"
                ],
                "ans": 0,
                "exp": "theo lý thuyết về lựa chọn đầu vào tối ưu của doanh nghiệp"
              },
              {
                "q": "Cho biết hàm sản xuất là Q = 2K(L-2). Hàm năng suất biên của các yếu tố K và L là:",
                "opts": [
                  "MPK = 2K; MPL = L - 2",
                  "MPK = L – 2; MPL = 2K",
                  "MPK = 2L – 4; MPL = 2K",
                  "MPK = 2L- 4; MPL = 2K- 4."
                ],
                "ans": 2,
                "exp": "Theo công thức tính MP"
              },
              {
                "q": "Một hãng sử dụng 1000$ để sản xuất sản phẩm có hàm sản xuất ở dạng Q = K.(L+2). Gọi tiền thuê tư bản K là r, tiền thuê lao động L là w. Nếu w = 20$ và r = 40$ thì\nXác định mức phối hợp tối ưu các yếu tố đầu vào của hãng",
                "opts": [
                  "K = 12, L = 24",
                  "K = 12, L = 12",
                  "K = 20, L = 34",
                  "K = 13, L = 24"
                ],
                "ans": 3,
                "exp": "Dựa vào lý thuyết lựa chọn đầu vào tối ưu"
              }
            ]
          },
          "chuong-6": {
            "title": "Chương 6: Cạnh tranh và độc quyền (21 câu)",
            "questions": [
              {
                "q": "Các điểm nằm trên đường bàng quan biểu thị:",
                "opts": [
                  "Số đơn vị hàng hóa Y cần phải từ bỏ khi tăng thêm một đơn vị hàng hóa X",
                  "Các tập hợp hàng hóa khác nhau đem lại lợi ích giống nhau",
                  "Các tập hợp hàng hóa khác nhau có lợi ích khác nhau",
                  "Những phối hợp khác nhau của hai sản phẩm X và Y cùng tạo ra mức chi phí như nhau."
                ],
                "ans": 1,
                "exp": "Đường bàng quan tập hợp các giỏ hàng hóa khác nhau nhưng cùng mang lại mức độ thỏa dụng (lợi ích) như nhau cho người tiêu dùng."
              },
              {
                "q": "Một người tiêu thụ có phương án tiêu dùng tối ưu là X = 7, Y = 3. Tổng lợi ích của người này được thể hiện qua hàm số TU = X(8-Y). Tổng lợi ích người đó đạt được khi tiêu dùng theo phương án tối ưu là:",
                "opts": [
                  "TUmax = 21",
                  "TUmax = 35",
                  "TUmax = 33",
                  "TUmax = 28"
                ],
                "ans": 1,
                "exp": "TUmax = 7 * (8 - 3) = 7 * 5 = 35."
              },
              {
                "q": "Đường bàng quan biểu thị tất cả những phối hợp tiêu dùng giữa hai loại sản phẩm mà người tiêu dùng:",
                "opts": [
                  "Sử dụng hết số tiền mà mình có",
                  "Đạt được mức lợi ích như nhau",
                  "Đạt được mức lợi ích giảm dần",
                  "Đạt được mức lợi ích tăng dần"
                ],
                "ans": 1,
                "exp": "Định nghĩa đường bàng quan: tập hợp các phối hợp tiêu dùng đem lại mức thỏa mãn (lợi ích) như nhau."
              },
              {
                "q": "Nếu lợi ích cận biên có giá trị bằng không (MU=0) thì ta có thể biết rằng:",
                "opts": [
                  "Tổng lợi ích đang tăng.",
                  "Tổng lợi ích đạt cực đại.",
                  "Tổng lợi ích đang giảm.",
                  "Tổng lợi ích là âm."
                ],
                "ans": 1,
                "exp": "Vì MU = d(TU)/dQ, khi đạo hàm bậc nhất bằng 0 thì tổng lợi ích TU đạt giá trị cực đại."
              },
              {
                "q": "Một nhà sản xuất cần 2 yếu tố K và L để sản xuất sản phẩm X. Biết người này đã chi ra một khoản tiền là TC = 15.000 để mua 2 yếu tố này với giá tương ứng PK = 600; PL = 300. Cho biết hàm sản xuất là Q = 2K(L-2). Phương án sản xuất tối ưu là:",
                "opts": [
                  "K = 26; L = 26",
                  "K = 12; L = 12",
                  "K = 26; L = 12",
                  "K = 12; L = 26"
                ],
                "ans": 3,
                "exp": "MPk/Pk = MPl/Pl <=> 2(L-2)/600 = 2K/300 <=> L - 2 = 2K <=> L = 2K + 2. 600K + 300(2K+2) = 15000 <=> 1200K = 14400 => K = 12, L = 26."
              },
              {
                "q": "Nhận định nào dưới đây KHÔNG ĐÚNG với đặc điểm của đường đồng lượng",
                "opts": [
                  "Đường đồng lượng càng dịch xa gốc tọa độ biểu thị sản lượng càng tăng lên",
                  "Đường đồng lượng có dạng cong lồi về phía gốc tọa độ",
                  "Đường đồng lượng có độ dốc âm",
                  "Các đường đồng lượng cắt nhau"
                ],
                "ans": 3,
                "exp": "Tương tự đường bàng quan, các đường đồng lượng không bao giờ cắt nhau."
              },
              {
                "q": "Doanh thu tăng thêm khi doanh nghiệp tiêu thụ thêm 1 đơn vị hàng hóa hoặc dịch vụ là:",
                "opts": [
                  "Tổng doanh thu tính trên mỗi đơn vị hàng hóa hoặc dịch vụ bán ra",
                  "Doanh thu cận biên.",
                  "Doanh thu trung bình.",
                  "Độ dốc của đường doanh thu trung bình."
                ],
                "ans": 1,
                "exp": "Doanh thu cận biên MR = delta TR / delta Q là phần doanh thu tăng thêm khi bán thêm một đơn vị sản phẩm."
              },
              {
                "q": "Hàm tổng chi phí của một xí nghiệp như sau: TC = 50 + 10Q -5Q2 + Q3. Hàm tổng chi phí biến đổi là:",
                "opts": [
                  "3Q2 - 10Q + 10",
                  "Q2 - 5Q + 10",
                  "Q2 - 5Q + 50/Q + 10",
                  "Q3 - 5Q2 + 10Q"
                ],
                "ans": 3,
                "exp": "Chi phí cố định FC = 50. Chi phí biến đổi VC = TC - FC = Q^3 - 5Q^2 + 10Q."
              },
              {
                "q": "Doanh nghiệp độc quyền có MR = 5.000 - 4Q; MC = 6Q. Để tối đa hóa lợi nhuận thì doanh nghiệp sẽ sản xuất sản lượng là:",
                "opts": [
                  "Q=600",
                  "Q=400",
                  "Q=700",
                  "Q=500"
                ],
                "ans": 3,
                "exp": "MR = MC <=> 5000 - 4Q = 6Q <=> 10Q = 5000 <=> Q = 500."
              },
              {
                "q": "Doanh nghiệp có các hàm số sau: P= 5.000-2Q. Với Q= 1250 thì doanh thu là:",
                "opts": [
                  "TR=3.125.000",
                  "TR=18.000.000",
                  "TR=2.250.000",
                  "TR=20.000.000"
                ],
                "ans": 0,
                "exp": "P = 5000 - 2(1250) = 2500. Doanh thu TR = P * Q = 2500 * 1250 = 3,125,000."
              },
              {
                "q": "Trong thị trường độc quyền hoàn toàn:",
                "opts": [
                  "Các công ty có thể gia nhập hoặc rút lui khỏi ngành trong dài hạn mà không gặp nhiều khó khăn.",
                  "Chỉ có một người bán duy nhất bán một loại hàng hóa mà có thể có một vài sản phẩm thay thế tương tự nhau.",
                  "Có một vài người bán cùng bán một loại hàng hóa độc nhất không thể thay thế.",
                  "Chỉ có một người bán duy nhất bán một loại hàng hóa độc nhất không thể thay thế."
                ],
                "ans": 3,
                "exp": "Đặc trưng độc quyền hoàn toàn: duy nhất một người bán sản phẩm độc nhất, không có hàng hóa thay thế gần gũi."
              },
              {
                "q": "Doanh nghiệp trong thị trường độc quyền hoàn toàn với MR = (-1/5)Q + 30. Tìm Q để doanh thu cực đại:",
                "opts": [
                  "P=150",
                  "P = 110",
                  "P = 210",
                  "P = 120"
                ],
                "ans": 0,
                "exp": "Doanh thu TR đạt cực đại khi doanh thu cận biên MR = 0 <=> (-1/5)Q + 30 = 0 <=> Q = 150 (tương ứng phương án 150)."
              },
              {
                "q": "Doanh thu biên trong thị trường độc quyền hoàn toàn thì:",
                "opts": [
                  "Bằng với giá.",
                  "Nhỏ hơn giá",
                  "Lớn hơn giá.",
                  "Có thể lớn hơn, nhỏ hơn hoặc bằng giá."
                ],
                "ans": 1,
                "exp": "Do đường cầu dốc xuống, để bán thêm sản phẩm doanh nghiệp phải hạ giá nên MR luôn nhỏ hơn mức giá P tại mọi mức sản lượng Q > 0."
              },
              {
                "q": "Khi P < AVCmin, doanh nghiệp cạnh tranh hoàn hảo nên quyết định:",
                "opts": [
                  "Sản xuất tại xuất lượng có AVCmin",
                  "Ngừng sản xuất",
                  "Sản xuất ở sản lượng tại đó MC = MR",
                  "Sản xuất tại xuất lượng có P = MC"
                ],
                "ans": 1,
                "exp": "Khi giá bán không đủ bù đắp chi phí biến đổi trung bình tối thiểu (P < AVCmin), tiếp tục sản xuất sẽ lỗ thêm cả biến phí nên hãng phải đóng cửa/ngừng sản xuất."
              },
              {
                "q": "Trong thị trường cạnh tranh hoàn hảo, để lợi nhuận tối đa doanh nghiệp cung ứng tại mức sản lượng có:",
                "opts": [
                  "Chi phí thấp nhất",
                  "MR=P",
                  "P=MC",
                  "Chi phí bình quân thấp nhất"
                ],
                "ans": 2,
                "exp": "Hãng cạnh tranh hoàn hảo có MR = P, nên điều kiện tối đa hóa lợi nhuận MR = MC trở thành P = MC."
              },
              {
                "q": "Khi giá bán nhỏ hơn chi phí trung bình AC nhưng lớn hơn chi phí biến đổi trung bình AVC, doanh nghiệp cạnh tranh hoàn hảo :",
                "opts": [
                  "Sản xuất ở mức sản lượng tại đó hòa vốn",
                  "Đóng cửa sản xuất.",
                  "Sản xuất ở mức sản lượng tại đó thu được lợi nhuận dương",
                  "Bị lỗ nhưng tiếp tục sản xuất để tối thiểu hóa lỗ"
                ],
                "ans": 3,
                "exp": "Theo lý thuyết cạnh tranh hoàn hảo"
              },
              {
                "q": "Doanh nghiệp trong thị trường cạnh tranh hoàn toàn có hàm chi phí sau: TC=5Q²-8Q+20. Hàm chi phí biên MC bằng:",
                "opts": [
                  "5Q – 8",
                  "10Q - 8",
                  "5Q2 – 8",
                  "5Q-8+20/Q"
                ],
                "ans": 1,
                "exp": "Chi phí cận biên là đạo hàm của hàm tổng chi phí theo sản lượng: MC = TC'(Q) = (5Q² - 8Q + 20)' = 10Q - 8."
              },
              {
                "q": "Trong thị trường cạnh tranh hoàn hảo, đường doanh thu thu biên (MR) trùng với đường:",
                "opts": [
                  "Chi phí biến đổi bình quân (AVC)",
                  "Chi phí cận biên (MC)",
                  "Chi phí bình quân (AC)",
                  "Doanh thu bình quân (AR)"
                ],
                "ans": 3,
                "exp": "TR = P.Q → AR = TR/Q → AR = P\nTR = P.Q → MR = TR’(Q) → MR = P\n⇒ MR = AR"
              },
              {
                "q": "Một doanh nghiệp cạnh tranh hoàn toàn có MC = 20Q + 10, nếu giá bán trên thị trường là 210đ/sp, sản lượng tối ưu là:",
                "opts": [
                  "10",
                  "120",
                  "125",
                  "100"
                ],
                "ans": 0,
                "exp": "DN CTHH định giá P=MC\nP = 210đ/sp → 20Q + 10 = 210 → Q = 10"
              },
              {
                "q": "Khi hãng cạnh tranh hoàn hảo có mức giá bằng với AVC min thì",
                "opts": [
                  "Hãng hòa vốn",
                  "Hãng sẽ lỗ toàn bộ chi phí cố định",
                  "Hãng sẽ quyết định tiếp tục sản xuất",
                  "Hãng tiếp tục sản xuất thì phần lỗ thấp hơn chi phí cố định"
                ],
                "ans": 1,
                "exp": "Lý thuyết cạnh tranh hoàn hảo"
              },
              {
                "q": "Doanh nghiệp độc quyền có các hàm số sau: P= 5.000-2Q; MC = 6Q. (P: đvt/đvq; Q:đvq). Để tối đa hóa lợi nhuận thì doanh nghiệp sẽ sản xuất ở mức giá",
                "opts": [
                  "P = 1.500",
                  "P = 4.000",
                  "P = 500",
                  "P = 2.000"
                ],
                "ans": 1,
                "exp": "Từ P = 5.000 - 2Q ⇒ TR = 5.000Q - 2Q² ⇒ MR = 5.000 - 4Q. Doanh nghiệp độc quyền tối đa hóa lợi nhuận khi MR = MC ⇔ 5.000 - 4Q = 6Q ⇒ Q = 500. Thay vào hàm cầu: P = 5.000 - 2×500 = 4.000."
              }
            ]
          },
          "chuong-7": {
            "title": "Chương 7: Thị trường yếu tố sản xuất (19 câu)",
            "questions": [
              {
                "q": "Đối với hãng cạnh tranh hoàn hảo, câu nào sau đây là đúng:",
                "opts": [
                  "Sản phẩm không có khả năng thay thế",
                  "Việc gia nhập hay rút lui khỏi thị trường khó khăn",
                  "Đường doanh thu biên nằm dưới đường cầu",
                  "Doanh thu biên chính là giá bán"
                ],
                "ans": 3,
                "exp": "Do hãng cạnh tranh hoàn hảo chấp nhận giá thị trường P cố định nên MR = AR = P."
              },
              {
                "q": "Đường cung của doanh nghiệp cạnh tranh hoàn hảo là:",
                "opts": [
                  "Phần đường SMC từ AVC min trở lên.",
                  "Là nhánh bên phải của đường SMC.",
                  "Không có phương án nào đúng.",
                  "Phần đường SMC từ AC min trở lên."
                ],
                "ans": 0,
                "exp": "Trong ngắn hạn, đường cung của hãng cạnh tranh hoàn hảo là phần đường chi phí cận biên ngắn hạn SMC nằm phía trên điểm cực tiểu của AVC."
              },
              {
                "q": "Cầu về sản phẩm B là P=120-Q. Thị trường này do một hãng độc quyền khống chế, chi phí của hãng độc quyền này là: TC =500+Q2+4Q. Với Q = 60 thì khi đó lợi nhuận của hãng sẽ là:",
                "opts": [
                  "700",
                  "200",
                  "-740",
                  "2500"
                ],
                "ans": 2,
                "exp": "Tại Q = 60 => P = 120 - 60 = 60. TR = 60 * 60 = 3600. TC = 500 + 60^2 + 4(60) = 4340. Lợi nhuận = TR - TC = 3600 - 4340 = -740."
              },
              {
                "q": "Cầu về sản phẩm B là P=100-Q. Thị trường này do một hãng độc quyền khống chế, chi phí của hãng độc quyền này là: TC =500+Q2+4Q. Với Q=24, lợi nhuận khi đó là bao nhiêu?",
                "opts": [
                  "0",
                  "652",
                  "1824",
                  "1172"
                ],
                "ans": 1,
                "exp": "Tại Q = 24 => P = 100 - 24 = 76. TR = 76 * 24 = 1824. TC = 500 + 24^2 + 4(24) = 1172. Lợi nhuận = 1824 - 1172 = 652."
              },
              {
                "q": "Doanh nghiệp độc quyền có các hàm số sau: P= 5.000-2Q; MC = 6Q. Để tối đa hóa lợi nhuận thì doanh nghiệp sẽ sản xuất ở mức giá",
                "opts": [
                  "P = 2.000",
                  "P = 1.500",
                  "P = 4.000",
                  "P = 500"
                ],
                "ans": 2,
                "exp": "TR = 5000Q - 2Q^2 => MR = 5000 - 4Q. Tối ưu: MR = MC <=> 5000 - 4Q = 6Q <=> Q = 500. Giá bán: P = 5000 - 2(500) = 4000."
              },
              {
                "q": "Để tối đa hóa lợi nhuận, các doanh nghiệp so sánh chi phí cận biên của một yếu tố với:",
                "opts": [
                  "Doanh thu mà của mọi yếu tố được sử dụng",
                  "Doanh thu mà yếu tố đó tạo ra",
                  "Doanh thu cận biên mà yếu tố đó tạo ra",
                  "Tổng chi phí để sử dụng yếu tố đó"
                ],
                "ans": 2,
                "exp": "Nguyên tắc tuyển dụng/thuê yếu tố sản xuất: so sánh chi phí cận biên của yếu tố (MFC) với doanh thu sản phẩm cận biên của yếu tố đó (MRP)."
              },
              {
                "q": "Sản phẩm doanh thu cận biên của yếu tố sản xuất là",
                "opts": [
                  "Sự thay đổi của tổng doanh thu do sử dụng thêm một đơn vị của một yếu tố sản xuất đó",
                  "Sự thay đổi của tổng doanh thu do sử dụng thêm một đơn vị của tất cả các yếu tố sản xuất.",
                  "Sự thay đổi của giá sản phẩm khi sử dụng thêm một đơn vị của một yếu tố sản xuất đó",
                  "Sự thay đổi của tổng doanh thu do tiêu thụ thêm một đơn vị hàng hoá dịch vụ."
                ],
                "ans": 0,
                "exp": "Sản phẩm doanh thu cận biên (Marginal Revenue Product - MRP) là lượng tổng doanh thu tăng thêm khi sử dụng thêm một đơn vị yếu tố sản xuất đó."
              },
              {
                "q": "Giả định hàm sản xuất của doanh nghiệp có dạng Q = 12L - L2. Giá bán sản phẩm là P= 20. Đường cầu lao động (Ld) là:",
                "opts": [
                  "Ld = 240 + 40L",
                  "Ld = 12 + 2L",
                  "Ld = 12 - 2L",
                  "Ld = 240 - 40L"
                ],
                "ans": 3,
                "exp": "MP_L = 12 - 2L. Đường cầu lao động chính là đường MRP_L = P * MP_L = 20 * (12 - 2L) = 240 - 40L."
              },
              {
                "q": "Mức tiền lương tối thiểu được quy định cao hơn mức tiền lương cân bằng trên thị trường lao động dẫn đến:",
                "opts": [
                  "Dư thừa việc làm",
                  "Thất nghiệp.",
                  "Đường cung lao động thay đổi",
                  "Đường cầu lao động thay đổi"
                ],
                "ans": 1,
                "exp": "Tiền lương tối thiểu cao hơn lương cân bằng tạo ra dư cung lao động (số người muốn làm lớn hơn số chỗ làm doanh nghiệp thuê), dẫn đến thất nghiệp."
              },
              {
                "q": "Mức tiền lương tăng lên 10% tạo ra 2% tăng lên về số lượng lao động cung ứng. Vậy, hệ số co giãn của cung về lao động là",
                "opts": [
                  "0,2%",
                  "0,2",
                  "5%",
                  "5"
                ],
                "ans": 1,
                "exp": "Es = (% delta Ls) / (% delta W) = 2% / 10% = 0.2."
              },
              {
                "q": "Cung lao động là",
                "opts": [
                  "lượng lao động mà người lao động sẵn sàng và có khả năng cung ứng tại các mức tiền công tối thiểu.",
                  "lượng lao động mà người lao động sẵn sàng và có khả năng cung ứng tại các mức tiền công khác nhau trong một giai đoạn nhất định",
                  "lượng lao động mà người lao động sẵn sàng và có khả năng cung ứng tại các mức tiền công khác nhau trong mọi thời kì.",
                  "lượng lao động mà người lao động sẵn sàng cung ứng tại các mức tiền công khác nhau trong một giai đoạn nhất định"
                ],
                "ans": 1,
                "exp": "Cung lao động là số lượng lao động mà người lao động sẵn sàng và có khả năng cung ứng ở các mức tiền công khác nhau trong một thời kỳ nhất định."
              },
              {
                "q": "Khi giá của sản phẩm đầu ra tăng:",
                "opts": [
                  "Có sự di chuyển dọc đường cầu lao động",
                  "Đường cầu lao động dịch chuyển sang bên phải",
                  "Đường cầu lao động không thay đổi",
                  "Đường cầu lao động dịch chuyển sang bên trái"
                ],
                "ans": 1,
                "exp": "Giá sản phẩm P tăng làm MRP_L = P * MP_L tăng tại mọi mức lao động, khiến đường cầu lao động dịch chuyển sang phải."
              },
              {
                "q": "Cung lao động của ngành là",
                "opts": [
                  "sự cộng theo chiều dọc đường cung lao động của các cá nhân",
                  "Không có câu trả lời đúng",
                  "sự cộng theo chiều ngang đường cung lao động của các cá nhân",
                  "do Chính phủ quy định"
                ],
                "ans": 2,
                "exp": "Đường cung lao động của ngành được xác định bằng cách cộng lượng cung lao động của tất cả cá nhân ở từng mức tiền công (cộng theo chiều ngang)."
              },
              {
                "q": "Đường MRPL là đường",
                "opts": [
                  "Nằm ngang",
                  "Có độ dốc âm",
                  "Có độ dốc dương",
                  "Thẳng đứng"
                ],
                "ans": 1,
                "exp": "Theo lý thuyết cầu lao động"
              },
              {
                "q": "Hiệu ứng thu nhập là",
                "opts": [
                  "tiền công tăng, thu nhập tăng, người lao động có xu hướng nghỉ ngơi nhiều hơn và làm việc ít hơn",
                  "Không có câu trả lời đúng.",
                  "tiền công tăng, thu nhập tăng, người lao động muốn làm việc nhiều hơn",
                  "tiền công giảm, thu nhập giảm, người lao động có xu hướng nghỉ ngơi nhiều hơn và làm việc ít hơn"
                ],
                "ans": 0,
                "exp": "Theo định nghĩa hiệu ứng thu nhập"
              },
              {
                "q": "Sản phẩm doanh thu cận biên của lao động (MRPL) là",
                "opts": [
                  "sự thay đổi trong tổng sản lượng đầu ra do sử dụng thêm một đơn vị đầu vào là lao động",
                  "sự thay đổi trong tổng chi phí do sử dụng thêm một đơn vị đầu vào là lao động",
                  "sự thay đổi trong tổng doanh thu đầu ra do sử dụng thêm một đơn vị đầu vào không phải là lao động",
                  "sự thay đổi trong tổng doanh thu đầu ra do sử dụng thêm một đơn vị đầu vào là lao động"
                ],
                "ans": 3,
                "exp": "Theo định nghĩa của Sản phẩm doanh thu cận biên của lao động"
              },
              {
                "q": "Sản phẩm cận biên của lao động (MPL)",
                "opts": [
                  "Là sự thay đổi trong tổng số sản phẩm đầu ra do sử dụng thêm một đơn vị đầu vào của các yếu tố sản xuất",
                  "Là sự thay đổi trong chi phí do sử dụng thêm một đơn vị đầu vào là lao động",
                  "Là sự thay đổi doanh thu đầu ra do sử dụng thêm một đơn vị đầu vào là lao động",
                  "Là sự thay đổi trong tổng số sản phẩm đầu ra do sử dụng thêm một đơn vị đầu vào là lao động"
                ],
                "ans": 3,
                "exp": "Theo định nghĩa của Sản phẩm cận biên của lao động"
              },
              {
                "q": "Thu nhập của các yếu tố sản xuất bằng",
                "opts": [
                  "Không có câu trả lời đúng",
                  "Giá của yếu tố sản xuất đó chia cho lượng trao đổi của yếu tố đó",
                  "Lượng trao đổi của yếu tố sản xuất đó chia cho giá của yếu tố đó.",
                  "Giá của yếu tố sản xuất đó nhân với lượng trao đổi của yếu tố đó"
                ],
                "ans": 3,
                "exp": "Theo lý thuyết thu nhập của các yếu tố sản xuất"
              },
              {
                "q": "Giả định hàm sản xuất của doanh nghiệp có dạng Q = 12L - L2. (L là lượng lao động sử dụng trong /ngày, Q là sản lượng / ngày). Giá bán sản phẩm là P= 20\nĐường cầu lao động (Ld) là:",
                "opts": [
                  "Ld = 12 - 2L",
                  "Ld = 12 + 2L",
                  "Ld = 240 + 40L",
                  "Ld = 240 - 40L"
                ],
                "ans": 3,
                "exp": "Sản phẩm cận biên của lao động MPL = Q'(L) = 12 - 2L. Đường cầu lao động là đường sản phẩm doanh thu cận biên: W = MRPL = P × MPL = 20 × (12 - 2L) = 240 - 40L."
              }
            ]
          }
        }
      },
      "van-hoa-kd": {
        "name": "Văn hóa kinh doanh",
        "lessons": {
          "chuong-1": {
            "title": "Chương 1: Tổng quan về văn hóa kinh doanh (16 câu)",
            "questions": [
              {
                "q": "Thông qua giao lưu văn hóa sẽ làm biến đổi một cách tế nhị và dần dần thói quen, thị hiếu và sở thích của người bản địa, và những thay đổi này sẽ mở ra thị trường mới cho các nhà sản xuất. Vậy văn hóa kinh doanh có vai trò gì?",
                "opts": [
                  "Văn hóa kinh doanh là phương thức phát triển sản xuất kinh doanh bền vững",
                  "Văn hóa kinh doanh là nguồn lực phát triển kinh doanh",
                  "Văn hóa kinh doanh là sự khác biệt hóa, cái bản sắc riêng của doanh nghiệp",
                  "Văn hóa kinh doanh là điều kiện để đẩy mạnh kinh doanh quốc tế"
                ],
                "ans": 3,
                "exp": "Giao lưu văn hóa làm biến đổi thị hiếu và thói quen tiêu dùng của người bản địa, mở ra thị trường mới, tạo điều kiện thúc đẩy kinh doanh quốc tế."
              },
              {
                "q": "Những quy ước thông thường của cuộc sống hàng ngày, những hành vi ứng xử, thói quen, nếp sinh hoạt tương đối ổn định của các thành viên trong nhóm xã hội được lưu truyền từ thế hệ này qua thế hệ khác. Đó là biểu hiện của nhân tố nào cấu thành nên văn hóa?",
                "opts": [
                  "Thói quen",
                  "Kiến thức và sự hiểu biết",
                  "Phong tục tập quán",
                  "Giáo dục và nhận thức"
                ],
                "ans": 2,
                "exp": "Phong tục tập quán là các quy ước, hành vi ứng xử và nếp sinh hoạt ổn định được truyền qua nhiều thế hệ trong cộng đồng."
              },
              {
                "q": "Là một hệ thống hữu cơ những giá trị vật chất và tinh thần do con người sáng tạo và tích lũy qua quá trình hoạt động thực tiễn, trong sự tương tác giữa con người với môi trường tự nhiên và xã hội của mình. Đây là khái niện của",
                "opts": [
                  "Triết lý kinh doanh",
                  "Văn hóa kinh doanh",
                  "Triết lý",
                  "Văn hóa"
                ],
                "ans": 3,
                "exp": "Đây là định nghĩa tổng quát về Văn hóa: hệ thống các giá trị vật chất và tinh thần do con người sáng tạo và tích lũy qua thực tiễn."
              },
              {
                "q": "Là nguồn lực phát triển kinh doanh. Đó là vai trò của",
                "opts": [
                  "Văn hóa kinh doanh",
                  "Văn hóa doanh nghiệp",
                  "Triết lý kinh doanh",
                  "Triết lý doanh nghiệp"
                ],
                "ans": 0,
                "exp": "Văn hóa kinh doanh đóng vai trò là một nguồn lực quan trọng thúc đẩy hoạt động sản xuất kinh doanh phát triển."
              },
              {
                "q": "Kinh doanh và văn hóa có mối quan hệ biện chứng với nhau. Bao gồm kinh doanh có văn hóa và kinh doanh phi văn hóa. Đó chính là vai trò nào của văn hóa kinh doanh?",
                "opts": [
                  "Văn hóa kinh doanh là sự khác biệt hóa, cái bản sắc riêng của doanh nghiệp",
                  "Văn hóa kinh doanh là nguồn lực phát triển kinh doanh",
                  "Văn hóa kinh doanh là điều kiện để đẩy mạnh kinh doanh quốc tế",
                  "Văn hóa kinh doanh là phương thức phát triển sản xuất kinh doanh bền vững"
                ],
                "ans": 3,
                "exp": "Kinh doanh có văn hóa giúp ngăn ngừa tiêu cực và bảo đảm sự hài hòa lợi ích lâu dài, là phương thức phát triển sản xuất kinh doanh bền vững."
              },
              {
                "q": "Phát huy những tiềm năng của con người và qua đó góp phần nâng cao các giá trị của văn hóa. Đó là chức năng nào của văn hóa?",
                "opts": [
                  "Chức năng nhận thức",
                  "Chức năng giáo dục",
                  "Chức năng giải trí",
                  "Chức năng thẩm mỹ"
                ],
                "ans": 1,
                "exp": "Chức năng giáo dục của văn hóa thể hiện ở việc đánh thức và phát huy tiềm năng con người, từ đó nâng cao các giá trị văn hóa xã hội."
              },
              {
                "q": "Những luật lệ do con người đặt ra để điều tiết và định hình những quan hệ tương hỗ giữa con người. Những yếu tố này ảnh hưởng trực tiếp tới môi trường kinh doanh và qua đó ảnh hưởng sâu sắc tới việc hình thành và phát triển văn hóa kinh doanh. Đó là sự tác động của nhân tố nào đến văn hóa kinh doanh?",
                "opts": [
                  "Nền văn hóa xã hội",
                  "Quá trình toàn cầu hóa",
                  "Sự khác biệt và giao lưu văn hóa",
                  "Thể chế xã hội"
                ],
                "ans": 3,
                "exp": "Thể chế xã hội (luật pháp, chính sách và cơ chế điều tiết) tác động trực tiếp đến môi trường kinh doanh và sự hình thành văn hóa kinh doanh."
              },
              {
                "q": "Sự giao lưu văn hóa tạo điều kiện cho các chủ thể kinh doanh lựa chọn khía cạnh tốt về văn hóa của các chủ thể khác. Đó chính là tác động của nhân tố nào đến văn hóa kinh doanh?",
                "opts": [
                  "Thể chế xã hội",
                  "Nền văn hóa xã hội",
                  "Sự khác biệt và giao lưu văn hóa",
                  "Quá trình toàn cầu hóa"
                ],
                "ans": 2,
                "exp": "Giao lưu văn hóa tạo cơ hội cọ xát, học hỏi và tiếp thu những mặt tích cực, phù hợp từ các nền văn hóa khác."
              },
              {
                "q": "Nhân tố văn hóa có mặt trong mọi công tác, hoạt động xã hội và thường tác động tới con người một cách gián tiếp, vô hình tạo ra các khuôn mẫu xã hội. Do đó văn hóa đóng vai trò gì?",
                "opts": [
                  "Linh hồn và hệ điều tiết của sự phát triển",
                  "Tư tưởng và quan điểm của sự phát triển",
                  "Động lực của sự phát triển xã hội",
                  "Mục tiêu của sự phát triển"
                ],
                "ans": 0,
                "exp": "Văn hóa thẩm thấu vào mọi hoạt động và điều chỉnh hành vi con người theo chuẩn mực chung, đóng vai trò linh hồn và hệ điều tiết của sự phát triển."
              },
              {
                "q": "Văn hóa tạo nên nếp suy nghĩ và cảm nhận chung mang tính bản sắc có đặc trưng cơ bản là gì?",
                "opts": [
                  "Văn hóa mang tính vùng miền",
                  "Văn hóa mang tính địa phương",
                  "Văn hóa mang tính dân tộc",
                  "Văn hóa mang tính độc đáo"
                ],
                "ans": 2,
                "exp": "Tính dân tộc là đặc trưng cốt lõi tạo ra hệ giá trị, bản sắc và cách suy nghĩ, cảm nhận tương đồng của các thành viên trong một dân tộc."
              },
              {
                "q": "Là điều kiện để đẩy mạnh kinh doanh quốc tế. Đó là vai trò của",
                "opts": [
                  "Văn hóa kinh doanh",
                  "Văn hóa doanh nghiệp",
                  "Triết lý kinh doanh",
                  "Triết lý doanh nghiệp"
                ],
                "ans": 0,
                "exp": "Vai trò thứ 3 của văn hóa kinh doanh là điều kiện để đẩy mạnh kinh doanh quốc tế"
              },
              {
                "q": "Nền kinh tế toàn cầu làm cho môi trường kinh doanh biến đổi nhanh hơn và nâng các chuẩn mực văn hóa lên cao, điều đó đòi hỏi các chủ thể phải xây dựng nền văn hóa có tính thích nghi. Đó chính sự tác động của nhân tố nào lên văn hóa kinh doanh?",
                "opts": [
                  "Sự khác biệt và giao lưu văn hóa",
                  "Thể chế xã hội",
                  "Quá trình toàn cầu hóa",
                  "Đẩy mạnh kinh doanh quốc tế"
                ],
                "ans": 2,
                "exp": "Quá trình toàn cầu hóa là một trong những nhân tố tác động đến văn hóa kinh doanh. Nền kinh tế toàn cầu làm cho môi trường kinh doanh biến đổi nhanh hơn và nâng các chuẩn mực văn hóa lên cao, điều đó đòi hỏi các chủ thể phải xây dựng nền văn hóa có tính thích nghi."
              },
              {
                "q": "Mức độ coi trọng tính cá nhân hay tính tập thể, khoảng cách phân cấp của xã hội, tính linh hoạt chuyển đổi giữa các tầng lớp xã hội là những thành tố của văn hóa xã hội tác động mạnh mẽ đến văn hóa kinh doanh. Đó là tác động của nhân tố nào đến văn hóa kinh doanh?",
                "opts": [
                  "Nền văn hóa xã hội",
                  "Thể chế xã hội",
                  "Sự khác biệt và giao lưu văn hóa",
                  "Quá trình toàn cầu hóa"
                ],
                "ans": 0,
                "exp": "Văn hoá kinh doanh là một bộ phận của văn hoá dân tộc, văn hoá xã hội. Mỗi cá nhân trong một nền văn hoá kinh doanh đều phụ thuộc vào một nền văn hoá dân tộc cụ thể, với một phần nhân cách tuân theo các giá trị văn hoá dân tộc. Mức độ coi trọng tính cá nhân hay tính tập thể, khoảng cách phân cấp của xã hội, tính linh hoạt chuyển đổi giữa các tầng lớp xã hội là những thành tố của văn hóa xã hội tác động mạnh mẽ đến văn hóa kinh doanh"
              },
              {
                "q": "Con người ở các nền văn hóa khác nhau có suy nghĩ, đánh giá khác nhau về cùng một sự việc có đặc trưng cơ bản là gì?",
                "opts": [
                  "Văn hóa mang tính vùng miền",
                  "Văn hóa mang tính địa phương",
                  "Văn hóa mang tính khách quan",
                  "Văn hóa mang tính chủ quan"
                ],
                "ans": 3,
                "exp": "Văn hóa mang tính chủ quan là một trong những đặc trưng của văn hóa. Văn hóa mang tính chủ quan được thể hiện con người ở các nền văn hóa khác nhau có suy nghĩ, đánh giá khác nhau về cùng một sự việc."
              },
              {
                "q": "Vai trò nào của văn hóa là cái thúc đẩy sự phát triển khi bản thân sự phát triển đó đã có, đã nảy sinh. Là một hệ thống mà trong đó văn hóa có vị trí trung tâm là cốt lõi của nó?",
                "opts": [
                  "Linh hồn và hệ điều tiết của phát triển",
                  "Động lực của sự phát triển xã hội",
                  "Mục tiêu của sự phát triển",
                  "Tư tưởng và quan điểm của sự phát triển"
                ],
                "ans": 1,
                "exp": "Văn hóa đóng vai trò là động lực của sự phát triển xã hội: thúc đẩy sự phát triển khi sự phát triển đã nảy sinh và giữ vị trí trung tâm, cốt lõi trong hệ thống phát triển."
              },
              {
                "q": "Chức năng này không tách khỏi chức năng giáo dục và mục tiêu hoàn thiện con người vì trong cuộc sống, con người luôn có nhu cầu khác bên cạnh lao động và các hoạt động sáng tạo. Đó là chức năng nào của văn hóa?",
                "opts": [
                  "Chức năng thẩm mỹ",
                  "Chức năng giáo dục",
                  "Chức năng giải trí",
                  "Chức năng nhận thức"
                ],
                "ans": 2,
                "exp": "Chức năng giải trí đáp ứng nhu cầu nghỉ ngơi, thư giãn của con người bên cạnh lao động và sáng tạo, đồng thời không tách rời chức năng giáo dục và mục tiêu hoàn thiện con người."
              }
            ]
          },
          "chuong-2": {
            "title": "Chương 2: Triết lý kinh doanh (7 câu)",
            "questions": [
              {
                "q": "Muốn phát huy sức mạnh của triết lý kinh doanh trong xã hội nước ta hiện nay cần thực hiện biện pháp gì?",
                "opts": [
                  "Tìm hiểu triết lý kinh doanh của nước ngoài",
                  "Lãnh đạo doanh nghiệp phải là người tích cực truyền bá triết lý kinh doanh ở trong và ngoài doanh nghiệp",
                  "Nghiên cứu triết lý kinh doanh truyền thống của dân tộc trong lịch sử",
                  "Nghiên cứu về thực trạng của triết lý kinh doanh trong các doanh nghiệp nước ta hiện nay"
                ],
                "ans": 1,
                "exp": "Người lãnh đạo đóng vai trò linh hồn; để triết lý phát huy sức mạnh thực tế, lãnh đạo phải là người tiên phong thực thi và tích cực truyền bá triết lý trong và ngoài doanh nghiệp."
              },
              {
                "q": "Để tăng cường nghiên cứu, giảng dạy và quảng bá về triết lý kinh doanh cần tiến hành theo bước chính nào?",
                "opts": [
                  "Tìm hiểu triết lý kinh doanh của nước ngoài, nghiên cứu về thực trạng của triết lý kinh doanh trong các doanh nghiệp nước ta hiện nay",
                  "Tìm hiểu triết lý kinh doanh của nước ngoài, nghiên cứu triết lý kinh doanh truyền thống của dân tộc trong lịch sử, nghiên cứu về thực trạng của triết lý kinh doanh trong các doanh nghiệp nước ta hiện nay",
                  "Nghiên cứu triết lý kinh doanh truyền thống của dân tộc trong lịch sử, nghiên cứu về thực trạng của triết lý kinh doanh trong các doanh nghiệp nước ta hiện nay",
                  "Tìm hiểu triết lý kinh doanh của nước ngoài, nghiên cứu triết lý kinh doanh truyền thống của dân tộc trong lịch sử"
                ],
                "ans": 1,
                "exp": "Cần kết hợp đồng bộ 3 hướng: tiếp thu kinh nghiệm quốc tế, kế thừa truyền thống dân tộc trong lịch sử và bám sát thực trạng doanh nghiệp Việt Nam hiện nay."
              },
              {
                "q": "Những tư tưởng triết học phản ánh thực tiễn kinh doanh thông qua con đường trải nghiệm, suy ngẫm, khái quát hóa của các chủ thể kinh doanh và chỉ dẫn cho hoạt động kinh doanh. Được gọi là",
                "opts": [
                  "Triết lý",
                  "Triết học",
                  "Triết lý doanh nghiệp",
                  "Triết lý kinh doanh"
                ],
                "ans": 3,
                "exp": "Đây là định nghĩa chuẩn của Triết lý kinh doanh: tư tưởng triết học đúc kết từ trải nghiệm thực tiễn nhằm định hướng cho toàn bộ hành vi kinh doanh."
              },
              {
                "q": "Triết lý kinh doanh thời kỳ đổi mới của các doanh nghiệp có vốn đầu tư nước ngoài được biểu hiện như thế nào?",
                "opts": [
                  "Chưa được trình bày rõ ràng với đầy đủ các chức năng, giá trị",
                  "Chỉ dừng lại ở câu khẩu hiệu với mục đích quảng cáo",
                  "Không có điều kiện tồn tại và phát huy tác dụng",
                  "Như là một công cụ quản lý chiến lược, là hạt nhân của văn hóa doanh nghiệp, là phương tiện giáo dục nhân viên"
                ],
                "ans": 3,
                "exp": "Hầu hết các công ty nước ngoài đều mang vào Việt Nam và sử dụng triết lý kinh doanh của họ như một công cụ quản lý chiến lược, như hạt nhân của văn hóa doanh nghiệp và là phương tiện giáo dục tất cả các thành viên trong công ty. Họ coi triết lý kinh doanh như là một công cụ quản lý chiến lược, là hạt nhân của văn hóa doanh nghiệp, là phương tiện giáo dục nhân viên"
              },
              {
                "q": "Sứ mệnh của doanh nghiệp thường được cụ thể hoá bằng các mục tiêu chính, có tính chiến lược của nó? Được gọi là",
                "opts": [
                  "Hệ thống mục tiêu của doanh nghiệp",
                  "Sứ mệnh của doanh nghiệp",
                  "Hệ thống giá trị",
                  "Phương thức hành động"
                ],
                "ans": 0,
                "exp": "Sứ mệnh của doanh nghiệp thường được cụ thể hoá bằng các mục tiêu chính, có tính chiến lược của nó. Các mục tiêu là những điểm cuối của nhiệm vụ của doanh nghiệp; mang tính cụ thể và khả thi cần thực hiện thông qua các hoạt động của doanh nghiệp"
              },
              {
                "q": "Muốn phát huy sức mạnh của triết lý kinh doanh trong xã hội nước ta hiện nay cần thực hiện biện pháp gì?",
                "opts": [
                  "Nghiên cứu triết lý kinh doanh truyền thống của dân tộc trong lịch sử",
                  "Tìm hiểu triết lý kinh doanh của nước ngoài",
                  "Nghiên cứu về thực trạng của triết lý kinh doanh trong các doanh nghiệp nước ta hiện nay",
                  "Chính phủ khuyến khích, tôn vinh các doanh nhân, doanh nghiệp kinh doanh có văn hóa"
                ],
                "ans": 3,
                "exp": "Một trong những biện pháp phát huy sức mạnh của triết lý kinh doanh trong xã hội nước ta hiện nay cần thực hiện là chính phủ khuyến khích, tôn vinh các doanh nhân, doanh nghiệp kinh doanh có văn hóa."
              },
              {
                "q": "Trong xã hội thực dân phong kiến, tầng lớp doanh nhân được chia thành?",
                "opts": [
                  "Trọng nông, ức thương",
                  "Sản xuất nhỏ và lạc hậu",
                  "Tư sản tự tiêu",
                  "Tư sản mại bản và tư sản dân tộc"
                ],
                "ans": 3,
                "exp": "Trong xã hội thực dân phong kiến ở Việt Nam, tầng lớp doanh nhân (tư sản) được phân hóa thành hai bộ phận: tư sản mại bản và tư sản dân tộc."
              }
            ]
          },
          "chuong-3": {
            "title": "Chương 3: Đạo đức kinh doanh (24 câu)",
            "questions": [
              {
                "q": "Quan niệm “trọng nông, ức thương” của nho giáo là triết lý được rút ra từ thời kỳ nào?",
                "opts": [
                  "Thời kỳ thực dân phong kiến",
                  "Thời kỳ dựng nước đến khi bị Pháp xâm lược",
                  "Thời kỳ đổi mới từ 1986 đến nay",
                  "Thời kỳ kháng chiến chống Mỹ và theo cơ chế quan liêu bao cấp"
                ],
                "ans": 1,
                "exp": "Tư tưởng Nho giáo 'trọng nông ức thương' chi phối toàn bộ xã hội phong kiến Việt Nam từ thời kỳ dựng nước độc lập tự chủ cho đến trước khi thực dân Pháp xâm lược."
              },
              {
                "q": "Triết lý kinh doanh là cơ sở để doanh nghiệp?",
                "opts": [
                  "Tạo ra giá trị cốt lõi",
                  "Giáo dục, phát triển nguồn nhân lực",
                  "Tạo ra phương thức phát triển bền vững",
                  "Quản lý chiến lược"
                ],
                "ans": 3,
                "exp": "Triết lý kinh doanh là kim chỉ nam, xác định mục tiêu và phương châm hành động, đóng vai trò là cơ sở cốt lõi cho quản trị chiến lược của doanh nghiệp."
              },
              {
                "q": "Là những niềm tin căn bản của những người làm việc trong doanh nghiệp, xác định thái độ của doanh nghiệp với những đối tượng hữu quan như: người sở hữu, những nhà quản trị, đội ngũ những người lao động, khách hàng và các đối tượng khác có liên quan đến hoạt động của doanh nghiệp. Được gọi là",
                "opts": [
                  "Sứ mệnh của doanh nghiệp",
                  "Phương thức hành động",
                  "Hệ thống mục tiêu của doanh nghiệp",
                  "Hệ thống giá trị của doanh nghiệp"
                ],
                "ans": 3,
                "exp": "Hệ thống giá trị của doanh nghiệp bao gồm các chuẩn mực, niềm tin căn bản định hướng thái độ và hành vi ứng xử đối với các bên hữu quan."
              },
              {
                "q": "Vai trò của triết lý doanh nghiệp trong quản lý, phát triển doanh nghiệp là gì?",
                "opts": [
                  "Cốt lõi của văn hóa doanh nghiệp, công cụ định hướng và cơ sở quản lý chiến lược, phương tiện để giáo dục phát triển nguồn nhân lực",
                  "Cốt lõi của văn hóa doanh nghiệp, phương thức phát triển bền vững, công cụ định hướng chiến lược",
                  "Phương thức phát triển bền vững, phương tiện để giáo dục phát triển nguồn nhân lực, cốt lõi của văn hóa doanh nghiệp",
                  "Công cụ định hướng và cơ sở quản lý chiến lược, phương thức phát triển bền vững, phương tiện để giáo dục phát triển nguồn nhân lực"
                ],
                "ans": 0,
                "exp": "Ba vai trò cơ bản của triết lý doanh nghiệp: (1) Cốt lõi của VHDN, (2) Công cụ định hướng và cơ sở quản lý chiến lược, (3) Phương tiện giáo dục, phát triển nguồn nhân lực."
              },
              {
                "q": "Điều kiện cơ bản cho sự ra đời của triết lý doanh nghiệp là gì?",
                "opts": [
                  "Cơ chế pháp luật, thời gian hoạt động, bản lĩnh và năng lực của người lãnh đạo",
                  "Cơ chế pháp luật; bản lĩnh và năng lực của người lãnh đạo, năng lực lập kế hoạch, năng lực tìm và sử dụng nhân tài",
                  "Thời gian hoạt động, sự chấp nhận tự giác của đội ngũ cán bộ, năng lực tiếp thụ và năng lực tiêu thụ, triết học và phong thái kinh doanh",
                  "Cơ chế pháp luật, thời gian hoạt động, bản lĩnh và năng lực của người lãnh đạo, sự chấp nhận tự giác của đội ngũ cán bộ"
                ],
                "ans": 3,
                "exp": "Bốn điều kiện cơ bản gồm: thời gian hoạt động đủ dài, bản lĩnh và năng lực của lãnh đạo, sự đồng thuận tự giác của nhân viên và hành lang pháp lý phù hợp."
              },
              {
                "q": "Là một bản tuyên bố lý do tồn tại của doanh nghiệp, còn gọi là quan điểm, tôn chỉ, nguyên tắc, mục đích kinh doanh của doanh nghiệp. Được gọi là",
                "opts": [
                  "Hệ thống mục tiêu của doanh nghiệp",
                  "Sứ mệnh của doanh nghiệp",
                  "Hệ thống giá trị",
                  "Phương thức hành động"
                ],
                "ans": 1,
                "exp": "Sứ mệnh (Mission) tuyên bố rõ lý do tồn tại, mục đích và tôn chỉ hoạt động cơ bản nhất của doanh nghiệp đối với xã hội."
              },
              {
                "q": "Khía cạnh nào là cơ sở cho các hoạt động của doanh nghiệp trong trách nhiệm xã hội?",
                "opts": [
                  "Khía cạnh pháp lý",
                  "Khía cạnh đạo đức",
                  "Khía cạnh kinh tế",
                  "Khía cạnh nhân văn"
                ],
                "ans": 2,
                "exp": "Theo mô hình kim tự tháp CSR của Carroll, trách nhiệm kinh tế (tạo ra lợi nhuận, cung cấp hàng hóa) là nền móng cơ sở cho mọi hoạt động trách nhiệm khác."
              },
              {
                "q": "Trong hoạt động tuyển dụng và bổ nhiệm nhân sự, sẽ xuất hiện một vấn đề đạo đức khá nan giải, đó là gì?",
                "opts": [
                  "Tôn trọng quyền riêng tư các nhân",
                  "Không đãi ngộ xứng đáng với công sức đóng góp của người lao động",
                  "Quyền lợi của người lao động",
                  "Tình trạng phân biệt đối xử"
                ],
                "ans": 3,
                "exp": "Vấn đề đạo đức nan giải và phổ biến nhất trong tuyển dụng và đề bạt là nạn phân biệt đối xử theo giới tính, vùng miền, độ tuổi hoặc các mối quan hệ thân quen."
              },
              {
                "q": "Khi xác định động cơ (trong phân tích vấn đề đạo đức), cần xác định các câu hỏi nào?",
                "opts": [
                  "Động cơ là gì? Vì sao động cơ là yếu tố khó lần ra manh mối nhất? Động cơ của doanh nghiệp mang tính vị kỷ hay tính vị tha?",
                  "Động cơ là gì? Động cơ của doanh nghiệp mang tính vị kỷ hay tính vị tha?",
                  "Doanh nghiệp che đậy hay tỏ lộ động cơ của mình? Động cơ của doanh nghiệp mang tính vị kỷ hay tính vị tha? Định hướng giá trị của doanh nghiệp là gì?",
                  "Động cơ là gì? Tại sao? Vì lý do gì?"
                ],
                "ans": 0,
                "exp": "Khi phân tích động cơ hành vi đạo đức, cần trả lời rõ: bản chất động cơ là gì, vì sao nó khó phát hiện và động cơ đó vì lợi ích riêng (vị kỷ) hay vì cộng đồng (vị tha)."
              },
              {
                "q": "Người chủ công ty và người lao động như thế nào về quyền sở hữu những bí mật thương mại",
                "opts": [
                  "Cả hai đồng sở hữu nhưng chủ công ty có quyền hạn gấp 10 lần",
                  "Người lao động có quyền sở hữu vì họ trực tiếp tạo ra nó",
                  "Chủ công ty là người có quyền sở hữu vì họ bỏ tiền thuê lao động",
                  "Cả hai đồng sở hữu"
                ],
                "ans": 2,
                "exp": "Về mặt pháp lý và quan hệ lao động, bí mật thương mại được tạo ra trong quá trình làm việc thuộc quyền sở hữu của doanh nghiệp/người chủ đã đầu tư chi phí và cơ sở vật chất."
              },
              {
                "q": "Đạo đức đang trở thành một bộ phận trong các kế hoạch chiến lược của các doanh nghiệp vì?",
                "opts": [
                  "Là chương trình do chính phủ yêu cầu",
                  "Là chương trình cổ đông bắt buộc",
                  "Là chương trình do nhân viên yêu cầu",
                  "Là chương trình do nhân dân bắt buộc"
                ],
                "ans": 2,
                "exp": "Đạo đức kinh doanh gắn liền với sự gắn bó và đòi hỏi của lực lượng lao động (nhân viên yêu cầu một môi trường làm việc công bằng, minh bạch, nhân văn)."
              },
              {
                "q": "Trong một môi trường làm việc, các nhân viên có thể mong muốn được các đồng nghiệp và cấp trên đối xử với mình ra sao?",
                "opts": [
                  "Sự cảm thông và dễ dãi",
                  "Sự tin cậy tuyệt đối",
                  "Sự quan tâm và tôn trọng",
                  "Sự thể hiện tình cảm thuần túy"
                ],
                "ans": 2,
                "exp": "Nhu cầu cơ bản nhất trong quan hệ lao động lành mạnh là sự quan tâm đúng mức và tôn trọng nhân phẩm, năng lực của người lao động."
              },
              {
                "q": "Đạo đức khác pháp luật là ở chỗ nào?",
                "opts": [
                  "Ảnh hưởng và phạm vi điều chỉnh hẹp hơn pháp luật",
                  "Chuẩn mực đạo đức được ghi thành văn bản",
                  "Mang tính tự nguyện.",
                  "Có sự can thiệp của nhà nước"
                ],
                "ans": 2,
                "exp": "Pháp luật mang tính cưỡng chế và bắt buộc bằng quyền lực nhà nước, trong khi đạo đức được thực hiện dựa trên sự tự nguyện, lương tâm và dư luận xã hội."
              },
              {
                "q": "Các hành vi, vi phạm đạo đức kinh doanh ảnh hưởng như thế nào đến khách hàng?",
                "opts": [
                  "Tăng sự trung thành của khách hàng",
                  "Giảm than phiền của khách hàng",
                  "Tăng sự tin cậy của khách hàng",
                  "Giảm sự trung thành của khách hàng"
                ],
                "ans": 3,
                "exp": "Vi phạm đạo đức (lừa dối, gian lận, hàng kém chất lượng) làm xói mòn lòng tin và giảm sút nghiêm trọng sự trung thành của khách hàng."
              },
              {
                "q": "Trong khía cạnh kinh tế, khi doanh nghiệp thực hiện trách nhiệm xã hội, cần quan tâm đến đối tượng nào?",
                "opts": [
                  "Chủ sở hữu, các bên liên đới khác",
                  "Người tiêu dùng, chủ sở hữu",
                  "Người lao động, người tiêu dùng, chủ sở hữu, các bên liên đới khác",
                  "Người lao động, người tiêu dùng, chủ sở hữu"
                ],
                "ans": 2,
                "exp": "Trách nhiệm kinh tế đòi hỏi doanh nghiệp phải tạo ra lợi ích cân bằng cho tất cả các bên: bảo toàn vốn cho chủ sở hữu, trả lương cho lao động, sản phẩm tốt cho người tiêu dùng và các đối tác liên quan."
              },
              {
                "q": "Hành vi nào sau đây là hành vi vi phạm đạo đức của doanh nghiệp?",
                "opts": [
                  "Trốn tránh nghĩa vụ đóng thuế",
                  "Kinh doanh không hợp pháp",
                  "Làm hàng nhái hàng giả, hàng kém chất lượng",
                  "Sa thải người sai pháp luật"
                ],
                "ans": 2,
                "exp": "Sản xuất hàng giả, nhái, kém chất lượng là biểu hiện điển hình của kinh doanh phi đạo đức, trực tiếp xâm hại quyền lợi và sức khỏe người tiêu dùng (các hành vi trốn thuế, sa thải sai luật nghiêng về vi phạm pháp luật hình sự/dân sự)."
              },
              {
                "q": "Phát biểu nào sau đây là đúng khi nói về tháp trách nhiệm xã hội, theo thứ tự từ thấp tới cao?",
                "opts": [
                  "Nghĩa vụ kinh tế, nghĩa vụ đạo đức, nghĩa vụ pháp lý, nghĩa vụ nhân văn.",
                  "Nghĩa vụ kinh tế, nghĩa vụ pháp lý, nghĩa vụ nhân văn, nghĩa vụ đaọ đức.",
                  "Nghĩa vụ pháp lý, nghĩa vụ kinh tế, nghĩa vụ nhân văn, nghĩa vụ đạo đức.",
                  "Nghĩa vụ kinh tế, nghĩa vụ pháp lý, nghĩa vụ đạo đức, nghĩa vụ nhân văn."
                ],
                "ans": 3,
                "exp": "Theo tháp Carroll, thứ tự từ nền tảng lên đỉnh tháp là: Kinh tế (phải làm) -> Pháp lý (bắt buộc làm) -> Đạo đức (nên làm) -> Nhân văn / Từ thiện (mong muốn làm)."
              },
              {
                "q": "Đạo đức là tập hợp các nguyên tắc, quy tắc, chuẩn mực xã hội, nhằm………, đánh giá hành vi của con người đối với bản than và trong quan hệ với người khác, xã hội. Điền vào chỗ trống?",
                "opts": [
                  "Điều khiển",
                  "Điều chỉnh",
                  "Điều tra",
                  "Điều hành"
                ],
                "ans": 1,
                "exp": "Theo khái niệm đạo đức là tập hợp các nguyên tắc, quy tắc, chuẩn mực xã hội, nhằm………, đánh giá hành vi của con người đối với bản than và trong quan hệ với người khác, xã hội."
              },
              {
                "q": "Một môi trường đạo đức vững mạnh thường hướng đến gì?",
                "opts": [
                  "Doanh nghiệp",
                  "Lợi ích của cá nhân",
                  "Lợi ích cuả khách hàng",
                  "Thị trường"
                ],
                "ans": 2,
                "exp": "Một môi trường đạo đức vững mạnh thường hướng đến lợi ích của khách hàng. Làm hài lòng khách hàng, mới phát triển bền vững được"
              },
              {
                "q": "Câu nào sau đây không phải là nghĩa vụ pháp lý trong trách nhiệm xã hội của doanh nghiệp?",
                "opts": [
                  "Bảo vệ môi trường",
                  "Điều tiết cạnh tranh",
                  "An toàn và chất lượng",
                  "Bảo vệ người tiêu dùng"
                ],
                "ans": 2,
                "exp": "An toàn và chất lượng là nghĩa vụ kinh tế của doanh nghiệp trong trách nhiệm xã hội"
              },
              {
                "q": "Khi các doanh nghiệp đưa sản phẩm không an toàn đến khách hàng sẽ dẫn đến điều gì?",
                "opts": [
                  "Ảnh hưởng đến sức khỏe, tính mạng người tiêu dùng, và doanh nghiệp chịu ảnh hưởng của các quan hệ khác",
                  "Khách hàng sẽ không tin tưởng và không sử dụng sản phẩm của doanh nghiệp đó",
                  "Doanh nghiệp đó bị báo chí phê phán",
                  "Doanh nghiệp đó bị phá sản"
                ],
                "ans": 0,
                "exp": "Khi các doanh nghiệp đưa sản phẩm không an toàn đến khách hàng sẽ dẫn đến ảnh hưởng đến sức khỏe, tính mạng người tiêu dùng, và doanh nghiệp chịu ảnh hưởng của các quan hệ khác. Doanh nghiệp vi phạm đạo đức kinh doanh không thực hiện trách nhiệm xã hội"
              },
              {
                "q": "Đạo đức kinh doanh và trách nhiệm xã hội giống hay khác nhau? Có mối quan hệ nào không?",
                "opts": [
                  "Khác nhau, có mối quan hệ chặt chẽ",
                  "Giống nhau, không có quan hệ gì",
                  "Khác nhau, không có mối quan hệ",
                  "Gần giống nhau, có quan hệ chặt chẽ"
                ],
                "ans": 0,
                "exp": "Đạo đức kinh doanh và trách nhiệm xã hội là hai khái niệm khác nhau nhưng có mối quan hệ chặt chẽ với nhau (đạo đức kinh doanh là nền tảng bên trong thúc đẩy thực hiện trách nhiệm xã hội)."
              },
              {
                "q": "Biện pháp marketing dụ dỗ người tiêu dùng mua những thứ mà lúc đầu họ không muốn mua là biện pháp phi đạo đức gì?",
                "opts": [
                  "Bán phá giá",
                  "Phóng đại thổi phồng sản phẩm",
                  "Lôi kéo",
                  "Bán hàng lừa gạt"
                ],
                "ans": 2,
                "exp": "Lôi kéo là hành vi marketing phi đạo đức nhằm dụ dỗ, thúc ép người tiêu dùng mua những sản phẩm mà ban đầu họ không có nhu cầu hoặc không muốn mua."
              },
              {
                "q": "Cạnh tranh lành mạnh được hiểu như thế nào?",
                "opts": [
                  "Tôn trọng đối thủ và thực hiện đúng pháp luật",
                  "Thực hiện điều pháp luật không cấm, có đạo đức kinh doanh và tôn trọng đối thủ.",
                  "Thực hiện đúng pháp luật",
                  "Tôn trọng đối thủ và thực hiện những điều pháp luật không cấm"
                ],
                "ans": 1,
                "exp": "Cạnh tranh lành mạnh là cạnh tranh trong khuôn khổ những điều pháp luật không cấm, tuân thủ đạo đức kinh doanh và tôn trọng đối thủ cạnh tranh."
              }
            ]
          },
          "chuong-4": {
            "title": "Chương 4: Văn hóa doanh nghiệp (22 câu)",
            "questions": [
              {
                "q": "Tiêu chí thể hiện sự phân cấp quyền lực ở mức độ thấp?",
                "opts": [
                  "Tập trung hóa cao",
                  "Lao động chân tay được đánh giá ngang bằng với lao động trí óc",
                  "Mức độ phân cấp quyền lực lớn",
                  "Có nhiều cấp lãnh đạo"
                ],
                "ans": 1,
                "exp": "Nền văn hoá nào cũng có sự phân cấp quyền lực bởi thực tế là các cá nhân trong một xã hội không thể giống nhau hoàn toàn về thể chất, trí tuệ và năng lực. Tuy nhiên, mức độ chấp nhận sự phân chia không cân bằng về quyền lực của các thành viên trong những nền văn hoá khác nhau lại không giống nhau. Một trong những tiêu chí thể hiện sự phân cấp quyền lực ở mức độ thấp là lao động chân tay được đánh giá ngang bằng với lao động trí óc."
              },
              {
                "q": "Văn hoá doanh nghiệp là một hệ thống các giá trị, các chuẩn mực, các quan niệm và hành vi của …….. chi phối hoạt động của mọi thành viên trong doanh nghiệp và tạo nên bản sắc kinh doanh riêng của doanh nghiệp. Điền vào chỗ trống từ thích hợp?",
                "opts": [
                  "Doanh nghiệp",
                  "Tổ chức quần chúng",
                  "Đơn vị vũ trang",
                  "Tổ chức chính trị"
                ],
                "ans": 0,
                "exp": "Theo khái niệm văn hóa doanh nghiệp là một hệ thống các giá trị, các chuẩn mực, các quan niệm và hành vi của doanh nghiệp, chi phối hoạt động của mọi thành viên trong doanh nghiệp và tạo nên bản sắc kinh doanh riêng của doanh nghiệp"
              },
              {
                "q": "Cấp độ thứ nhất của văn hóa doanh nghiệp là",
                "opts": [
                  "Những giá trị tinh thần trong doanh nghiệp",
                  "Những quan niệm chung",
                  "Những giá trị được chấp nhận",
                  "Những quá trình và cấu trúc hữu hình của doanh nghiệp"
                ],
                "ans": 3,
                "exp": "Những quá trình và cấu trúc hữu hình của doanh nghiệp thuộc cấp độ thứ nhất là các quá trình và cấu trúc hữu hình còn cấp độ thứ 2 là những giá trị được tuyên bố/chấp nhận; cấp dộ thứ 3 là những quan niệm chung"
              },
              {
                "q": "Sự đối lập giữa chủ nghĩa cá nhân và chủ nghĩa tập thể là yếu tố ảnh hưởng đến sự hình thành văn hóa doanh nghiệp thuốc về?",
                "opts": [
                  "Những giá trị văn hóa học hỏi được",
                  "Nhà lãnh đạo",
                  "Sáng lập viên",
                  "Văn hóa dân tộc"
                ],
                "ans": 3,
                "exp": "Sự đối lập giữa chủ nghĩa cá nhân và chủ nghĩa tập thể là yếu tố ảnh hưởng đến sự hình thành văn hóa doanh nghiệp thuốc về văn hóa dân tộc"
              },
              {
                "q": "Cơ cấu thay đổi văn hóa doanh nghiệp có thể là",
                "opts": [
                  "Xuất hiện động lực thay đổi, tái cơ cấu một cách thận trọng, tùy theo thực tế",
                  "Xuất hiện động lực thay đổi, tùy theo thực tế, củng cố những thay đổi",
                  "Xuất hiện động lực thay đổi, tái cơ cấu một cách thận trọng, củng cố sự thay đổi",
                  "Tái cơ cấu một cách thận trọng, xuất hiện động lực thay đổi, tùy theo thực tế"
                ],
                "ans": 2,
                "exp": "Theo Edgar H.Schein- Giáo sư danh dự về khoa học quản trị tại đại học MIT, Cơ cấu thay đổi văn hóa doanh nghiệp có thể là xuất hiện động lực thay đổi, tái cơ cấu một cách thận trọng, củng cố sự thay đổi"
              },
              {
                "q": "Đâu là yếu tố thuộc cấp độ thứ ba của văn hóa doanh nghiệp?",
                "opts": [
                  "Tình cảm có tính vô thức trong doanh nghiệp",
                  "Kiến trúc doanh nghiệp",
                  "Cơ cấu tổ chức các phòng ban của doanh nghiệp",
                  "Triết lý kinh doanh"
                ],
                "ans": 0,
                "exp": "Tình cảm có tính vô thức trong doanh nghiệp thuộc cấp độ thứ ba của văn hóa doanh nghiệp là những quan niệm chung"
              },
              {
                "q": "Cấp độ văn hóa nào của văn hóa doanh nghiệp khó bị thay đổi?",
                "opts": [
                  "Cấp độ thứ nhất",
                  "Cấp độ thứ tư",
                  "Cấp độ thứ ba",
                  "Cấp độ thứ hai"
                ],
                "ans": 2,
                "exp": "Trong 3 cấp độ của văn hoá doanh nghiệp thì cấp độ thứ 3 khó nhận ra và khó vị thay đổi bởi chúng nằm sâu từ bên trong và cần thời gian tiếp xúc để có thể nắm được. Mức độ đề cao vai trò cá nhân hay vai trò cộng đồng trong văn hóa các dân tộc rất khác nhau"
              },
              {
                "q": "Đặc tính cơ bản của mô hình văn hóa nguyên tắc bao gồm?",
                "opts": [
                  "Các quyết định đưa ra trên cơ sở quy trình và hệ thống",
                  "Không thăng tiến nếu tuân thủ các nguyên tắc",
                  "Dựa vào nhóm làm việc",
                  "Quản lý dựa vào các nhóm người hơn là dựa vào phẩm chất cá nhân"
                ],
                "ans": 0,
                "exp": "Mô hình văn hoá nguyên tắc. Đây là loại hình văn hoá doanh nghiệp dựa trên những nguyên tắc và quy định. Quyền lực trong doanh nghiệp đi từ những vị trí mà người lãnh đạo đang đảm nhiệm và áp dụng một cách công bằng các nguyên tắc và qui định. Vai trò và trách nhiệm của các thành viên từ cấp lãnh đạo cho đến nhân viên được xác định một cách rõ ràng. Việc thực thi được xem xét dưới góc độ của từng người làm việc có hiệu quả ra sao trong phạm vi các hệ thống và quy trình đó"
              },
              {
                "q": "Đâu là yếu tố thuộc cấp độ thứ nhất của văn hóa doanh nghiệp?",
                "opts": [
                  "Mục tiêu kinh doanh",
                  "Chiến lược kinh doanh",
                  "Triết lý kinh doanh",
                  "Kiến trúc doanh nghiệp"
                ],
                "ans": 3,
                "exp": "Kiến trúc doanh nghiệp thuộc cấp độ thứ nhất là các quá trình và cấu trúc hữu hình còn cấp độ thứ 2 là những giá trị được tuyên bố/chấp nhận; cấp dộ thứ 3 là những quan niệm chung"
              },
              {
                "q": "Đâu là yếu tố thuộc cấp độ thứ hai của văn hóa doanh nghiệp?",
                "opts": [
                  "Kiến trúc doanh nghiệp",
                  "Các văn bản quy định nguyên tắc hoạt động của doanh nghiệp",
                  "Cơ cấu tổ chức các phòng ban của doanh nghiệp",
                  "Mục tiêu kinh doanh"
                ],
                "ans": 3,
                "exp": "Mục tiêu kinh doanh thuộc cấp độ thứ 2 của văn hóa doanh nghiệp là những giá trị được tuyên bố/chấp nhận"
              },
              {
                "q": "Nhà lãnh đạo là người hình thành nên?",
                "opts": [
                  "Hệ thống giá trị, niềm tin",
                  "Hệ thống giá trị, niềm tin, quan niệm chung",
                  "Niềm tin, quan niệm chung",
                  "Hệ thống giá trị, quan niệm chung"
                ],
                "ans": 1,
                "exp": "Nhà lãnh đạo không chỉ là người quyết định cơ cấu tổ chức và công nghệ của doanh nghiệp, mà còn là người sáng tạo ra các biểu tượng, các ý thức hệ, ngôn ngữ, niềm tin, nghi lễ và huyền thoại... của doanh nghiệp. Qua quá trình xây dựng và quản lý doanh nghiệp, hệ tư tưởng và tính cách của nhà lãnh đạo sẽ được phản chiếu lên văn hoá doanh nghiệp"
              },
              {
                "q": "Đâu là yếu tố thuộc cấp độ thứ hai của văn hóa doanh nghiệp?",
                "opts": [
                  "Kiến trúc doanh nghiệp",
                  "Cơ cấu tổ chức các phòng ban của doanh nghiệp",
                  "Các văn bản quy định nguyên tắc hoạt động của doanh nghiệp",
                  "Triết lý kinh doanh"
                ],
                "ans": 3,
                "exp": "Triết lý kinh doanh thuộc cấp độ thứ 2 của văn hóa doanh nghiệp là những giá trị được tuyên bố/chấp nhận"
              },
              {
                "q": "Cấp độ thứ ba của văn hóa doanh nghiệp?",
                "opts": [
                  "Những quá trình hoạt động của doanh nghiệp",
                  "Niềm tin, nhận thức, suy nghĩ và tình cảm có tính cô thức, mặc nhiệm được công nhận",
                  "Những giá trị được tuyên bố trong doanh nghiệp",
                  "Máy móc, thiết bị"
                ],
                "ans": 1,
                "exp": "Niềm tin, nhận thức, suy nghĩ và tình cảm có tính cô thức, mặc nhiệm được công nhận thuộc cấp độ thứ ba của văn hóa doanh nghiệp là những quan niệm chung"
              },
              {
                "q": "Cấp độ văn hóa nào của văn hóa doanh nghiệp dễ dàng bị thay đổi?",
                "opts": [
                  "Cấp độ thứ hai",
                  "Cấp độ thứ nhất",
                  "Cấp độ thứ ba",
                  "Cấp độ thứ tư"
                ],
                "ans": 1,
                "exp": "Cấp độ văn hoá thứ nhất dễ thay đổi và ít khi thể hiện được những giá trị thực sự trong văn hóa doanh nghiệp. Đó là những biểu trưng trực quan giúp con người dễ dàng nhìn thấy, nghe thấy, sờ thấy các giá trị và triết lý cần được tôn trọng, cấp độ này ta dễ dàng quan sát được ngay từ lần gặp đầu tiên đối với doanh nghiệp"
              },
              {
                "q": "Có bao nhiêu cấp độ văn hóa doanh nghiệp?",
                "opts": [
                  "2 cấp",
                  "3 cấp",
                  "1 cấp",
                  "4 cấp"
                ],
                "ans": 1,
                "exp": "Có 3 cấp độ văn hóa doanh nghiệp. Câp độ thứ nhất là các quá trình và cấu trúc hữu hình; cấp độ thứ 2 là những giá trị được tuyên bố/chấp nhận; cấp dộ thứ 3 là những quan niệm chung"
              },
              {
                "q": "Đâu không phải là tiêu chí khi xem xét sự đối lập giữa chủ nghĩa cá nhân và chủ nghĩa tập thể ở mức độ thấp?",
                "opts": [
                  "Công ty giống như gia đình",
                  "Công ty bảo vệ lợi ích của nhân viên",
                  "Nhân viên bảo vệ lợi ích riêng của họ",
                  "Các thông lệ được xây dựng dựa trên lòng trung thành, ý thức nghĩa vụ và sự tham gia theo nhóm"
                ],
                "ans": 2,
                "exp": "Nền văn hoá coi trọng chủ nghĩa tập thể quan niệm con người theo quan hệ huyết thống hay nghề nghiệp thuộc về một tổ chức có liên kết chặt chẽ với nhau, trong đó tổ chức chăm lo cho lợi ích của các cá nhân, còn các cá nhân phải hành động và ứng xử theo lợi ích của tổ chức."
              },
              {
                "q": "Đâu là yếu tố thuộc cấp độ thứ ba của văn hóa doanh nghiệp?",
                "opts": [
                  "Kiến trúc doanh nghiệp",
                  "Cơ cấu tổ chức các phòng ban của doanh nghiệp",
                  "Chiến lược kinh doanh",
                  "Niềm tin trong doanh nghiệp"
                ],
                "ans": 3,
                "exp": "Niềm tin trong doanh nghiệp thuộc cấp độ thứ ba của văn hóa doanh nghiệp là những quan niệm chung"
              },
              {
                "q": "Các giá trị được tuyên bố (chiến lược, mục tiêu, triết lý của doanh nghiệp) thuộc cấp độ nào của văn hóa doanh nghiệp?",
                "opts": [
                  "Cấp độ thứ hai",
                  "Cấp độ thứ ba",
                  "Cấp độ thứ nhất",
                  "Cấp độ thứ tư"
                ],
                "ans": 0,
                "exp": "Cấp độ thứ hai: Những giá trị được tuyên bố/chấp nhận. Những giá trị được tuyên bố/ chấp nhận là: bao gồm các giá trị cốt lõi, bộ quy tắc, quy định, chiến lược và mục tiêu riêng chính là kim chỉ nam cho hoạt động của toàn bộ nhân viên. Các nội dung này sẽ được công bố rộng rãi. Đây cũng chính là những giá trị được tuyên bố, chấp nhận của văn hóa doanh nghiệp"
              },
              {
                "q": "Đâu không phải là tiêu chí khi xem xét sự đối lập giữa chủ nghĩa cá nhân và chủ nghĩa tập thể ở mức độ cao là",
                "opts": [
                  "Công ty ít mang tính gia đình",
                  "Công ty bảo vệ lợi ích của nhân viên",
                  "Nhân viên bảo vệ lợi ích riêng của họ",
                  "Các thông lệ được xây dựng để khuyến khích sự sáng tạo cá nhân"
                ],
                "ans": 1,
                "exp": "Mức độ chủ nghĩa cá nhân cao thể hiện ở việc công ty ít mang tính gia đình, nhân viên tự bảo vệ lợi ích riêng và khuyến khích sáng tạo cá nhân. Việc 'công ty bảo vệ lợi ích của nhân viên' là đặc trưng của chủ nghĩa tập thể (mức độ thấp)."
              },
              {
                "q": "Quá trình hình thành văn hóa doanh nghiệp trải qua mấy giai đoạn?",
                "opts": [
                  "4 giai đoạn",
                  "3 giai đoạn",
                  "1 giai đoạn",
                  "2 giai đoạn"
                ],
                "ans": 1,
                "exp": "Quá trình hình thành và phát triển văn hóa doanh nghiệp trải qua 3 giai đoạn: giai đoạn non trẻ (hình thành), giai đoạn giữa (phát triển/chuyển giao) và giai đoạn chín muồi & nguy cơ suy thoái."
              },
              {
                "q": "Sáng lập viên là",
                "opts": [
                  "Người quyết định việc hình thành văn hóa doanh nghiệp",
                  "Người phá vỡ văn hóa doanh nghiệp",
                  "Người thay đổi văn hóa doanh nghiệp",
                  "Người cải tiến văn hóa doanh nghiệp"
                ],
                "ans": 0,
                "exp": "Sáng lập viên là người khởi xướng tầm nhìn, giá trị cốt lõi và quyết định việc hình thành nền tảng văn hóa doanh nghiệp ngay từ đầu."
              },
              {
                "q": "Giai đoạn giữa hình thành văn hóa doanh nghiệp phụ thuộc hoàn toàn vào?",
                "opts": [
                  "Nhà lãnh đạo kế cận",
                  "Học hỏi nền văn hóa khác",
                  "Nhà sáng lập",
                  "Văn hóa dân tộc"
                ],
                "ans": 0,
                "exp": "Nếu giai đoạn non trẻ phụ thuộc vào nhà sáng lập, thì ở giai đoạn giữa (chuyển giao thế hệ quản trị), việc duy trì hay thay đổi văn hóa doanh nghiệp phụ thuộc chủ yếu vào nhà lãnh đạo kế cận."
              }
            ]
          },
          "chuong-5": {
            "title": "Chương 5: Văn hóa doanh nhân (16 câu)",
            "questions": [
              {
                "q": "Say mê, yêu thích kinh doanh, sẵn sàng chấp nhận mạo hiểm, có đầu óc kinh doanh là yếu tố thể hiện?",
                "opts": [
                  "Tố chất doanh nhân",
                  "Phong cách doanh nhân",
                  "Năng lực doanh nhân",
                  "Đạo đức doanh nhân"
                ],
                "ans": 0,
                "exp": "Say mê, yêu thích kinh doanh, sẵn sàng chấp nhận mạo hiểm, có đầu óc kinh doanh là yếu tố thể hiện tố chất doanh nhân. Say mê kinh doanh là sở thích đồng thời cũng là hứng thú cao độ đối với hoạt động kinh doanh; là những tâm tư tình cảm kích thích con người tham gia kinh doanh."
              },
              {
                "q": "Đâu là một trong những yếu tố làm nên phong cách doanh nhân?",
                "opts": [
                  "Kết quả công nghiệp",
                  "Tính độc lập, quyết đoán, tự tin",
                  "Tâm lý cá nhân",
                  "Khả năng thích ứng với môi trường, nhạy cảm, linh hoạt, sáng tạo"
                ],
                "ans": 2,
                "exp": "Tâm lý cá nhân là một trong những yếu tố làm nên phong cách doanh nhân. Tâm lý cá nhân, có nghĩa là khuynh hướng xem xét, tiếp cận vấn đề từ trạng thái tâm lý nào. Tâm lý cá nhân là tổng thể những trạng thái tình cảm, nhận thức, ý chí, nguyện vọng của một con người. Nó chịu chi phối sâu sắc bởi năng lực, tố chất về thể chất và tinh thần của con người bởi môi trường giáo dục và văn hoá, ý thức hệ xã hội."
              },
              {
                "q": "Tuân thủ pháp luật thuộc loại tiêu chuẩn nào?",
                "opts": [
                  "Tiêu chuẩn đạo đức",
                  "Tiêu chuẩn về trình độ và năng lực",
                  "Tiêu chuẩn về trách nhiệm xã hội",
                  "Tiêu chuẩn về phong cách"
                ],
                "ans": 0,
                "exp": "Doanh nhân là một con người trong xã hội và trước hết là con người làm kinh doanh, có học thức và phụng sự một sự nghiệp kinh doanh lien quan đến an nguy của một tổ chức và nhiều người khác. Những đức tính tốt của doanh nhân: Một là sự cầu thị, hai là tuân thủ pháp luật, ba là biết tới toàn thể đại cục, bốn là đề cao văn hoá tổ chức"
              },
              {
                "q": "Có nhu cầu về sự thành đạt là yếu tố thể hiện?",
                "opts": [
                  "Tố chất doanh nhân",
                  "Phong cách daonh nhân",
                  "Đạo đức doanh nhân",
                  "Năng lực doanh nhân"
                ],
                "ans": 0,
                "exp": "Có nhu cầu về sự thành đạt là yếu tố thể hiện tố chất doanh nhân. Trong hoạt động kinh doanh luôn chưa đựng những kích thích và thách thức, do vậy khả năng thành công là rất nhiều nhưng những rủi ro cũng rất lớn. Trên thị trường các thông tin về cá nhân, khách hàng, đối thủ cạnh tranh, các mặt hàng thay thế luôn luôn biến động. Sự biến động này có tác dụng kích thích những doanh nhân có nhiều ham muốn chinh phục trong những lĩnh vực mới và chứng tỏ khả năng của mình."
              },
              {
                "q": "Trình độ chuyên môn là yếu tố thể hiện?",
                "opts": [
                  "Tố chất doanh nhân",
                  "Phong cách doanh nhân",
                  "Trình độ quản lý kinh doanh",
                  "Năng lực của doanh nhân"
                ],
                "ans": 3,
                "exp": "Trình độ chuyên môn là yếu tố thể hiện năng lực doanh nhân. Là yếu tố quan trọng giúp doanh nhân giải quyết vấn đề trong điều hành công việc, thích ứng và luôn tìm giải pháp hợp lý với những vướng mắc có thể xảy ra, bao gồm bằng cấp, trình độ chuyên môn, kiến thức xã hội, kiến thức kỹ thuật nghiệp vụ, kiến thức ngoại ngữ"
              },
              {
                "q": "Khả năng thích ứng với môi trường, nhạy cảm, linh hoạt, sáng tạo là yếu tố thể hiện?",
                "opts": [
                  "Phong cách doanh nhân",
                  "Tố chất doanh nhân",
                  "Trình độ quản lý kinh doanh",
                  "Năng lực của doanh nhân"
                ],
                "ans": 1,
                "exp": "Khả năng thích ứng với môi trường, nhạy cảm, linh hoạt, sáng tạo là yếu tố thể hiện Tố chất doanh nhân. Đây là khả năng quan sát độ nhạy bén, phản ứng nhanh, khả năng thích nghi với sự thay đổi và tập trung cao độ với sức chịu đựng tốt. Năng lực này là hành trang không thể thiếu của mỗi doanh nhân trong thời đại mới."
              },
              {
                "q": "Đâu không phải là vai trò của doanh nhân đối với sự phát triển kinh tế?",
                "opts": [
                  "Cung cấp sản phẩm dịch vụ",
                  "Tạo công ăn việc làm,",
                  "Tạo phương thức sản xuất mới",
                  "Kìm hãm sự phát triển của các lực lượng sản xuất"
                ],
                "ans": 3,
                "exp": "Doanh nhân là lực lượng chủ yếu làm ra của cải vật chất và giải quyết công ăn việc làm cho xã hội, góp phần tích cực vào quá trình chuyển biến nền kinh tế"
              },
              {
                "q": "Đề cao văn hóa tổ chức là một trong những tiêu chuẩn về?",
                "opts": [
                  "Tiêu chuẩn về trách nhiệm xã hội",
                  "Tiêu chuẩn về phong cách",
                  "Tiêu chuẩn về trình độ năng lực",
                  "Tiêu chuẩn về đạo đức"
                ],
                "ans": 3,
                "exp": "Doanh nhân là một con người trong xã hội và trước hết là con người làm kinh doanh, có học thức và phụng sự một sự nghiệp kinh doanh liên quan đến an nguy của một tổ chức và nhiều người khác. Những đức tính tốt của doanh nhân: Một là sự cầu thị, hai là tuân thủ pháp luật, ba là biết tới toàn thể đại cục, bốn là đề cao văn hoá tổ chức"
              },
              {
                "q": "Trong hệ thống tiêu chuẩn đánh giá văn hóa doanh nhân thì tình cảm không cực đoan thuộc loại tiêu chuẩn nào?",
                "opts": [
                  "Tiêu chuẩn đạo đức",
                  "Tiêu chuẩn về phong cách",
                  "Tiêu chuẩn về trình độ năng lực",
                  "Tiêu chuẩn về sức khỏe"
                ],
                "ans": 3,
                "exp": "Trong hệ thống tiêu chuẩn đánh giá văn hóa doanh nhân thì tình cảm không cực đoan thuộc loại tiêu chuẩn sức khỏe. Con người không phải là một động cơ vĩnh cửu chỉ biết làm việc mà con người có những giai đoạn phát triển cũng như suy thoái về thể trạng sức khoẻ. Khi có một thể trạng tốt, tinh thần minh mẫn có nghĩa là doanh nhân đã có một kho báu vô cùng quý giá mà không có gì có thể thay thế được. Do vậy doanh nhân không nên theo đuổi một tài sản bên ngoài mà phải coi trọng và tăng cường tài sản lớn nhất của mình là sức khoẻ"
              },
              {
                "q": "Năng lực của doanh nhân bao gồm các năng lực cơ bản?",
                "opts": [
                  "Năng lực quản lý, năng lực giao tiếp, năng lực đạo đức",
                  "Trình độ chuyên môn, năng lực lãnh đạo, trình độ quản lý kinh doanh",
                  "Trình độ giao tiếp, trình độ nghiệp vụ, trình độ nhận thức",
                  "Trình độ chuyên môn, trình độ kỹ thuật, năng lực nhận thức"
                ],
                "ans": 1,
                "exp": "Năng lực của doanh nhân bao gồm các năng lực cơ bản là trình độ chuyên môn, năng lực lãnh đạo, trình độ quản lý kinh doanh"
              },
              {
                "q": "Năng lực quan hệ xã hội là yếu tố thể hiện?",
                "opts": [
                  "Năng lực lãnh đạo",
                  "Năng lực của doanh nhân",
                  "Tố chất doanh nhân",
                  "Phong cách doanh nhân"
                ],
                "ans": 2,
                "exp": "Năng lực quan hệ xã hội là yếu tố thể hiện tố chất doanh nhân. Năng lực quan hệ xã hội là khả năng tham gia các quan hệ, khả năng động viên, thấu hiểu nhiều quan điểm khác nhau. Bên cạnh các hoạt động kinh doanh thuần túy, các doanh nhân với tư cách là những người có tiềm lực về vật chất trong xã hội, cần có trách nhiệm đóng góp vào các hoạt động chung"
              },
              {
                "q": "Một doanh nhân khiêm tốn không bao giờ tự đề cao cái tôi họ dễ gần gũi với mọi nười xung quanh và tạo nên không khí cởi mở trong môi trường doanh nghiệp sẽ giúp cho doanh nhân phân tích được sự cực đoan của",
                "opts": [
                  "Chủ nghĩa cá nhân",
                  "Chủ nghĩa Tập thể",
                  "Chủ nghĩa nhóm",
                  "Chủ nghĩa địa phương"
                ],
                "ans": 0,
                "exp": "Một doanh nhân khiêm tốn không bao giờ tự đề cao cái tôi họ dễ gần gũi với mọi người xung quanh và tạo nên không khí cởi mở trong môi trường doanh nghiệp sẽ giúp cho doanh nhân phân tích được sự cực đoan của chủ nghĩa cá nhân là đề cao vai trò cá nhân."
              },
              {
                "q": "Đâu là một trong các yếu tố thể hiện đạo đức doanh nhân?",
                "opts": [
                  "Trình chuyên môn",
                  "Có nhu cầu cao về sự thành đạt",
                  "Tính độc lập, quyết đoán, tự tin",
                  "Nỗ lực vì sự nghiệp chung"
                ],
                "ans": 3,
                "exp": "Nỗ lực vì sự nghiệp chung là một trong các yếu tố thể hiện đạo đức doanh nhân. Đạo đức của doanh nhân còn thể hiện ỏ mức độ nỗ lực làm việc vì sự nghiệp chung toàn thể doanh nghiệp, sử dụng quỹ thời gian, tích cực giải quyết các khó khăn trong và ngoài doanh nghiệp, triệt để thực hiện các mục tiêu"
              },
              {
                "q": "Các bộ phận cấu thành văn hóa doanh nhân, bao gồm?",
                "opts": [
                  "Nhân tố văn hóa, phong cách, đạo đức, kinh tế doanh nhân",
                  "Năng lực, tố chất, phong cách, đạo đức doanh nhân",
                  "Năng lực, chính trị, pháp luật, phong cách",
                  "Nhân tố văn hóa, kinh tế, chính trị, pháp luật"
                ],
                "ans": 1,
                "exp": "Các bộ phận cấu thành văn hóa doanh nhân, bao gồm năng lực, tố chất, phong cách, đạo đức doanh nhân"
              },
              {
                "q": "Trên thế giới doanh nhân được xã hội phương nào đề cao?",
                "opts": [
                  "Phương Nam",
                  "Phương Tây",
                  "Phương Đông",
                  "Phương Bắc"
                ],
                "ans": 1,
                "exp": "Trong lịch sử, xã hội phương Tây sớm coi trọng thương mại và đề cao vai trò của tầng lớp doanh nhân, khác với quan niệm truyền thống 'Sĩ - Nông - Công - Thương' ở phương Đông."
              },
              {
                "q": "Đâu không phải là yếu tố thể hiện đạo đức doanh nhân?",
                "opts": [
                  "Xác định hệ thống giá trị đạo đức làm nền tảng hoạt động",
                  "Phong cách làm việc",
                  "Nỗ lực vì sự nghiệp chung",
                  "Kết quả công việc và mức độ đóng góp cho xã hội"
                ],
                "ans": 1,
                "exp": "Phong cách làm việc thuộc bộ phận 'Phong cách doanh nhân', không thuộc 'Đạo đức doanh nhân' (gồm hệ thống giá trị đạo đức, nỗ lực vì sự nghiệp chung và mức độ đóng góp cho xã hội)."
              }
            ]
          },
          "chuong-6": {
            "title": "Chương 6: Văn hóa trong các hoạt động của doanh nghiệp (15 câu)",
            "questions": [
              {
                "q": "Sự thành công bền vững của một tổ chức phụ thuộc vào khả năng tạo ra các giá trị cho những người mà tổ chức đó phục vụ, đó là biểu hiện của",
                "opts": [
                  "Tạo lập phong cách văn hóa lấy khách hàng làm trọng tâm",
                  "Lắng nghe khách hàng",
                  "Tăng cường nhận thức của người tiêu dùng",
                  "Hướng dẫn và định hướng tiêu dùng cho khách hàng"
                ],
                "ans": 0,
                "exp": "Hướng đến khách hàng có nghĩa là chúng ta phải biết lắng nghe và hiểu được nhu cầu của khách hàng, để từ đó phục vụ khách hàng tốt hơn. Xây dựng chiến lược kinh doanh dựa trên cơ sở tôn trọng khách hàng, coi khách hàng là bạn đồng hành trong quá trình phát triển của mình, là ưu tiên hàng đầu trong mọi hoạt động của doanh nghiệp, đồng thời xem khách hàng như động lực chèo lái và phát triển của tổ chức"
              },
              {
                "q": "Để biết rõ họ sẽ phản ứng như thế nào luôn là một trong những công cụ hữu hiệu khi doanh nghiệp muốn các sản phẩm hay xúc tiến kinh doanh, cũng như chính sách hoạt động của mình trở nên hiệu quả hơn, đó là biểu hiện của",
                "opts": [
                  "Chăm sóc khách hàng",
                  "Xây dựng lòng trung thành của khách hàng",
                  "Tạo lập phong cách văn hóa lấy khách hàng làm trọng tâm",
                  "Lắng nghe khách hàng"
                ],
                "ans": 3,
                "exp": "Cách tốt nhất để lắng nghe khách hàng là dựa vào các thành viên trong công ty. Không ai có thể khôn ngoan hơn tập thể của mình. Lắng nghe ý kiến của nhân viên là điều rất quan trọng nếu bạn muốn họ lắng nghe khách hàng. Hãy tổ chức một cuộc họp với nhân viên bàn về các khách hàng quan trọng của công ty và hỏi họ xem họ thích thú với khách hàng này không. Họ sẽ cảm thấy vui mừng khi biết rằng bạn coi trọng ý kiến của họ và họ sẽ đóng góp những ý kiến có thể khiến bạn ngạc nhiên."
              },
              {
                "q": "Có mấy quyền cơ bản của người tiêu dùng?",
                "opts": [
                  "8 quyền",
                  "9 quyền",
                  "7 quyền",
                  "6 quyền"
                ],
                "ans": 0,
                "exp": "Quyền được thỏa mãn những nhu cầu cơ bản về hàng hóa, dịch vụ cơ bản để tồn tại và phát triển như ăn, mặc, đi lại, học hành, vui chơi, giải trí: quyền được an toàn; quyền được thông tin; quyền được lựa chọn; quyền được đại diện; quyền được khiếu nại, đền bù; quyền được đào tạo; quyền được hưởng một môi trường tốt đẹp và lành mạnh."
              },
              {
                "q": "Bên cạnh những giá trị văn hóa mang tính phổ cập và thống nhất thì luôn tồn tại các giá trị văn hóa mang tính địa phương đặc thù, đó là biểu hiện của",
                "opts": [
                  "Niềm tin, thái độ và giá trị của khách hàng",
                  "Phong tục tập quán, chuẩn mực xã hội",
                  "Sự khác biệt và sự giao thoa văn hóa",
                  "Các giá trị và sự thỏa mãn của khách hàng"
                ],
                "ans": 2,
                "exp": "Sự khác biệt về văn hóa, phong tục tập quán và điều kiện tự nhiên sẽ trở thành một động lực thúc đẩy đối với quyết định mua hàng của khách hàng một cách rõ ràng, chính xác. Nghiên cứu thị trường nhập gia tùy tục là một nguyên tắc không thể thiếu khi tiếp cận bất kỳ thị trường nào. Một sản phẩm muốn được biết đến ở nước ngoài thì nó phải có khả năng thích ứng được với các đặc trưng của nước mà nó muốn thâm nhập"
              },
              {
                "q": "Biểu hiện của văn hóa ứng xử của cấp trên với cấp dưới là?",
                "opts": [
                  "Chia sẻ, tán dương",
                  "Chế độ thưởng phạt công minh",
                  "Làm tốt công việc của bạn",
                  "Nhiệt tình"
                ],
                "ans": 1,
                "exp": "Chế độ thưởng phạt công minh: Khi thực hiện công việc quản lý đòi hỏi nhà lãnh đạo phải có khiển trách, có khen thưởng. Trong hoàn cảnh nào cũng phải dựa trên lợi ích chung của tổ chức, coi trọng công bằng khi dùng người, không đứng trên cương vị cá nhân. Một người lãnh đạo như vậy sẽ khiến nhân viên nể phục, không chống đối mà vui vẻ tiếp thu"
              },
              {
                "q": "Việc sử dụng những phương tiện truyền thông đại chúng truyền thông tin không mất tiền về hàng hoá và dịch vụ và về chính chủ thể kinh doanh tới khách hàng hiện tại và khách hàng tiềm năng nhằm đạt được những mục tiêu cụ thể là biểu hiện?",
                "opts": [
                  "Sức hấp dẫn của thị trường",
                  "Mục tiêu và khả năng của doanh nghiệp",
                  "Tuyên truyền",
                  "Quy mô tăng trưởng của thị trường"
                ],
                "ans": 2,
                "exp": "Tuyên truyền là việc sử dụng những phương tiện truyền thông đại chúng truyền thông tin không mất tiền về hàng hoá và dịch vụ và về chính chủ thể kinh doanh tới khách hàng hiện tại và khách hàng tiềm năng nhằm đạt được những mục tiêu cụ thể. Đây còn là một bộ phận cấu thành của khái niệm PR - quan hệ công chúng"
              },
              {
                "q": "Thực hiện các biện pháp cần thiết để định hướng tiêu dùng hợp lý bao gồm?",
                "opts": [
                  "Phát động phong trào tiêu dùng tiết kiệm, chống lãng phí",
                  "Thỏa mãn những nhu cầu cơ bản về hàng hóa dịch vụ",
                  "Phân tích dữ liệu khách hàng",
                  "Điều tra, khảo sát về khách hàng"
                ],
                "ans": 0,
                "exp": "Thực hiện các biện pháp cần thiết để định hướng tiêu dùng hợp lý bao gồm phát động phong trào tiêu dùng tiết kiệm, chống lãng phí"
              },
              {
                "q": "Văn hóa công ty và thương hiệu được biểu hiện?",
                "opts": [
                  "Văn hóa là nguồn lực nội tại của thương hiệu",
                  "Yếu tố không thể thiếu trong cấu thành hình ảnh thương hiệu",
                  "Yếu tố làm nên nét văn hóa riêng biệt của Công ty",
                  "Văn hóa, thương hiệu chinh phục tình cảm và niềm tin của khách hàng"
                ],
                "ans": 1,
                "exp": "Trước khi tạo dựng lòng tin nơi khách hàng, nội bộ doanh nghiệp phải tin vào chính mình, tin vào sản phẩm, dịch vụ của mình. Doanh nghiệp cần phải thể hiện tính nhân văn, triết lý lấy con người làm gốc ngay trong các mối quan hệ nội bộ cũng như chiến lược phát triển kinh doanh của mình. Đó là điều mà người ta gọi là xây dựng thương hiệu từ bên trong."
              },
              {
                "q": "Các giá trị văn hóa cốt lõi được hình thành từ lâu đời và được truyền từ thế hệ này qua thế hệ khác, được củng cố bằng những quy chế cơ bản của xã hội và có tính bền vững rất cao, đó là biểu hiện của",
                "opts": [
                  "Các giá trị và sự thỏa mãn của khách hàng",
                  "Niềm tin, thái độ và giá trị của khách hàng",
                  "Phong tục tập quán, chuẩn mực xã hội",
                  "Thị hiếu và nhu cầu của khách hàng"
                ],
                "ans": 2,
                "exp": "Các giá trị văn hóa cốt lõi được hình thành từ lâu đời và được truyền từ thế hệ này qua thế hệ khác, được củng cố bằng những quy chế cơ bản của xã hội và có tính bền vững cao. Điêu này, cũng đã quyết định tính chất bền vững của những tập quán tiêu dùng của người mua chịu ảnh hưởng sâu sắc của những giá trị văn hóa đó"
              },
              {
                "q": "Văn hóa – chiều sâu của thương hiệu được biểu hiện?",
                "opts": [
                  "Yếu tố làm nên nét văn hóa riêng biệt của Công ty",
                  "Nguồn lực nội tại của thương hiệu",
                  "Yếu tố không thể thiếu trong cấu thành của hình ảnh thương hiệu",
                  "Xây dựng tính cách của thương hiệu"
                ],
                "ans": 1,
                "exp": "Sức sống của thương hiệu được trang bị bằng chiều sâu văn hóa bên trong nó. Sức mạnh của thương hiệu nằm ở tầm nhìn và giá trị – những nhân tố văn hóa – vốn có khả năng tác động đến tất cả những đối tượng có liên quan. Tầm nhìn thương hiệu gợi ra một định hướng cho tương lai, một khát vọng của một thương hiệu về những điều mà nó muốn đạt tới. Tinh thần của tầm nhìn nằm ở chỗ nó thâu tóm được hình tượng của tất cả đối tượng liên quan."
              },
              {
                "q": "Văn hóa trong định vị thị trường được biểu hiện?",
                "opts": [
                  "Tạo ra một hình ảnh cụ thể cho sản phẩm, nhãn hiệu",
                  "Sự hấp dẫn của cơ cấu thị trường",
                  "Quy mô tăng trưởng của thị trường",
                  "Mục tiêu và khả năng của doanh nghiệp"
                ],
                "ans": 0,
                "exp": "Định vị thị trường là quá trình tạo ra một hình ảnh và vị trí cụ thể, khác biệt cho sản phẩm, nhãn hiệu trong tâm trí khách hàng mục tiêu."
              },
              {
                "q": "Khách hàng thường tăng lượng mua và rất dễ dàng trong việc mua thêm những mặt hàng, dịch vụ khác của công ty, đó là biểu hiện của",
                "opts": [
                  "Lắng nghe khách hàng",
                  "Chăm sóc khách hàng",
                  "Tạo lập phong cách văn hóa lấy khách hàng làm trọng tâm",
                  "Xây dựng lòng trung thành của khách hàng"
                ],
                "ans": 3,
                "exp": "Khi doanh nghiệp xây dựng được lòng trung thành của khách hàng, họ có xu hướng mua lặp lại nhiều hơn và dễ dàng chấp nhận mua thêm các sản phẩm, dịch vụ mới của công ty."
              },
              {
                "q": "Khi xây dựng câu khẩu hiệu của thương hiệu cần chú ý khía cạnh văn hóa nào?",
                "opts": [
                  "Phải có ý nghĩa văn hóa đặc thù",
                  "Phải dễ chuyển đổi",
                  "Phải mang đậm ý nghĩa văn hóa và giàu hình tượng",
                  "Phải đối chiếu ý nghĩa trong nhiều ngôn ngữ khác nhau"
                ],
                "ans": 3,
                "exp": "Khi xây dựng câu khẩu hiệu (slogan) của thương hiệu, đặc biệt khi vươn ra thị trường quốc tế, cần đối chiếu ý nghĩa trong nhiều ngôn ngữ khác nhau để tránh hiểu nhầm hoặc phản cảm về văn hóa."
              },
              {
                "q": "Tác động của văn hóa ứng xử trong nội bộ doanh nghiệp là?",
                "opts": [
                  "Xây dựng thái độ an tâm công tác",
                  "Chế độ thưởng phạt công minh",
                  "Thu phục được nhân viên dưới quyền",
                  "Xử lý những tình huống căng thẳng có hiệu quả"
                ],
                "ans": 0,
                "exp": "Văn hóa ứng xử tốt trong nội bộ doanh nghiệp tạo môi trường minh bạch, tôn trọng lẫn nhau, từ đó tác động trực tiếp giúp người lao động xây dựng thái độ an tâm công tác."
              },
              {
                "q": "Biểu hiện của văn hóa ứng xử trong đàm phán thương lượng đó là",
                "opts": [
                  "Tôn trọng và cư xử đúng mực với cấp trên",
                  "Xử lý những tình huống căng thẳng có hiệu quả",
                  "Tạo sự tin tưởng",
                  "Quan tâm đến thông tin phản hồi từ phía nhân viên"
                ],
                "ans": 2,
                "exp": "Tạo sự tin tưởng là biểu hiện cốt lõi của văn hóa ứng xử trong đàm phán thương lượng với đối tác; các phương án còn lại là biểu hiện ứng xử trong nội bộ doanh nghiệp."
              }
            ]
          }
        }
      },
      "internet-elearning": {
        "name": "Nhập môn Internet và E-Learning",
        "lessons": {
          "chuong-1": {
            "title": "Chương 1: Tổng quan về Internet (18 câu)",
            "questions": [
              {
                "q": "Ký tự nào được sử dụng để ngăn cách các thành phần trong tên miền Internet?",
                "opts": [
                  "Ký tự chấm.",
                  "Ký tự tab.",
                  "Ký tự phẩy.",
                  "Ký tự chấm phẩy."
                ],
                "ans": 0,
                "exp": "Các thành phần trong tên miền (nhãn tên miền) được phân cách nhau bằng dấu chấm (.) (ví dụ: google.com, edu.vn)."
              },
              {
                "q": "Phương thức kết nối mạng Internet nào không cần sử dụng cáp mạng?",
                "opts": [
                  "Phương thức sử dụng modem qua đường truyền điện thoại.",
                  "Phương thức sử dụng kênh truyền qua sóng wifi.",
                  "Phương thức sử dụng kênh truyền ADSL.",
                  "Phương thức sử dụng kênh truyền Leased Line."
                ],
                "ans": 1,
                "exp": "Wifi là công nghệ truyền thông không dây sử dụng sóng vô tuyến, không dùng cáp mạng vật lý nối đến thiết bị người dùng."
              },
              {
                "q": "Phân loại theo khoảng cách địa lý thì mạng máy tính có bao nhiêu loại?",
                "opts": [
                  "5",
                  "4",
                  "3",
                  "2"
                ],
                "ans": 1,
                "exp": "Theo khoảng cách địa lý, mạng máy tính thường được phân thành 4 loại cơ bản: LAN (Cục bộ), MAN (Đô thị), WAN (Diện rộng) và GAN (Toàn cầu)."
              },
              {
                "q": "Tên miền nào dưới đây là không hợp lệ?",
                "opts": [
                  "hou.edu&vn",
                  "topica.edu.vn",
                  "microsoft.com",
                  "google.com"
                ],
                "ans": 0,
                "exp": "Tên miền Internet chỉ được chứa các ký tự chữ cái (a-z), chữ số (0-9) và dấu gạch nối (-); dấu '&' là ký tự không hợp lệ."
              },
              {
                "q": "Internet được hình thành từ năm 1969, từ một dự án nghiên cứu của Bộ quốc phòng Mỹ. Lúc đó Internet chỉ liên kết 4 địa điểm. Đó là 4 địa điểm nào?",
                "opts": [
                  "UC – Santa Barbara và TĐH Tổng hợp Utah.",
                  "Viện Nghiên cứu Standford, Trường Đại học tổng hợp Utah ở LosAngeles, UC – Santa Barbara và TĐH Cambrige.",
                  "Trường Đại học tổng hợp Standford ở LosAngeles.",
                  "Viện Nghiên cứu Standford, Trường Đại học tổng hợp California ở LosAngeles, UC – Santa Barbara và TĐH Tổng hợp Utah."
                ],
                "ans": 3,
                "exp": "Bốn nút mạng ARPANET đầu tiên (1969) gồm: Viện Nghiên cứu Stanford (SRI), Đại học California tại Los Angeles (UCLA), Đại học California tại Santa Barbara (UCSB) và Đại học Utah."
              },
              {
                "q": "ISP (Internet Service Provider) là gì?",
                "opts": [
                  "Hệ thống cung cấp dịch vụ mạng.",
                  "Hệ thống phân giải tên miền Internet.",
                  "Hệ thống cung cấp địa chỉ IP trên mạng Internet.",
                  "Nhà cung cấp dịch vụ Internet."
                ],
                "ans": 3,
                "exp": "ISP là viết tắt của Internet Service Provider - Tổ chức/Nhà cung cấp dịch vụ truy nhập mạng Internet cho người dùng."
              },
              {
                "q": "Mạng ARPANET dừng hoạt động vào năm nào?",
                "opts": [
                  "1990.",
                  "1993.",
                  "1991.",
                  "1992."
                ],
                "ans": 0,
                "exp": "Mạng ARPANET chính thức ngừng hoạt động và được dỡ bỏ vào năm 1990 khi các mạng thương mại và NSFNET tiếp quản."
              },
              {
                "q": "Cấu trúc của địa chỉ Ipv4 gồm 4 cặp số thập phân và ngăn cách với nhau bởi ký hiệu nào?",
                "opts": [
                  "Dấu phẩy (,).",
                  "Dấu chấm (.).",
                  "Dấu chấm phẩy (;).",
                  "Dấu cách (khoảng trắng)."
                ],
                "ans": 1,
                "exp": "Địa chỉ IPv4 được biểu diễn dưới dạng các số thập phân ngăn cách nhau bởi dấu chấm (.) (ví dụ: 192.168.1.1)."
              },
              {
                "q": "Trong cách biểu diễn địa chỉ Ipv4 được chia thành bao nhiêu nhóm?",
                "opts": [
                  "3",
                  "2",
                  "4",
                  "1"
                ],
                "ans": 2,
                "exp": "Địa chỉ IPv4 có tổng cộng 32 bit, được chia làm 4 nhóm (octet), mỗi nhóm gồm 8 bit (1 byte)."
              },
              {
                "q": "Có bao nhiêu phiên bản của địa chỉ IP?",
                "opts": [
                  "8.",
                  "2.",
                  "3.",
                  "4."
                ],
                "ans": 1,
                "exp": "Địa chỉ IP hiện đang được sử dụng chính thức có 2 phiên bản là IPv4 (32 bit) và IPv6 (128 bit)."
              },
              {
                "q": "Ipv6 được mã hóa bởi bao nhiêu bit?",
                "opts": [
                  "64.",
                  "48.",
                  "32.",
                  "128."
                ],
                "ans": 3,
                "exp": "Địa chỉ IPv6 sử dụng chiều dài 128 bit để khắc phục tình trạng cạn kiệt không gian địa chỉ của IPv4 (32 bit)."
              },
              {
                "q": "Mỗi số thập phân trong địa chỉ IPv4 có giá trị trong khoảng nào?",
                "opts": [
                  "Từ 0 đến 128",
                  "Từ 0 đến 32",
                  "Từ 0 đến 64",
                  "Từ 0 đến 255"
                ],
                "ans": 3,
                "exp": "Mỗi octet gồm 8 bit nhị phân, có thể biểu diễn các giá trị thập phân từ 0 (2^0 - 1) đến 255 (2^8 - 1)."
              },
              {
                "q": "TCP là viết tắt của cụm từ tiếng Anh nào?",
                "opts": [
                  "Transmission Control Protocol",
                  "Telecoms Control Protocol",
                  "Transport Control Protocol",
                  "Transmission Control Provider"
                ],
                "ans": 0,
                "exp": "TCP là viết tắt của Transmission Control Protocol (Giao thức điều khiển truyền vận)."
              },
              {
                "q": "Tiền thân của mạng Internet là mạng ARPANET liên kết 4 địa điểm đầu tiên vào năm nào?",
                "opts": [
                  "1969.",
                  "1970.",
                  "1972.",
                  "1971."
                ],
                "ans": 0,
                "exp": "Năm 1969, mạng ARPANET thử nghiệm kết nối thành công 4 máy tính đầu tiên, đặt nền móng cho Internet ngày nay."
              },
              {
                "q": "Số lượng địa chỉ IPv6 cung cấp gấp bao nhiêu lần số lượng địa chỉ mà IPv4 cung cấp?",
                "opts": [
                  "2^32",
                  "2^96",
                  "2^4",
                  "2^64"
                ],
                "ans": 1,
                "exp": "IPv6 có 2^{128} địa chỉ, IPv4 có 2^{32} địa chỉ. Tỷ lệ gấp: 2^{128} / 2^{32} = 2^{96} lần."
              },
              {
                "q": "Hệ thống quản lý tên miền DNS là viết tắt của cụm từ tiếng Anh nào?",
                "opts": [
                  "Domain Name Science",
                  "Domain Net System",
                  "Dot Name System",
                  "Domain Name System"
                ],
                "ans": 3,
                "exp": "Mỗi máy tính khi kết nối vào mạng Internet thì được gán cho một địa chỉ IP xác định. Địa chỉ IP của mỗi máy là duy nhất. Hệ thống DNS - Domain Name System ra đời nhằm giúp chuyển đổi từ địa chỉ IP khó nhớ mà máy sử dụng sang một tên dễ nhớ cho người sử dụng."
              },
              {
                "q": "So sánh giữa các phương thức kết nối Internet như thế nào là đúng?",
                "opts": [
                  "Kết nối mạng Internet qua cáp quang chậm hơn kết nối Modem qua đường điện thoại và kết nối wifi.",
                  "Kết nối Leased Line có tốc độ chậm hơn kết nối Modem qua đường điện thoại.",
                  "Kết nối mạng Internet qua cáp quang nhanh hơn kết nối Modem qua đường điện thoại.",
                  "Kết nối Leased Line có tốc độ chậm hơn kết nối qua sóng wifi."
                ],
                "ans": 2,
                "exp": "Theo tính chất của các phương thức kết nối mạng Internet."
              },
              {
                "q": "Đâu là ưu điểm của phương pháp kết nối Internet với Modem qua đường điện thoại?",
                "opts": [
                  "Dễ kết nối, chi phi thấp.",
                  "Tốc độ cao.",
                  "Tốc độ thấp.",
                  "Chi phí cao."
                ],
                "ans": 0,
                "exp": "Kết nối Internet bằng Modem qua đường dây điện thoại (Dial-up) có ưu điểm là dễ thiết lập, chi phí thấp, nhưng nhược điểm là tốc độ truyền tải chậm."
              }
            ]
          },
          "chuong-2": {
            "title": "Chương 2: Các dịch vụ Internet thông dụng (19 câu)",
            "questions": [
              {
                "q": "Khẳng định nào đúng về dịch vụ FTP?",
                "opts": [
                  "FTP cho phép truyền tải duy nhất một tệp tin tại một thời điểm.",
                  "FTP Client sẽ quản lý các kết nối và cung cấp dịch vụ tập tin cho các máy trạm.",
                  "FTP Server sẽ quản lý các kết nối và cung cấp dịch vụ tập tin cho các máy trạm.",
                  "FTP là dịch vụ gửi thư điện tử qua mạng Internet."
                ],
                "ans": 2,
                "exp": "FTP hoạt động theo mô hình Client - Server; trong đó máy chủ FTP (FTP Server) quản lý kết nối và cung cấp tệp tin cho các trạm truy cập."
              },
              {
                "q": "Dịch vụ Telnet trên mạng Internet là gì?",
                "opts": [
                  "Là dịch vụ truyền các tệp từ máy tính này đến máy tính khác trên mạng Internet.",
                  "Là dịch vụ giúp người dùng tìm kiếm thông tin trên Internet bằng bảng chọn.",
                  "Là dịch vụ thiết lập sự liên hệ giữa MTĐT của ta với một máy chủ ở xa để người dùng có thể sử dụng khả năng xử lý của máy chủ đó.",
                  "Là dịch vụ Internet có khả năng duy trì hàng ngàn nhóm tin với sự tham gia của hàng triệu người."
                ],
                "ans": 2,
                "exp": "Telnet là giao thức đăng nhập từ xa, cho phép kết nối máy tính trạm với máy chủ để thực thi lệnh trực tiếp trên máy chủ."
              },
              {
                "q": "Nam đã xây dựng xong một website và đã thuê dịch vụ Hosting, để đưa các dữ liệu trang web lên máy chủ, Nam sử dụng dịch vụ nào?",
                "opts": [
                  "Chat.",
                  "Telnet.",
                  "E-mail.",
                  "FTP."
                ],
                "ans": 3,
                "exp": "FTP (File Transfer Protocol) là dịch vụ chuyên dụng phổ biến nhất để tải toàn bộ mã nguồn website lên máy chủ lưu trữ (hosting)."
              },
              {
                "q": "Khi sử dụng Google, trong mục tìm kiếm nâng cao, bạn không thể tìm kiếm theo tiêu chí nào dưới đây?",
                "opts": [
                  "Tìm kiếm theo tên miền.",
                  "Tìm kiếm theo ngữ nghĩa.",
                  "Tìm kiếm theo ngôn ngữ.",
                  "Tìm kiếm theo định dạng tệp."
                ],
                "ans": 1,
                "exp": "Tìm kiếm nâng cao hỗ trợ lọc theo ngôn ngữ, vùng, định dạng file, tên miền/trang web, nhưng không có bộ lọc cố định 'theo ngữ nghĩa'."
              },
              {
                "q": "Dịch vụ tải tệp tin được dùng để làm gì?",
                "opts": [
                  "Để thảo luận trực tuyến với bạn học thông qua Internet.",
                  "Để tham gia thảo luận về những nội dung mình quan tâm.",
                  "Để lấy dữ liệu từ trên mạng Internet xuống máy tính của bạn.",
                  "Để xem các trang tài liệu siêu văn bản (trang web) trên Internet."
                ],
                "ans": 2,
                "exp": "Tải tệp tin (download) là quá trình sao chép, lưu dữ liệu từ một máy chủ trên mạng về máy tính cá nhân."
              },
              {
                "q": "Dịch vụ cho phép người sử dụng thuê các tài nguyên phần cứng, phần mềm qua mạng Internet và dễ dàng tăng/giảm tài nguyên mà không cần sự hỗ trợ của nhà cung cấp là dịch vụ nào?",
                "opts": [
                  "Hosting.",
                  "Email.",
                  "Telnet.",
                  "Cloud."
                ],
                "ans": 3,
                "exp": "Dịch vụ Cloud (Điện toán đám mây - IaaS/PaaS/SaaS) cung cấp tính năng co giãn linh hoạt (Rapid elasticity) cho phép người dùng tự động tăng/giảm tài nguyên nhanh chóng."
              },
              {
                "q": "Để xem các trang tài liệu siêu văn bản (trang web) trên Internet, bạn sử dụng dịch vụ nào sau đây?",
                "opts": [
                  "Dịch vụ Chat",
                  "Dịch vụ tải tệp tin",
                  "Dịch vụ World Wide Web",
                  "Dịch vụ thư điện tử"
                ],
                "ans": 2,
                "exp": "Web là một trong những dịch vụ Internet được sử dụng phổ biến nhất hiện nay. Nó cho phép bạn xem các trang tài liệu siêu văn bản (trang web) trên Internet. Để xem trang web, máy tính của bạn cần có một chương trình được gọi tên là trình duyệt web (Web Browser)."
              },
              {
                "q": "Khi sử dụng ứng dụng Mail, thư mục nào dưới đây chứa các thư được gửi đến cho bạn?",
                "opts": [
                  "Sent",
                  "Drafts",
                  "Deleted",
                  "Inbox"
                ],
                "ans": 3,
                "exp": "Thư mục Inbox chứa các thư được gửi đến cho bạn. Thư mục Sent chứa các thư mà bạn đã gửi đi. Thư mục Drafts chứa các thư nháp của bạn."
              },
              {
                "q": "Để xem các trang tài liệu siêu văn bản trên Internet, bạn sử dụng dịch vụ nào sau đây?",
                "opts": [
                  "Dịch vụ tải tệp tin",
                  "Dịch vụ Chat",
                  "Dịch vụ thư điện tử",
                  "Dịch vụ Web"
                ],
                "ans": 3,
                "exp": "Web là một trong những dịch vụ Internet được sử dụng phổ biến nhất hiện nay. Nó cho phép bạn xem các trang tài liệu siêu văn bản (trang web) trên Internet. Để xem trang web, máy tính của bạn cần có một chương trình có tên trình duyệt web Web Browser)."
              },
              {
                "q": "Việc ghi nhớ địa chỉ email của người khác là khá khó khăn. Chức năng nào dưới đây của dịch vụ Mail hỗ trợ bạn trong việc ghi nhớ địa chỉ email?",
                "opts": [
                  "Lịch",
                  "Đính kèm tệp tin",
                  "Kiểm tra thư",
                  "Danh bạ"
                ],
                "ans": 3,
                "exp": "Để ghi nhớ địa chỉ email của người nào đó, bạn nên lưu địa chỉ của người đó vào trong sổ địa chỉ dưới dạng tên thông thường. Khi đó khi muốn gửi thư cho người đó, bạn chỉ cần nhập tên người đó, chương trình YahooMail sẽ tự động điền địa chỉ email tương ứng."
              },
              {
                "q": "Để chia sẻ thông tin về những vấn đề cùng quan tâm thông qua việc tạo chủ đề, đăng bài, phản hồi…, bạn sử dụng dịch vụ nào sau đây?",
                "opts": [
                  "Dịch vụ diễn đàn",
                  "Dịch vụ thư điện tử",
                  "Dịch vụ Web",
                  "Dịch vụ Chat"
                ],
                "ans": 0,
                "exp": "Diễn đàn (Forum) là dịch vụ cho phép người dùng chia sẻ thông tin về những vấn đề cùng quan tâm thông qua việc tạo chủ đề, đăng bài, phản hồi…"
              },
              {
                "q": "Trong các giao thức sau giao thức nào là giao thức truyền file (tệp)?",
                "opts": [
                  "FTP",
                  "SMTP",
                  "Telnet",
                  "NFS"
                ],
                "ans": 0,
                "exp": "FTP (File Transfer Protocol): Giao thức truyền tệp. Sử dụng TCP để truyền các tệp tin giữa các hệ thống có hỗ trợ FTP."
              },
              {
                "q": "Để lưu trữ và chia sẻ dữ liệu trực tuyến, sử dụng dịch vụ nào?",
                "opts": [
                  "FTP.",
                  "Chat.",
                  "Hosting.",
                  "Web."
                ],
                "ans": 2,
                "exp": "Hosting là dịch vụ cung cấp không gian lưu trữ trên máy chủ kết nối Internet để lưu trữ và chia sẻ dữ liệu, website trực tuyến (còn FTP là giao thức truyền tệp)."
              },
              {
                "q": "Trong số các chương trình gửi và nhận thư điện tử dưới đây, chương trình nào được phát triển bởi Microsoft?",
                "opts": [
                  "Gmail",
                  "Neo Mail",
                  "Outlook",
                  "Yahoo! Mail"
                ],
                "ans": 2,
                "exp": "Microsoft Outlook là phần mềm quản lý và gửi/nhận thư điện tử do hãng Microsoft phát triển (Gmail của Google, Yahoo! Mail của Yahoo)."
              },
              {
                "q": "Khi sử dụng công cụ tìm kiếm Google, nếu muốn kết quả trả về là các trang Web vừa chứa cụm từ: đào tạo, vừa chứa cụm từ trực tuyến thì trong ô tìm kiếm bạn nhập vào từ khóa nào sau đây?",
                "opts": [
                  "đào tạo trực tuyến",
                  "“đào tạo trực tuyến”",
                  "“đào tạo” +“trực tuyến”",
                  "“đào tạo” - “trực tuyến”"
                ],
                "ans": 2,
                "exp": "Để tìm kiếm kết hợp các trang web chứa đồng thời cả hai cụm từ chính xác trên Google, ta đặt từng cụm trong ngoặc kép và nối bằng dấu cộng (+): “đào tạo” +“trực tuyến”."
              },
              {
                "q": "Chương trình nào dưới đây KHÔNG cho phép bạn gửi và nhận thư điện tử?",
                "opts": [
                  "Yahoo Mail",
                  "Gmail",
                  "IDM",
                  "Outlook Express"
                ],
                "ans": 2,
                "exp": "IDM (Internet Download Manager) là phần mềm hỗ trợ tăng tốc tải tệp tin từ Internet, không phải chương trình gửi và nhận thư điện tử."
              },
              {
                "q": "Khi sử dụng Google, trong mục tìm kiếm nâng cao, bạn KHÔNG thể tìm kiếm theo tiêu chí nào dưới đây?",
                "opts": [
                  "Tìm kiếm theo tên miền.",
                  "Tìm kiếm theo định dạng tệp.",
                  "Tìm kiếm theo ngôn ngữ.",
                  "Tìm kiếm theo ngày xác định."
                ],
                "ans": 3,
                "exp": "Trong trang Tìm kiếm nâng cao của Google, người dùng có thể lọc theo ngôn ngữ, định dạng tệp, tên miền và khoảng thời gian cập nhật gần đây, nhưng không lọc theo một ngày xác định cụ thể."
              },
              {
                "q": "Chị Hương muốn gửi bức thư điện tử tới anh Hùng và anh Hà, tuy nhiên chị Hương không muốn anh Hà biết mình đã gửi bức thư này cho anh Hùng. Khi đó chị Hương phải nhập địa chỉ email của anh Hùng vào ô nào?",
                "opts": [
                  "Re",
                  "Cc",
                  "Bcc",
                  "To"
                ],
                "ans": 2,
                "exp": "Ô Bcc (Blind Carbon Copy) dùng để gửi bản sao ẩn danh: người nhận ở ô To và Cc sẽ không thấy địa chỉ email của những người được nhập trong ô Bcc."
              },
              {
                "q": "Google KHÔNG hỗ trợ cách tìm kiếm nào dưới đây?",
                "opts": [
                  "Tìm kiếm loại trừ",
                  "Tìm kiếm kết hợp",
                  "Tìm kiếm chính xác cụm từ",
                  "Tìm kiếm bằng video"
                ],
                "ans": 3,
                "exp": "Google hỗ trợ tìm kiếm chính xác cụm từ (ngoặc kép), tìm kiếm kết hợp (+), tìm kiếm loại trừ (-), nhưng không hỗ trợ nhập trực tiếp một tệp video để tìm kiếm."
              }
            ]
          },
          "chuong-3": {
            "title": "Chương 3: E-Learning (27 câu)",
            "questions": [
              {
                "q": "Để có thể trò chuyện trực tuyến với bạn bè trên Internet bạn sử dụng dịch vụ nào sau đây?",
                "opts": [
                  "Dịch vụ Web",
                  "Dịch vụ Chat",
                  "Dịch vụ diễn đàn",
                  "Dịch vụ thư điện tử"
                ],
                "ans": 1,
                "exp": "Dịch vụ Chat (tin nhắn tức thời) cho phép người dùng trao đổi thông điệp trực tuyến theo thời gian thực."
              },
              {
                "q": "Mục nào trong cấu trúc của một email mô tả ngắn gọn nội dung của email?",
                "opts": [
                  "Body",
                  "Subject",
                  "CC",
                  "BCC"
                ],
                "ans": 1,
                "exp": "Subject (Tiêu đề thư) dùng để tóm tắt ngắn gọn chủ đề hoặc nội dung chính của email gửi đi."
              },
              {
                "q": "Trong quá trình duyệt Web, bạn không thể thực hiện thao tác nào dưới đây?",
                "opts": [
                  "Đưa trang Web vào danh mục các trang yêu thích.",
                  "In trang Web.",
                  "Chỉnh sửa nội dung trang Web.",
                  "Lưu trang Web"
                ],
                "ans": 2,
                "exp": "Trình duyệt của người dùng chỉ nhận và hiển thị mã HTML/CSS/JS, người duyệt web không có quyền chỉnh sửa nội dung gốc lưu trên máy chủ web."
              },
              {
                "q": "Anh Minh muốn gửi một bức thư điện tử tới chị Nga. Anh Minh sẽ điền địa chỉ email của chị Nga vào trong ô nào dưới đây?",
                "opts": [
                  "To",
                  "BCC",
                  "Subject",
                  "CC"
                ],
                "ans": 0,
                "exp": "Ô 'To' (Tới / Đến) là trường bắt buộc để nhập địa chỉ của người nhận thư chính thức."
              },
              {
                "q": "Khẳng định nào về dịch vụ E-mail là đúng?",
                "opts": [
                  "Một người chỉ gửi được thư cho một người duy nhất.",
                  "Một người không thể gửi thư cho nhiều người.",
                  "Một người có thể gửi thư cho nhiều người cùng một lúc.",
                  "Không thể gửi tệp tin kèm theo thư điện tử."
                ],
                "ans": 2,
                "exp": "Một bức thư điện tử có thể được gửi đồng thời cho nhiều địa chỉ cùng lúc thông qua các ô To, CC hoặc BCC."
              },
              {
                "q": "Khi sử dụng Google, nếu bạn muốn tìm kiếm các văn bản có đuôi .doc mà có chứa từ e-learning thì trong ô tìm kiếm bạn gõ vào từ khóa nào sau đây?",
                "opts": [
                  "e-learning filetype:doc",
                  "e-learning fileformat:doc",
                  "e-learning type:doc",
                  "e-learning file:doc"
                ],
                "ans": 0,
                "exp": "Cú pháp tìm kiếm theo định dạng tệp trên Google là `filetype:<đuôi_file>` (ví dụ: `e-learning filetype:doc`)."
              },
              {
                "q": "Khi sử dụng Internet Explorer, nút biểu tượng Ngôi sao vàng có chức năng gì?",
                "opts": [
                  "Chuyển tới trang khởi động mặc định (trang nhà).",
                  "In nội dung trang web đang hiển thị.",
                  "Mở cửa sổ mới chứa danh sách các trang web bạn đã từng truy nhập.",
                  "Mở một cửa sổ phía bên trái trình duyệt chứa danh sách tiêu đề các trang web mà bạn yêu thích."
                ],
                "ans": 3,
                "exp": "Biểu tượng ngôi sao vàng trên Internet Explorer là biểu tượng của Favorites Center, mở bảng danh sách các trang web đã đánh dấu yêu thích."
              },
              {
                "q": "Người dùng tự cấu hình dịch vụ theo yêu cầu là tính chất của loại dịch vụ nào?",
                "opts": [
                  "Web",
                  "Telnet",
                  "Hosting",
                  "Cloud"
                ],
                "ans": 3,
                "exp": "Đặc trưng cốt lõi của điện toán đám mây (Cloud Computing) theo chuẩn NIST là 'On-demand self-service' - người dùng có thể tự cấu hình và sử dụng tài nguyên theo nhu cầu."
              },
              {
                "q": "Dịch vụ tải tệp tin được dùng để làm gì? (câu hỏi củng cố)",
                "opts": [
                  "Để lấy dữ liệu từ trên mạng Internet xuống máy tính của bạn.",
                  "Để tham gia thảo luận về những nội dung mình quan tâm.",
                  "Để xem các trang tài liệu siêu văn bản (trang web) trên Internet.",
                  "Để thảo luận trực tuyến với bạn học thông qua Internet."
                ],
                "ans": 0,
                "exp": "Mục đích chính của tải tệp tin là truyền và lưu trữ bản sao dữ liệu từ máy chủ mạng xuống thiết bị của người dùng."
              },
              {
                "q": "Để tổ chức các khóa học trực tuyến, tuyển sinh và cấp bằng, cá nhân và tổ chức cần phải:",
                "opts": [
                  "xin ý kiến của cấp trên.",
                  "thành lập lớp học truyền thống.",
                  "được cấp phép đào tạo trực tuyến.",
                  "tự do mở các khóa đào tạo trực tuyến."
                ],
                "ans": 2,
                "exp": "Muốn tổ chức các khóa đào tạo trực tuyến, cần phải được phép đào tạo trực tuyến mới có thể tiến hành tuyển sinh và cấp bằng."
              },
              {
                "q": "Nội dung của lớp học chiếm tới 25% truyền tải qua Internet được coi là loại hình lớp học nào?",
                "opts": [
                  "Sử dụng công nghệ Internet.",
                  "Lớp học truyền thống.",
                  "Lớp học online.",
                  "Lớp học E-Learning."
                ],
                "ans": 0,
                "exp": "Theo phân loại của hội đồng nghiên cứu E-Learning Hoa Kỳ, nội dung truyền tải qua Internet từ 1-29% được coi là lớp học sử dụng công nghệ Internet."
              },
              {
                "q": "Đâu là nhược điểm của E-Learning so với lớp học truyền thống?",
                "opts": [
                  "E-Learning không cung cấp công cụ đánh giá.",
                  "Học liệu trong lớp học E-Learning không hấp dẫn.",
                  "Với lớp học E-Learning bạn có thể học tập mọi lúc mọi nơi.",
                  "Tương tác trực tiếp giữa thầy và trò trong lớp học E-Learning ít."
                ],
                "ans": 3,
                "exp": "So với lớp học truyền thống lớp học E-Learning có một số ưu điểm như: học tập mọi lúc mọi nơi, học liệu đa dạng, hấp dẫn. Cũng giống như lớp học truyền thống E-Learning cũng cung cấp các công cụ đánh giá, đó là các bài thực hành, bài kiểm tra, bài thi. Tuy nhiên so với lớp học truyền thống thì sự tương tác trực tiếp giữa thầy và trò là ít. Đây cũng chính là một trong số các khó khăn của lớp học E-Learning."
              },
              {
                "q": "Lớp học “full E-Learning” có nghĩa là gì?",
                "opts": [
                  "Lớp học hoàn toàn E-Learning, không có gặp mặt trực tiếp.",
                  "Lớp học cổ điển.",
                  "Lớp học trên Internet.",
                  "Lớp học E-Learning có kết hợp truyền thống."
                ],
                "ans": 0,
                "exp": "Theo định nghĩa về lớp học full-E-Learning là lớp học toàn toàn học trên E-Learning, không có gặp mặt trực tiếp."
              },
              {
                "q": "Text chat là hình thức trao đổi:",
                "opts": [
                  "đồng bộ",
                  "trực tuyến.",
                  "không đồng bộ.",
                  "kết hợp đồng bộ và không đồng bộ."
                ],
                "ans": 0,
                "exp": "Text chat là hình thức trao đổi đồng bộ theo thời gian thực.\nTham khảo Chương 3 mục 3.5. Điều kiện học Elearning."
              },
              {
                "q": "LMS viết tắt của từ gì?",
                "opts": [
                  "Learning Method Social.",
                  "Learning Management System.",
                  "Learning Machine System.",
                  "Learning Method System."
                ],
                "ans": 1,
                "exp": "LMS là viết tắt của từ Learning Management System có nghĩa hệ thống quản lý học tập."
              },
              {
                "q": "Bài tập nhóm là một hình thức giúp cho:",
                "opts": [
                  "các thành viên nhóm có cơ hội gặp gỡ nhau offline.",
                  "nộp bài tập trên hệ thống trực tuyến.",
                  "tương tác tốt nhất giữa các thành viên trong nhóm khi làm chung bài tập.",
                  "nộp bài tập qua email của giảng viên."
                ],
                "ans": 2,
                "exp": "Trong quá trình triển khai bài tập nhóm, các thành viên trong nhóm sẽ tương tác, trao đổi, thảo luận với nhau."
              },
              {
                "q": "Diễn đàn được coi là công cụ:",
                "opts": [
                  "dùng để thảo luận trên lớp học truyền thống.",
                  "dùng để nhắc nhở sinh viên học tập trên lớp học trực tuyến.",
                  "dùng để thảo luận trên lớp học trực tuyến.",
                  "chat trực tiếp trên hệ thống."
                ],
                "ans": 2,
                "exp": "Diễn đàn là một trong những công cụ thảo luận trên hệ thống học tập E-Learning."
              },
              {
                "q": "“Không giới hạn” trong khi nói về E-Learning có nghĩa là:",
                "opts": [
                  "không giới hạn về số lượng người tham gia học tập trực tuyến.",
                  "không giới hạn về không gian, thời gian, địa điểm, tuổi tác, số lượng sinh viên/lớp.",
                  "không giới hạn về nội dung học tập.",
                  "không giới hạn về hình thức học tập."
                ],
                "ans": 1,
                "exp": "E-Learning cho phép truy cập tại nhiều địa điểm khác nhau, tại thời gian bất kỳ, lớp học có thể có nhiều người trên thế giới tham gia, kể cả những người tàn tật."
              },
              {
                "q": "Chọn câu trả lời đúng nhất về E-Learning trong các câu sau đây?",
                "opts": [
                  "Tất cả các môn học đều có thể học theo hình thức E-Learning.",
                  "Đào tạo E-Learning thường xuất phát từ nhu cầu đào tạo của doanh nghiệp.",
                  "Đào tạo E-Learning là phương thức đào tạo trực tuyến, giúp người học có thể tự bố trí thời gian học tập dễ dàng hơn.",
                  "Các chương trình đào tạo trực tuyến theo hình thức E-Learning không giúp xóa bỏ về khoảng cách và thời gian khi người học tham gia học tập tại trường."
                ],
                "ans": 2,
                "exp": "Theo định nghĩa E-Learning giúp người học có thể học tập tại bất cứ nơi đâu, bất cứ thời điểm nào. Do đó, người học có thể tự bố trí thời gian học tập phù hợp với điều kiện của mình nhất."
              },
              {
                "q": "Quy trình học tập của E-Learning lỏng lẻo, nội dung KHÔNG được biết trước?",
                "opts": [
                  "Đúng, sinh viên phải tự tìm hiểu tài liệu học tập.",
                  "Đúng, chỉ người học tập chăm chỉ mới có thể tham gia học tập E-Learning.",
                  "Sai, E-Learning khá hoàn hảo trong xây dựng quy trình học tập trực tuyến mô phỏng các môn học và tài nguyên cung cấp.",
                  "Sai, E-Learning cung cấp một quy trình học tập chặt chẽ, gồm các bài kiểm tra đánh giá thường xuyên, kế hoạch và nội dung học tập được đưa ra chi tiết theo từng tuần."
                ],
                "ans": 3,
                "exp": "E-Learning cung cấp một quy trình học tập chặt chẽ, gồm các bài kiểm tra đánh giá thường xuyên, kế hoạch và nội dung học tập được đưa ra chi tiết theo từng tuần. Trong quá trình học tập có người quản lý theo dõi quá trình học tập của sinh viên và luôn giải đáp thắc mắc, hỗ trơ sinh viên nhanh nhất."
              },
              {
                "q": "Điểm nào dưới đây KHÔNG phải là ưu điểm của E-Learning?",
                "opts": [
                  "Không giới hạn về không gian và thời gian.",
                  "Giảm chi phí.",
                  "Linh hoạt hơn trong quá trình học tập.",
                  "Học tập dễ dàng."
                ],
                "ans": 3,
                "exp": "E-Learning cung cấp đầy đủ các phương thức đánh giá học tập như thi cử, làm bài kiểm tra. Do vậy học tập dễ dàng không phải là ưu điểm của E-Learning."
              },
              {
                "q": "Bài giảng trong lớp học E-Learning thường là những tài liệu định dạng nào?",
                "opts": [
                  "có đuôi .pdf, .doc, .ppt,...",
                  "có đuôi .com, .exe, .word",
                  "có đuôi .pdf, .doc, .ppt,.jpeg",
                  "định dạng nào cũng có."
                ],
                "ans": 2,
                "exp": "Đây là các định dạng tài liệu E-Learning trên hệ thống."
              },
              {
                "q": "Mục tiêu môn học nhằm mục đích:",
                "opts": [
                  "là quá trình học tập người học phải đạt được sau khi kết thúc môn học.",
                  "là kết quả người học phải đạt được sau khi kết thúc môn học.",
                  "là kết quả của môn học với điểm số bao nhiêu.",
                  "nhằm cung cấp kiến thức mô tả về môn học cho sinh viên."
                ],
                "ans": 1,
                "exp": "Mục tiêu môn học nhằm mục đích cung cấp các kiến thức, kỹ năng cần thiết cho sinh viên đạt được một kết quả nào đó."
              },
              {
                "q": "Chủ thể nào cung cấp LMS?",
                "opts": [
                  "Nhà quản lý.",
                  "Công ty.",
                  "Cá nhân và tổ chức.",
                  "Trung tâm."
                ],
                "ans": 2,
                "exp": "Cá nhân có thể là các giảng viên đưa nội dung bài giảng lên hệ thống hoặc tổ chức như: trường học, trung tâm, doanh nghiệp..."
              },
              {
                "q": "Lớp học “no E-learning” được xếp vào loại hình lớp học?",
                "opts": [
                  "Lớp học E-learning.",
                  "Lớp học truyền thống.",
                  "Lớp học có kết hợp với E-Learning.",
                  "Lớp học hiện đại."
                ],
                "ans": 1,
                "exp": "Theo phân loại của hội đồng nghiên cứu E-Learning (Mỹ), đây là kiểu loại lớp học truyền thống."
              },
              {
                "q": "Trong học tập e-learning nội dung học tập thường được truyền tải qua các phương tiện nào?",
                "opts": [
                  "máy tính, đầu VCD, TV.",
                  "bảng, phấn, máy chiếu.",
                  "tài liệu đa phương tiện, Video, Audio, ppt, ebook,...",
                  "trên máy tính cá nhân PC."
                ],
                "ans": 2,
                "exp": "Nội dung học tập E-Learning phải là các file tài liệu đa phương tiện."
              },
              {
                "q": "Các lớp học E-Learning được xây dựng dựa trên phương tiện hoặc công nghệ nào?",
                "opts": [
                  "Dựa trên các phương tiện thông tin đại chúng như: báo chí, loa đài",
                  "Dựa trên công nghệ thông tin và truyền thông",
                  "Dựa trên các thiết bị số như webcam, điện thoại di động",
                  "Dựa trên các công cụ như phấn bảng và sách giáo trình"
                ],
                "ans": 1,
                "exp": "E-Learning (Electronic Learning) là phương thức học tập trực tuyến được xây dựng và vận hành dựa trên nền tảng công nghệ thông tin và truyền thông (CNTT & TT)."
              }
            ]
          },
          "chuong-4": {
            "title": "Chương 4: Quy trình và phương pháp học E-Learning (17 câu)",
            "questions": [
              {
                "q": "Mục tiêu của môn học KHÔNG nhằm:",
                "opts": [
                  "cung cấp các mô tả về môn học.",
                  "chỉ ra sự thay đổi về kiến thức, kỹ năng và thái độ mà bạn cần đạt được sau khi hoàn thành từng bài hoặc cả môn học.",
                  "cung cấp cho sinh viên những khái niệm cơ bản và kiến thức cần đạt được sau mỗi môn học.",
                  "cung cấp cho sinh viên những kỹ năng, kiến thức cần thiết."
                ],
                "ans": 0,
                "exp": "Mục tiêu môn học nhằm mục đích cung cấp các kiến thức, kỹ năng cần thiết cho sinh viên đạt được một kết quả nào đó."
              },
              {
                "q": "Quy trình học E-Learning bao gồm 04 bước, đó là những bước nào?",
                "opts": [
                  "Đăng ký lớp học, tìm hiểu thông tin lớp học, thảo luận, thi kết thúc học phần.",
                  "Đăng ký lớp học, tìm hiểu thông tin lớp học, học tập, ôn tập và thi kết thúc học phần.",
                  "Đăng ký lớp học, làm bài trắc nghiệm, theo dõi bài giảng, thi kết thúc học phần.",
                  "Thảo luận nhóm, tìm hiểu thông tin lớp học, học tập, thi kết thúc học phần."
                ],
                "ans": 1,
                "exp": "Quy trình học E-Learning bao gồm 03 bước sau:\n(1) Đăng ký lớp học.\n(2) Tìm hiểu thông tin lớp học.\n(3) Học tập.\n(4) Ôn tập và thi kết thúc học phần"
              },
              {
                "q": "Quy trình học E-Learning bao gồm 04 bước, đó là: Đăng ký lớp học, tìm hiểu thông tin lớp học, học tập, ôn tập và thi kết thúc học phần. Theo bạn việc nắm vững mục tiêu môn học thuộc bước nào trong quy trình trên?",
                "opts": [
                  "Không thuộc bước nào trong quy trình học e-learning.",
                  "Tìm hiểu thông tin lớp học.",
                  "Đăng ký lớp học.",
                  "Học tập."
                ],
                "ans": 1,
                "exp": "Để học tập tốt bạn cần tìm hiểu và nắm vững các thông tin của lớp học E-Learning. Những thông tin này bao gồm:\n• Mục tiêu của môn học.\n• Danh sách giảng viên, trợ giảng, cố vấn học tập và bạn cùng lớp.\n• Kế hoạch học tập.\n• Danh sách học liệu được cung cấp"
              },
              {
                "q": "Khi sử dụng Voice Cam, tốc độ đường truyền cần:",
                "opts": [
                  "tốc độ nào cũng được",
                  "trung bình",
                  "cao",
                  "thấp"
                ],
                "ans": 1,
                "exp": "Voice Cam cần đường truyền tốc độ trung bình để truyền tải âm thanh."
              },
              {
                "q": "Các bài luyện tập trắc nghiệm không tính điểm trên trang chủ của lớp học được sử dụng vào mục đích chính là gì?",
                "opts": [
                  "Thi cử",
                  "Tiếp thu bài giảng",
                  "Thảo luận",
                  "Thực hành"
                ],
                "ans": 3,
                "exp": "Lớp học E-Learning tổ chức các bài thực hành đa dạng phù hợp nhất với nội dung kiến thức và điều kiện học tập của bạn. Các hình thức thực hiện chính sẽ là: Làm các bài trắc nghiệm khách quan không tính điểm."
              },
              {
                "q": "Đâu là hình thức tiếp thu bài giảng chính trong các lớp học truyền thống?",
                "opts": [
                  "Thông qua học liệu được cung cấp trên Website.",
                  "Thông qua đĩa CD học liệu.",
                  "Thông qua buổi học trực tiếp.",
                  "Thông qua các bài giảng trực tiếp qua mạng Internet."
                ],
                "ans": 2,
                "exp": "Đối với lớp học truyền thống việc học tập được tiến hành trực tiếp (mặt giáp mặt). Giảng viên sẽ trực tiếp truyền tải các nội dung kiến thức tới sinh viên."
              },
              {
                "q": "Để biết chính xác thời gian kết thúc môn học, sinh viên cần nắm vững thông tin nào dưới đây?",
                "opts": [
                  "Danh sách học liệu được cung cấp.",
                  "Kế hoạch học tập.",
                  "Danh sách giảng viên, trợ giảng, cố vấn học tập và bạn cùng lớp.",
                  "Mục tiêu của môn học."
                ],
                "ans": 1,
                "exp": "Đối với lớp học E-Learning, kế hoạch học tập luôn luôn được xác định rõ ràng và được thông báo tới từng sinh viên. Kế hoạch học tập sẽ bao gồm những thông tin sau:\n• Nội dung kiến thức cần tiếp thu theo từng tuần (hoặc tháng).\n• Thời điểm nhận và nộp các bài tập về nhà.\n• Thời điểm khai giảng môn học; thời điểm phụ đạo và thời điểm thi kết thúc môn học.\n• Thời gian giải đáp thắc mắc trực tuyến của các giảng viên theo từng tuần. Trong những thời gian này bạn sẽ nhận được giải đáp thắc mắc tức thì từ giảng viên."
              },
              {
                "q": "Trao đổi đồng bộ là hình thức trao đổi:",
                "opts": [
                  "trực tiếp.",
                  "theo thời gian ảo.",
                  "offline.",
                  "gián tiếp."
                ],
                "ans": 0,
                "exp": "Trao đổi đồng bộ chính là hình thức trao đổi trực tiếp."
              },
              {
                "q": "Diễn đàn lớp học là hình thức trao đổi:",
                "opts": [
                  "trực tuyến.",
                  "kết hợp đồng bộ và không đồng bộ.",
                  "không đồng bộ.",
                  "đồng bộ."
                ],
                "ans": 2,
                "exp": "Đây là hình thức trao đổi không đồng bộ, không theo thời gian thực."
              },
              {
                "q": "Video cam là hình thức trao đổi:",
                "opts": [
                  "theo thời gian thực.",
                  "truyền hình gián tiếp.",
                  "truyền hình trực tiếp.",
                  "theo thời gian ảo."
                ],
                "ans": 0,
                "exp": "Video cam là hình thức trao đổi theo thời gian thực."
              },
              {
                "q": "Luyện tập trước thi:",
                "opts": [
                  "giới hạn số lần làm bài.",
                  "lấy điểm cao nhất của các lần làm bài.",
                  "sẽ lấy điểm trung bình của mỗi lần làm bài.",
                  "không giới hạn số lần làm bài và không lấy điểm."
                ],
                "ans": 3,
                "exp": "Luyện tập trước thi không giới hạn số lần làm bài và không lấy điểm."
              },
              {
                "q": "Bài tập kỹ năng thường áp dụng cho:",
                "opts": [
                  "từng sinh viên.",
                  "nhóm sinh viên.",
                  "từng tổ.",
                  "từ 5 -10 sinh viên."
                ],
                "ans": 0,
                "exp": "Bài tập kỹ năng đánh giá kỹ năng của từng sinh viên."
              },
              {
                "q": "Thư điện tử là hình thức trao đổi:",
                "opts": [
                  "đồng bộ.",
                  "trực tuyến.",
                  "không đồng bộ.",
                  "kết hợp đồng bộ và không đồng bộ."
                ],
                "ans": 2,
                "exp": "Đây là hình thức trao đổi không đồng bộ, không theo thời gian thực."
              },
              {
                "q": "Bài tập nhóm sẽ được giao cho:",
                "opts": [
                  "một sinh viên thực hiện.",
                  "một nhóm thực hiện.",
                  "một sinh viên nộp bài.",
                  "một nhóm sinh viên cùng nộp bài."
                ],
                "ans": 1,
                "exp": "Một nhóm sinh viên sẽ cùng thực hiện bài tập nhóm, sau khi hoàn thành, nhóm trưởng sẽ nộp bài tập nhóm lên hệ thống."
              },
              {
                "q": "Các hoạt động trên lớp học E-Learning bao gồm mấy hoạt động?",
                "opts": [
                  "3",
                  "4",
                  "2",
                  "5"
                ],
                "ans": 1,
                "exp": "Theo giáo trình Nhập môn Internet và E-Learning, các hoạt động học tập chính trên lớp học E-Learning gồm 4 hoạt động: tiếp thu bài giảng, thảo luận/trao đổi, thực hành/làm bài tập và kiểm tra đánh giá."
              },
              {
                "q": "Thực hành qua phần mềm mô phỏng giúp sinh viên học trên mạng:",
                "opts": [
                  "giúp sinh viên đỡ phải đi lại thực hành trên trung tâm.",
                  "dễ hiểu trong quá trình học tập trên lớp.",
                  "giúp sinh viên hiểu biết hơn bài học và có thêm kinh nghiệm thực tế.",
                  "trực quan hơn và dễ hiểu hơn trong quá trình học tập thay vì chỉ có lý thuyết."
                ],
                "ans": 3,
                "exp": "Phần mềm mô phỏng giúp minh họa quy trình và hiện tượng sinh động, từ đó giúp sinh viên học trực quan hơn và dễ hiểu hơn thay vì chỉ đọc lý thuyết thuần túy."
              },
              {
                "q": "Trong bài tập kỹ năng, sinh viên nộp bài bằng cách:",
                "opts": [
                  "gửi email cho giảng viên.",
                  "gửi trực tiếp trên hệ thống học tập.",
                  "gửi cho quản lý học tập.",
                  "gửi cho nhóm trưởng, nhóm trưởng tập hợp và gửi trực tiếp lên hệ thống."
                ],
                "ans": 1,
                "exp": "Bài tập kỹ năng là bài tập cá nhân đánh giá kỹ năng của từng sinh viên, vì vậy sinh viên tự thực hiện và nộp bài trực tiếp lên hệ thống học tập E-Learning."
              }
            ]
          },
          "chuong-5": {
            "title": "Chương 5: Hướng dẫn sử dụng hệ thống E-Learning (10 câu)",
            "questions": [
              {
                "q": "Để có thể đăng nhập vào các lớp học trực tuyến của chương trình Uneti-Onschool sinh viên cần 2 thông tin nào dưới đây?",
                "opts": [
                  "Email, số điện thoại.",
                  "Email, mật khẩu.",
                  "Họ và tên, chứng minh thư.",
                  "Tên đăng nhập, mật khẩu."
                ],
                "ans": 3,
                "exp": "Sau khi đăng ký, bạn đã có một tài khoản để đăng nhập vào website E-Learning. Sử dụng tài khoản này để đăng nhập:\nBước 1: Bạn truy cập vào trang WEB. Trên giao diện website có ô đăng nhập.\nBước 2: Bạn nhập tên đăng nhập và mật khẩu mà bạn đã đăng ký trên website và nhấp chuột vào nút “Đăng nhập” để đăng nhập vào website E-Learning."
              },
              {
                "q": "Bài tập trắc nghiệm trực tuyến được sử dụng với mục đích chính là gì?",
                "opts": [
                  "Tạo môi trường giúp sinh viên trao đổi và thảo luận kiến thức.",
                  "Cung cấp công cụ giúp sinh viên tự đánh giá kiến thức của chính mình.",
                  "Tạo hứng thú học tập cho sinh viên.",
                  "Truyền tải nội dung kiến thức tới sinh viên."
                ],
                "ans": 1,
                "exp": "Trong quá trình học, sinh viên cần làm các trắc nghiệm trực tuyến. Các bài trắc nghiệm này có thể là bài luyện tập không tính điểm hoặc bài kiểm tra có tính điểm. Các bài tập trắc nghiệm này được sử dụng với mục đích cung cấp cho sinh viên công cụ tự đánh giá kiến thức của chính mình."
              },
              {
                "q": "Khi sử dụng Website của chương trình Uneti-Onschool, sinh viên KHÔNG thể làm gì?",
                "opts": [
                  "Tìm kiếm lớp học.",
                  "Thay đổi mật khẩu.",
                  "Thay đổi tên đăng nhập.",
                  "Thay đổi thông tin cá nhân."
                ],
                "ans": 2,
                "exp": "Sau khi đăng nhập Website sinh viên có thể:\n+ Thay đổi thông tin cá nhân và mật khẩu.\n+ Tìm kiếm lớp học của bạn.\n+ Truy nhập vào lớp học.\n+ Tra cứu Danh sách Giảng viên, Trợ giảng và Bạn cùng lớp.\n+ Đọc tài liệu dạng HTML, PDF, DOC, SCORM.\n+ Nộp bài tập về nhà.\n+ Giải đáp thắc mắc và trao đổi nhóm.\n+ Làm bài trắc nghiệm trực tuyến."
              },
              {
                "q": "Khi theo dõi bài giảng đa phương tiện, bạn không thể thực hiện thao tác nào sau đây?",
                "opts": [
                  "Xóa bài giảng.",
                  "Di chuyển giữa các nội dung học tập.",
                  "Tạm dừng bài giảng.",
                  "Tìm kiếm từ vựng."
                ],
                "ans": 0,
                "exp": "Trong khi theo dõi nội dung bài học bạn cần quan tâm nhất đến các vấn đề sau:\n• Chỉnh âm lượng cho vừa phải.\n• Di chuyển giữa các nội dung học tập (ví dụ xem lại màn hình trước).\n• Chỉnh độ lớn của cửa sổ: Chỉnh độ lớn của cửa sổ cho vừa phải.\n• Ghi chép: các điểm ghi nhớ đối với nội dung.\n• Tìm kiếm: tìm kiếm từ vựng.\n• Tạm dừng bài giảng: quan trọng khi Bạn muốn dừng lại để suy nghĩ hoặc nhìn rõ hơn công thức, hình vẽ."
              },
              {
                "q": "Trong quá trình sử dụng diễn đàn lớp học, sinh viên không thể thực hiện thao tác nào dưới đây?",
                "opts": [
                  "Cho điểm đánh giá chủ đề thảo luận.",
                  "Tạo chủ đề mới để thảo luận.",
                  "Xóa chủ đề thảo luận.",
                  "Tải tệp tin kèm theo nội dung thảo luận."
                ],
                "ans": 2,
                "exp": "Khi sử dụng diễn đàn sinh viên có thể: tạo mới, xem, trả lời thảo luận. Ngoài ra có một số chức năng khác như: đính kèm tệp tin, tìm kiếm, cho điểm đánh giá, sắp xếp."
              },
              {
                "q": "Chọn khẳng định SAI?",
                "opts": [
                  "Phần mềm Moodle giúp tổ chức các lớp học theo định dạng chủ đề hoặc tuần.",
                  "Phần mềm Moodle không cung cấp công cụ để làm việc theo nhóm.",
                  "Phần mền Moodle hỗ trợ các lớp học đăng tải nội dung học tập theo nhiều định dạng để tiện lợi cho việc phân phối nội dung.",
                  "Phần mềm Moodle mang đến nhiều công cụ hỗ trợ học tập khác như bài trắc nghiệm khách quan, công cụ đánh giá tiến độ học tập, và các tiện ích khác."
                ],
                "ans": 1,
                "exp": "Moodle tạo ra môi trường học tâp thân thiện. Giúp các trường học:\n• Đăng tải nội dung học tập theo nhiều định dạng để tiện lợi cho việc phân phối nội dung.\n• Tổ chức các lớp học theo định dạng chủ đề hoặc tuần.\n• Tổ chức môi trường tương tác thân thiện giữa giảng viên – sinh viên và sinh viên với sinh viên.\n• Mang đến nhiều công cụ hỗ trợ học tập khác như bài trắc nghiệm khách quan, công cụ đánh giá tiến độ học tập, công cụ để làm việc theo nhóm, các tiện ích khác."
              },
              {
                "q": "Khi xem dạng tài liệu nào dưới đây, máy tính của bạn KHÔNG cần phải cài đặt bất cứ phần mềm hỗ trợ nào?",
                "opts": [
                  "Tài liệu dạng HTML.",
                  "Tài liệu dạng DOC.",
                  "Tài liệu dạng PDF.",
                  "Tài liệu dạng PPT."
                ],
                "ans": 0,
                "exp": "Tài liệu dạng PDF: Máy tính của bạn phải được cài Adobe Reader.\nTài liệu dạng DOC: Bạn cần có chương trình Microsoft Word để đọc các tài liệu này.\nTài liệu dạng PPT: Bạn cần có chương trình Microsoft PowerPoint để đọc các tài liệu này.\nTài liệu dạng HTML: Bạn không cần phải cài đặt bất cứ phần mềm nào cả mà có thể xem được ngay."
              },
              {
                "q": "Sau khi đăng nhập thành công vào lớp học trên Website, sinh viên KHÔNG thể làm gì?",
                "opts": [
                  "Tham gia thảo luận trên diễn đàn.",
                  "Soạn thảo bài giảng.",
                  "Xem bài giảng đa phương tiện.",
                  "Làm bài tập trắc nghiệm."
                ],
                "ans": 1,
                "exp": "Sau khi đăng nhập thành công vào lớp học trên Website, sinh viên có thể :\n• Đọc tài liệu dạng HTML, PDF, DOC, SCORM.\n• Nộp bài tập về nhà.\n• Giải đáp thắc mắc và trao đổi nhóm thông qua diễn đàn.\n• Làm bài trắc nghiệm trực tuyến."
              },
              {
                "q": "SCORM là viết tắt của cụm từ tiếng Anh nào?",
                "opts": [
                  "Sharable Content Onion Reference Model.",
                  "Sharable Content Object Reference Model.",
                  "Setting Content Object Man.",
                  "Setting Content Object Reference Model."
                ],
                "ans": 1,
                "exp": "SCORM là viết tắt của Sharable Content Object Reference Model. Đối với học liệu dạng SCORM tốt nhất là xem trực tuyến trên trang chủ của lớp học. Dạng học liệu này mặc định được phần mềm Moodle hỗ trợ."
              },
              {
                "q": "Trong quá trình trao đổi và giải đáp thắc mắc, yếu tố nào sau đây KHÔNG phải là ưu điểm khi sử dụng diễn đàn?",
                "opts": [
                  "Câu hỏi của bạn sẽ được câu trả lời của nhiều người.",
                  "Bạn không có được câu trả lời ngay tức khắc.",
                  "Bạn có thể đặt câu hỏi bất cứ khi nào.",
                  "Bạn có thể đặt câu hỏi dù bạn đang ở đâu miễn là bạn có thể truy cập Internet."
                ],
                "ans": 1,
                "exp": "Với dịch vụ diễn đàn bạn có thể trao đổi và thảo luận mọi lúc mọi nơi. Các vấn đề của bạn sẽ nhận được các ý kiến đóng góp của nhiều người, bạn có thể chọn lựa ý kiến mà bạn thấy là đúng nhất. Tuy nhiên thông thường khi sử dụng diễn đàn, bạn không thể có được câu trả lời ngay lập tức."
              }
            ]
          }
        }
      }
    }
  }
};
