# Khung công nghệ DLT của Quỹ Kaia DLT

- **Loại tài liệu:** Khung công nghệ DLT
- **Phiên bản:** 2.0
- **Ngày:** Tháng 12 năm 2026
- **Luật áp dụng:** Quy định về Nền tảng Công nghệ Sổ cái Phân tán (DLT) của ADGM năm 2023
- **Được phê duyệt bởi:** Nghị quyết của Hội đồng thành phố ngày 21 tháng 12 năm 2026
- **Được đăng tại:** [https://docs.kaia.io/kaiatech/kaia-dlt-framework/](https://docs.kaia.io/kaiatech/kaia-dlt-framework/)

**Tải xuống:**

- [Quỹ Kaia DLT — Khung công nghệ DLT phiên bản 2.0 (PDF)](pathname:///files/kaia-dlt-framework-v2.0.pdf)
- Phiên bản trước: [Khung DLT v1.0 (PDF)](pathname:///files/kaia-dlt-framework-v1.0.pdf), đã bị thay thế vào ngày 21 tháng 12 năm 2026

## 1. Mục đích và phạm vi

Khung DLT này (“Khung”) được Quỹ Kaia DLT (“Quỹ”) thiết lập theo Quy định về các Quỹ DLT của ADGM năm 2023 (“Quy định”), cụ thể là Phụ lục: Phần Định nghĩa trong đó, và căn cứ vào Điều lệ của Quỹ DLT ngày 16 tháng 8 năm 2024 ("Điều lệ").

Khung quy định này là một văn bản quản trị độc lập, tách biệt với Sách Trắng và Điều lệ, quy định việc sử dụng và giám sát Công nghệ Sổ cái Phân tán (“DLT”) của Quỹ DLT.

Tài liệu này mô tả các hệ thống DLT được Quỹ DLT sử dụng, vai trò và trách nhiệm của Quỹ DLT cũng như các nhà cung cấp bên thứ ba liên quan đến các hệ thống đó, các biện pháp bảo mật về mặt tổ chức và kỹ thuật hiện có nhằm bảo vệ tính toàn vẹn của các hệ thống, các quy trình kiểm toán bảo mật định kỳ, cùng với các cơ chế kiểm soát phiên bản và công bố nhằm đảm bảo Khung tiêu chuẩn luôn được cập nhật và có thể truy cập công khai.

Khung hướng dẫn này được Hội đồng Quỹ DLT thông qua bằng Nghị quyết của các thành viên Hội đồng theo Điều 24 của Điều lệ và Khoản 25(3) của Quy chế, và có thể được sửa đổi theo các thủ tục quy định tại Khoản 8 của Khung hướng dẫn này.

Cơ sở pháp lý: Các khoản 7(1)(d), 23, 24 và 25 của Quy định; Phụ lục: Các định nghĩa trong Quy định (định nghĩa về “Khung DLT”); Các điều 11, 22 và 24 của Điều lệ. Quy ước soạn thảo: Các tham chiếu đến “Mục [số]” mà không có thêm bất kỳ định nghĩa nào khác trong Khung pháp lý này đều đề cập đến các Quy định; các tham chiếu đến các điều khoản của Hiến chương được ghi rõ là “Điều [số] của Hiến chương”, nhằm tránh mọi sự nhầm lẫn giữa hai văn bản này, vốn sử dụng các số mục trùng lặp cho các nội dung khác nhau.

## 2. Các định nghĩa

Trong khuôn khổ của Khung này, các thuật ngữ sau đây có ý nghĩa được quy định dưới đây. Các thuật ngữ không được định nghĩa trong văn bản này sẽ có ý nghĩa được quy định trong Quy chế hoặc Điều lệ.

| Thuật ngữ                                              | Định nghĩa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Điều lệ                                                | Điều lệ Quỹ Kaia DLT ngày 16 tháng 8 năm 2024, đã được sửa đổi định kỳ theo các điều khoản của Điều lệ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Hội đồng / Hội đồng Quỹ DLT                            | Cơ quan quản lý của Quỹ DLT, bao gồm các Ủy viên Hội đồng, được thành lập theo Điều lệ. Không nên nhầm lẫn với Hội đồng Quản trị KAIA được đề cập dưới đây.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Thành viên Hội đồng                                    | Một thành viên của Hội đồng Quỹ DLT.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Vấn đề được ủy quyền                                   | Các quyết định liên quan đến Hội đồng Quản trị KAIA, như được quy định tại Phụ lục 2 của Hiến chương.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| DLT                                                    | Công nghệ sổ cái phân tán, theo định nghĩa tại Quy định về Nền tảng Công nghệ Sổ cái Phân tán (DLT) của ADGM năm 2023.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Khung công nghệ DLT                                    | Tài liệu này, đã được Hội đồng Quỹ DLT phê duyệt và được sửa đổi định kỳ theo quy định tại Mục 8 của tài liệu này.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Người sáng lập                                         | Quỹ Finschia DLT (Số đăng ký tại ADGM: 15682) và Kaia Labs Limited (trước đây có tên là Klaytn Foundation Limited) (Số đăng ký tại Singapore: 202019424C).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Nền tảng                                               | Quỹ Kaia DLT, được thành lập theo Quy định về các Quỹ DLT của ADGM năm 2023.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Sự cố                                                  | Theo định nghĩa tại Mục 6.6.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Kế hoạch ứng phó sự cố                                 | Theo định nghĩa tại Mục 6.6.1.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Công ty IS                                             | Công ty An ninh Thông tin: một công ty an ninh thông tin có uy tín được chỉ định để thực hiện các cuộc Kiểm toán An ninh đối với Công nghệ Sổ cái Phân tán (DLT) và Khung Công nghệ DLT của Quỹ DLT, theo quy định tại Khoản 7(1)(d) của Quy chế.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Hội đồng Quản trị KAIA (GC)         | Cơ quan quản trị của Mạng lưới KAIA bao gồm các chủ sở hữu token đủ điều kiện, những người thực hiện đầy đủ các nghĩa vụ vận hành của người xác thực và đáp ứng các yêu cầu riêng về tư cách và đăng ký của GC được nêu trong Sách trắng. Các thành viên của Hội đồng Quản trị KAIA được ủy quyền thảo luận, đệ trình các đề xuất và bỏ phiếu về các Vấn đề được ủy quyền theo Phụ lục 2 của Điều lệ. Chỉ riêng tư cách là người xác thực không đủ để trở thành thành viên của GC hay có quyền biểu quyết trong việc quản trị. Các quyết định của Hội đồng Quản trị KAIA vẫn phải chịu sự xem xét và, trong trường hợp cần thiết, quyền phủ quyết của Hội đồng Quỹ DLT                                                                 |
| Mạng lưới KAIA                                         | Nền tảng blockchain công khai của Quỹ DLT.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Token KAIA                                             | Token tiện ích gốc trên blockchain của Mạng lưới KAIA. Mã chứng khoán: KAIA.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| KVM                                                    | Máy ảo Kaia (Kaia Virtual Machine), một môi trường thực thi được phát triển dựa trên Máy ảo Ethereum (EVM), được sử dụng để thực thi các hợp đồng thông minh trên Mạng KAIA.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Sự kiện được giám sát                                  | Theo định nghĩa tại Mục 6.5.3                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Các hệ thống được giám sát                             | Theo định nghĩa tại Mục 6.5.1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Nhà điều hành nút                                      | Một cá nhân hoặc tổ chức chịu trách nhiệm vận hành và bảo trì một nút trên Mạng KAIA. Trách nhiệm của một Nhà điều hành nút phụ thuộc vào loại nút được điều hành và vai trò của nút đó trong Khung này. Việc vận hành một nút, xét riêng lẻ, không tự động mang lại tư cách Người xác thực, tư cách thành viên GC hay quyền biểu quyết trong cơ chế quản trị.                                                                                                                                                                                                                                                                                                                                                                         |
| Cơ quan đăng ký                                        | Giám đốc Cơ quan Đăng ký Thị trường Toàn cầu Abu Dhabi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Quy định                                               | Quy định về Nền tảng Công nghệ Sổ cái Phân tán (DLT) của ADGM năm 2023, đã được sửa đổi theo từng thời kỳ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Vấn đề (các vấn đề) được dành riêng | Các quyền hoặc thẩm quyền của Hội đồng Quỹ DLT, như được quy định tại Phụ lục 1 của Điều lệ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Nghị quyết của các ủy viên hội đồng                    | Một quyết định được Hội đồng Quỹ DLT thông qua theo các quy định về số lượng thành viên tối thiểu và đa số cần thiết được nêu trong Điều lệ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Kiểm toán an ninh                                      | Một cuộc kiểm toán do Công ty IS thực hiện nhằm đánh giá và xác nhận tính toàn vẹn, tính bảo mật và tính nhất quán của Công nghệ sổ cái phân tán (DLT) và Khung công nghệ DLT của Quỹ DLT so với các thực tiễn tốt nhất hiện hành, theo quy định tại Khoản 23(4) và Khoản 25(3) của Quy chế cũng như Điều 22 của Điều lệ.                                                                                                                                                                                                                                                                                                                                                                                     |
| Hợp đồng hệ thống                                      | Một hợp đồng thông minh quản lý hoặc hỗ trợ một phần của giao thức Mạng KAIA, bao gồm thông tin về các nhà xác thực và quản lý trạng thái tham gia, việc đặt cược và quản trị, như được mô tả chi tiết hơn trong Mục 3.2 của Khung này.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Chủ sở hữu token                                       | Các chủ sở hữu token KAIA, như đã nêu trong Sách trắng và Điều lệ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Báo cáo về kinh tế học token                           | Bài viết về kinh tế học token của Quỹ DLT được công bố dưới dạng một phần trong Sách trắng.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Bộ xác thực                                            | Một nhà điều hành nút tham gia vào hoạt động của Mạng KAIA theo các yêu cầu về staking và vận hành được nêu trong Sách trắng. Một Validator đang hoạt động vẫn giữ tư cách Validator và tham gia vào quá trình đạt đồng thuận, trong khi một Validator không hoạt động vẫn giữ tư cách Validator nhưng không tham gia vào quá trình đạt đồng thuận. Tính đủ điều kiện và trạng thái hoạt động của người xác thực được xác định theo Sách trắng và giao thức. Vai trò vận hành mạng lưới của một Validator khác biệt với vai trò ra quyết định quản trị của một thành viên GC. Chỉ riêng tư cách là người xác thực không đủ để trở thành thành viên của GC hay có quyền biểu quyết trong việc quản trị. |
| Báo cáo chính thức                                     | Bản báo cáo kỹ thuật về blockchain Kaia ban hành vào tháng 8 năm 2024, đã được sửa đổi theo từng thời điểm.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

## 3. Phạm vi phủ sóng của DLT và dấu vết trên chuỗi

Phần này trình bày về công nghệ sổ cái phân tán được Quỹ DLT sử dụng, các hợp đồng thông minh được triển khai thay mặt cho Quỹ, các thông số kỹ thuật của KAIA Token, cũng như các cơ chế kiểm soát hoặc quản lý trên mạng lưới liên quan.

### 3.1 Công nghệ sổ cái phân tán hiện đang được sử dụng

Hiện tại, Quỹ DLT đang hoạt động trên Mạng KAIA, một blockchain Lớp 1 công khai, tương thích với Máy ảo Ethereum (EVM), được hình thành từ việc tích hợp hai mạng chính Klaytn và Finschia trước đây. Mạng lưới KAIA mở cửa cho các nhà khai thác đáp ứng các yêu cầu về đặt cược và vận hành đã được quy định tham gia với tư cách là Người xác thực.

Mạng KAIA sử dụng một phiên bản tối ưu hóa của cơ chế Istanbul Byzantine Fault Tolerance (IBFT), kết hợp các nguyên tắc của Practical Byzantine Fault Tolerance (PBFT) đã được điều chỉnh để phù hợp với cơ chế đồng thuận trên blockchain. Các loại nút chính của hệ thống này là Nút đồng thuận (CN), do các Validator vận hành và chịu trách nhiệm tạo khối cũng như đạt được sự đồng thuận, và Nút điểm cuối (EN), có chức năng xử lý các yêu cầu từ bên ngoài. Những người đề xuất khối được lựa chọn thông qua một Hàm ngẫu nhiên có thể xác minh (VRF) nhằm giảm khả năng dự đoán và tăng cường khả năng chống lại các cuộc tấn công từ chối dịch vụ có chủ đích.

Để duy trì cả tính mở trong việc tham gia lẫn sự ổn định trong hoạt động, Mạng lưới quản lý điều kiện đủ tư cách của các Validator và việc tham gia vào quá trình đạt đồng thuận thông qua các yêu cầu về staking và đánh giá hiệu suất dựa trên VRank. Các trình xác thực đang hoạt động được lựa chọn theo chính sách mạng và các quy tắc giao thức hiện hành. Quỹ liên tục theo dõi mức độ tham gia của các Validator và tình trạng của Mạng lưới, đồng thời phối hợp thực hiện các biện pháp cần thiết theo Khung này để ứng phó với các sự cố bất thường trong hoạt động hoặc các sự cố an ninh.

Tính đến ngày ban hành Thỏa thuận khung này, các đặc tính hiệu suất được báo cáo của Mạng KAIA là: thông lượng giao dịch khoảng 4.000 giao dịch mỗi giây; thời gian tạo khối khoảng một giây; và tính cuối cùng của giao dịch được xác nhận ngay lập tức sau khi khối được hoàn thành. Các hợp đồng thông minh được thực thi thông qua Máy ảo Kaia (“KVM”) – một biến thể của Máy ảo Ethereum, hỗ trợ ngôn ngữ lập trình Solidity và các bộ công cụ phát triển tương thích.

### 3.2 Cơ sở dữ liệu hợp đồng thông minh

Bảng dưới đây là danh mục các Hợp đồng Hệ thống cốt lõi mà Quỹ triển khai, kiểm soát hoặc quản lý, cùng với các loại hợp đồng liên quan hỗ trợ hoạt động không cần xin phép.

Các hợp đồng đặt cược dành riêng cho trình xác thực và các hợp đồng ủy quyền công khai được phân loại theo loại hợp đồng và cơ cấu quản lý chung. Các lần triển khai riêng lẻ có thể được xác định thông qua sổ đăng ký trên chuỗi và hồ sơ nhà máy liên quan, cũng như các công cụ xác minh chính thức. Việc sửa đổi sổ đăng ký này phải tuân theo Điều 8.3 của Khung quy định này.

| Hợp đồng / Loại                                   | Mạng            | Tiêu chuẩn / Thông số kỹ thuật                        | Chức năng                                                                                                                                                                | Khám phá / Tham khảo                                                                  |
| ------------------------------------------------- | --------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Sổ địa chỉ phiên bản 2                            | Mạng chính KAIA | [KIP-290](https://kips.kaia.io/KIPs/kip-290); KIP-286 | Quản lý thông tin về người xác thực và ứng viên, các khóa BLS và trạng thái tham gia.                                                                    | Xem [Phụ lục A](#a1-addressbookv2).                                   |
| GovParam                                          | Mạng chính KAIA | [KIP-81](https://kips.kaia.io/KIPs/kip-81)            | Các cửa hàng đã phê duyệt các thay đổi về thông số mạng cho ứng dụng từ khối kích hoạt được chỉ định.                                                    | [GovParam](https://kaiascan.io/en/address/0x362976cc2ef6751de6bf6008e3e90e1e02deca51) |
| Bỏ phiếu                                          | Mạng chính KAIA | [KIP-81](https://kips.kaia.io/KIPs/kip-81)            | Hỗ trợ các đề xuất quản trị và việc bỏ phiếu của các thành viên GC đủ điều kiện; tích hợp với công cụ theo dõi việc đặt cược tương ứng.                  | [Bỏ phiếu](https://kaiascan.io/en/address/0xca4ef926634a530f12e55a0aee87f195a7b22aa3) |
| StakingTrackerV3                                  | Mạng chính KAIA | KIP-81; [KIP-290](https://kips.kaia.io/KIPs/kip-290)  | Theo dõi thông tin về việc đặt cược (staking) và GC được sử dụng để xác định tư cách tham gia quản trị và tính toán quyền biểu quyết. | Xem [Phụ lục A](#a4-stakingtrackerv3).                                |
| CnStakingV4                                       | Mạng chính KAIA | [KIP-290](https://kips.kaia.io/KIPs/kip-290); KIP-287 | Quản lý việc đặt cược và rút tiền của các trình xác thực.                                                                                                | Xem [Phụ lục A](#a5-cnstakingv4).                                     |
| PublicDelegation (Phiên bản 2) | Mạng chính KAIA | [KIP-290](https://kips.kaia.io/KIPs/kip-290); KIP-163 | Hỗ trợ việc ủy quyền công khai, thu hồi ủy quyền và ủy quyền lại kết hợp với các hợp đồng đặt cược của người xác thực.                                   | Xem [Phụ lục A](#a6-publicdelegation-v2).                             |

Quyền quản lý và nâng cấp của Quỹ đối với các Hợp đồng Hệ thống phải tuân theo các biện pháp kiểm soát quản lý khóa và chữ ký đa phương được mô tả tại Mục 6.2. Quyền hạn hoạt động riêng của các đơn vị xác thực và việc thực thi theo giao thức được phân biệt rõ ràng với quyền hạn quản lý của Quỹ.

Các hợp đồng mới hỗ trợ hoạt động không cần xin phép, cũng như việc thay thế hoặc sửa đổi các hợp đồng hiện có, phải được ghi nhận trong sổ đăng ký này và Phụ lục A theo quy định tại Mục 8.3.

## 4. Sự phù hợp giữa cơ chế quản trị và Điều lệ

Phần này trình bày cách thức quản trị các hệ thống DLT của Quỹ DLT được thực hiện phù hợp với Điều lệ và Quy chế.

### 4.1 Cơ cấu tổ chức và quản trị

Cơ cấu tổ chức và quản trị của Quỹ, như được quy định trong Điều lệ, bao gồm Hội đồng Quỹ DLT, các Nhà sáng lập, Người giám hộ (nếu và khi được bổ nhiệm) và các Chủ sở hữu token. Trong Mạng lưới KAIA, vai trò vận hành của các Validator được phân biệt rõ ràng với quyền ra quyết định quản trị của Hội đồng Quản trị KAIA (GC) – một cơ quan độc lập, tách biệt với Hội đồng Quỹ DLT.

Các thành viên mạng lưới đáp ứng các tiêu chí về đặt cược và vận hành đã được quy định có thể tham gia với tư cách là Người xác thực. Ngược lại, việc tham gia GC phải tuân theo các điều kiện đủ tư cách và thủ tục đăng ký riêng biệt đã được quy định. Trong khi các thành viên Hội đồng Quản trị (GC) đảm nhận toàn bộ trách nhiệm điều hành với tư cách là Người xác thực, họ thảo luận, đề xuất và bỏ phiếu về các Vấn đề được ủy quyền được quy định tại Phụ lục 2 của Điều lệ. Việc đạt được hoặc duy trì tư cách Validator thôi thì chưa đủ để trở thành thành viên của GC hoặc có quyền biểu quyết trong cơ chế quản trị. Việc bỏ phiếu về các vấn đề được ủy quyền phải được Hội đồng Quỹ DLT xác nhận theo quy định tại khoản 18(d) của Điều lệ và mục 27(4)(b)(iii) của Quy chế.

Việc tham gia GC và duy trì tư cách thành viên được quy định bởi Sách Trắng và các chính sách quản trị có liên quan. Việc tham gia mới phải tuân thủ các yêu cầu về thông tin đăng ký cũng như các thủ tục xác minh và kiểm tra chính thức. Các thành viên GC phải liên tục thực hiện các nhiệm vụ của mình với tư cách là Validator trong hoạt động, đồng thời tích cực tham gia vào quá trình quản trị. Bất kỳ trường hợp nào bị tước tư cách Validator hoặc vi phạm các tiêu chuẩn thành viên GC đều sẽ dẫn đến việc tự động hạ cấp hoặc bị loại bỏ chính thức theo các thủ tục quản trị đã được thiết lập.

Các quyết định của GC vẫn phải chịu sự xem xét và, trong trường hợp cần thiết, quyền phủ quyết của Hội đồng Quỹ DLT theo Điều 18(d) của Điều lệ và các Quyền phủ quyết được quy định tại Điều 11 của Điều lệ.

Khung quy định này không quy định lại các yêu cầu về cơ cấu thành viên, việc bổ nhiệm, số lượng thành viên tối thiểu để họp hoặc quy định về biểu quyết của Hội đồng Quỹ DLT hoặc Hội đồng Quản trị KAIA; những vấn đề này được điều chỉnh hoàn toàn bởi Điều lệ và, đối với việc tham gia của các chủ sở hữu token, bởi Sách Trắng.

### 4.2 Quy trình phê duyệt và sửa đổi khung DLT

Khung quy định này đã được Hội đồng Quỹ DLT phê duyệt, và bất kỳ sự điều chỉnh nào đối với khung quy định này đều phải được Hội đồng Quỹ DLT phê duyệt thông qua Nghị quyết của các thành viên Hội đồng, theo quy định tại các Khoản 24(a) và 24(b) của Hiến chương và Khoản 25(3) của Quy chế. Việc sửa đổi Khung này là một Vấn đề thuộc thẩm quyền riêng của Hội đồng Quỹ DLT theo Phụ lục 1(ii) của Hiến chương. Không cần có nghị quyết của các chủ sở hữu token để thông qua việc sửa đổi Khung thỏa thuận này, mặc dù Hội đồng Quỹ DLT vẫn có quyền quyết định tham vấn Hội đồng Quản trị KAIA hoặc cộng đồng chủ sở hữu token nói chung khi thấy phù hợp.

Bất kỳ bản cập nhật nào đối với Khung này đều phải được xác nhận trước tiên thông qua một cuộc Kiểm toán An ninh trước khi được Hội đồng Quỹ DLT phê duyệt, theo quy định tại Khoản 24(b) của Điều lệ và Khoản 25(3) của Quy chế.

Hội đồng Quỹ DLT sẽ thực hiện Quyền phủ quyết của mình theo Khoản 11(a)(ii) của Điều lệ đối với bất kỳ quyết định nào, bao gồm cả quyết định của Hội đồng Quản trị KAIA, có thể dẫn đến hậu quả bất lợi do một cuộc tấn công vào Khung này gây ra.

### 4.3 Kiểm soát thay đổi đối với các hệ thống DLT

Các thay đổi đối với các tham số của Mạng KAIA được thực thi thông qua Hợp đồng hệ thống GovParam. Một đề xuất quản trị yêu cầu thay đổi tham số mạng được gửi kèm theo một giao dịch gọi hàm GovParam. Sau khi đề xuất được phê duyệt, một bên được ủy quyền sẽ thực hiện giao dịch, và các Validator sẽ đọc và áp dụng giá trị tham số mới kể từ khối kích hoạt được chỉ định trở đi theo cách thức phi tập trung và được thực thi tự động.

Các thành viên GC quyết định các thông số mạng thông qua quy trình quản trị trên chuỗi, trong khi các Validator độc lập xác minh và áp dụng các thay đổi đã được phê duyệt vào giao thức. Thiết kế này kết nối quá trình ra quyết định quản trị với việc triển khai kỹ thuật, đồng thời duy trì sự tách biệt chặt chẽ về mặt vận hành giữa những người có quyền biểu quyết trong quản trị và các trình xác thực nút.

Cơ chế này chính là quy trình kiểm soát thay đổi kỹ thuật đối với các hệ thống DLT được đề cập tại Mục 1 của Khung này. Quy trình tổ chức để thảo luận, đệ trình và bỏ phiếu về các đề xuất quản trị đã được mô tả trong Sách Trắng và sẽ không được trình bày lại ở đây.

### 4.4 Nâng cấp giao thức và hard fork

Các bản nâng cấp giao thức và hard fork ảnh hưởng đến Mạng KAIA sẽ được quản lý thông qua một quy trình có kiểm soát, bao gồm đánh giá kỹ thuật, đảm bảo an ninh, các thủ tục quản trị và việc kích hoạt mạng được phối hợp.

Quy trình chung như sau:

1. **Đề xuất và Đánh giá kỹ thuật**

   Các thay đổi kỹ thuật, bao gồm việc nâng cấp giao thức và hard fork, có thể được đề xuất thông qua các quy trình phát triển kỹ thuật đã được thiết lập của Mạng KAIA. Các thay đổi quan trọng ảnh hưởng đến các thông số kỹ thuật của giao thức, quy tắc đồng thuận hoặc hành vi cốt lõi của mạng phải, khi thích hợp, được ghi chép và xem xét thông qua một Đề xuất Cải tiến Kaia (KIP), trong đó nêu rõ mục đích kỹ thuật, thông số kỹ thuật, thiết kế và tác động tiềm tàng. Các thay đổi mã nguồn tương ứng được đề xuất, xem xét và quản lý thông qua các kho lưu trữ mã nguồn dựa trên GitHub của Quỹ và quy trình Pull Request. Việc rà soát kỹ thuật được thực hiện dựa trên mục đích, phạm vi và tác động đến mạng trước hoặc song song với quá trình triển khai mã nguồn.

2. **Xem xét và phê duyệt về quản trị**

   Các đề xuất thay đổi liên quan đến các quyết định về phát triển bền vững và duy trì Mạng lưới KAIA, các sửa đổi về tỷ lệ lạm phát hoặc tỷ lệ phân phối, hoặc các vấn đề khác thuộc phạm vi “Các vấn đề được ủy quyền” theo Điều lệ sẽ được xem xét và bỏ phiếu thông qua quy trình quản trị của Hội đồng Quản trị KAIA. Tất cả các quyết định như vậy vẫn phải chịu sự xem xét và khả năng Hội đồng Quỹ DLT thực hiện quyền phủ quyết.

3. **Phát triển, Kiểm thử và Đảm bảo an ninh**

   Sau khi được ban lãnh đạo chính thức phê duyệt, mã nguồn bản phát hành thử nghiệm (release candidate) đã hoàn thiện sẽ được triển khai thông qua quy trình phát triển phần mềm do Quỹ quản lý và phải trải qua các bước rà soát mã nguồn, kiểm thử và xác thực. Theo quy định tại Mục 7, các bản nâng cấp giao thức quan trọng và các đợt hard fork phải được một công ty an ninh thông tin (IS) độc lập tiến hành kiểm toán an ninh chính thức.

4. **Phát hành, Lập lịch và Kích hoạt**

   Sau khi hoàn tất các yêu cầu đánh giá về mặt kỹ thuật, quản trị và an ninh có liên quan, phần mềm đó sẽ được phân phối thông qua quy trình phát hành do Quỹ kiểm soát. Trong trường hợp cần kích hoạt mạng lưới một cách có phối hợp, bao gồm cả trường hợp hardfork, phải xác định và thông báo trước về khối kích hoạt được chỉ định hoặc điểm kích hoạt thích hợp khác để các Validator có đủ thời gian thực hiện các bản cập nhật phần mềm cần thiết và các công tác chuẩn bị vận hành.

5. **Thông tin liên lạc và cập nhật tài liệu**

   Các bản nâng cấp giao thức quan trọng và các đợt hard fork sẽ được thông báo qua các kênh chính thức do Quỹ chỉ định tới các Validator, Hội đồng Quản trị KAIA và các bên liên quan khác, tùy theo từng trường hợp cụ thể. Trong trường hợp sự thay đổi đó đòi hỏi phải sửa đổi Khung quy định này, Sách Trắng, Sổ đăng ký Hợp đồng thông minh hoặc bất kỳ Tài liệu công bố liên quan nào khác, thì các thủ tục sửa đổi, công bố và nộp hồ sơ áp dụng được quy định tại Mục 8 sẽ được áp dụng.

Trong trường hợp cần phải thay đổi quy trình khẩn cấp để ứng phó với một sự cố an ninh nghiêm trọng hoặc sự gián đoạn mạng, việc thay đổi đó có thể được xử lý theo các thủ tục khẩn cấp được mô tả tại Mục 6.6.3.

## 5. Chức năng và trách nhiệm

Phần này nêu rõ vai trò và trách nhiệm của từng thực thể tham gia hoặc hỗ trợ công tác quản trị công nghệ sổ cái phân tán (DLT) của Quỹ DLT. Mỗi đơn vị đều có những trách nhiệm liên quan đến việc ứng phó sự cố, như được mô tả chi tiết hơn tại Mục 6.6.2.

| Thực thể                                                                                                                                     | Vai trò                                                                                                                                                                                                                                              | Các trách nhiệm cụ thể liên quan đến DLT                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hội đồng Quỹ DLT (Các thành viên Hội đồng)                                                                                | Cơ quan quản lý của Quỹ DLT. Các quyết định được thông qua bằng Nghị quyết của Hội đồng.                                                                                                                             | Phê duyệt Khung DLT ban đầu và mọi sửa đổi theo Nghị quyết của Hội đồng; thực hiện quyền phủ quyết đối với các quyết định có thể làm tổn hại đến tính toàn vẹn của Khung DLT; bổ nhiệm Công ty CNTT (sau lần bổ nhiệm đầu tiên).                                                                                                                                                                                     |
| Các nhà sáng lập (Quỹ Finschia DLT; Kaia Labs Limited (trước đây có tên là Klaytn Foundation Limited)) | Các nhà sáng lập của Quỹ DLT.                                                                                                                                                                                                        | Đặt lịch hẹn đầu tiên với Công ty IS;                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Bộ xác thực                                                                                                                                  | Nhà điều hành nút tham gia vào hoạt động mạng theo các yêu cầu đã được quy định trong Sách trắng                                                                                                                                                     | Quản lý cơ sở hạ tầng nút độc lập và các khóa vận hành; tham gia vào quá trình tạo khối và xác minh sự đồng thuận dựa trên trạng thái hoạt động được quy định trong giao thức; đồng thời thực hiện các hành động vận hành cần thiết cho việc nâng cấp mạng, hard fork và ứng phó sự cố.                                                                                                                                                 |
| Hội đồng Quản trị KAIA (GC)                                                                                               | Các thành viên mạng lưới đủ điều kiện đảm nhận trách nhiệm vận hành với tư cách là Người xác thực (Validator) đồng thời đáp ứng các tiêu chí cụ thể về đăng ký và quản trị của GC được quy định trong Sách trắng. | Ngoài việc thực hiện đầy đủ các nghĩa vụ hoạt động của Validator, còn phải đệ trình các đề xuất, tham gia bỏ phiếu trên chuỗi về các vấn đề được ủy quyền, duy trì thông tin đăng ký GC tuân thủ quy định, đồng thời đáp ứng các tiêu chuẩn tham gia liên tục để duy trì tư cách thành viên theo các chính sách quản trị hiện hành.                                                                                                     |
| Nhà cung cấp dịch vụ doanh nghiệp                                                                                                            | Cung cấp các dịch vụ thư ký doanh nghiệp và dịch vụ liên quan đến trụ sở đăng ký cho Quỹ DLT.                                                                                                                                        | Hỗ trợ việc nộp hồ sơ theo quy định, bao gồm việc nộp Khung quy định này và bất kỳ sửa đổi nào cho Cơ quan Đăng ký trong vòng mười bốn (14) ngày kể từ khi sửa đổi đó có hiệu lực, theo quy định tại Khoản 25(4) của Quy chế; và việc nộp các báo cáo Kiểm toán An ninh cho Cơ quan Đăng ký khi được yêu cầu, theo quy định tại Khoản 7(1)(d) của Quy định. |
| Công ty An ninh Thông tin (IS Company)                                                                                    | Đã chỉ định một công ty chuyên về an ninh thông tin; công ty này có uy tín và được Cơ quan Đăng ký chấp thuận (Khoản 7(1)(d) của Quy định).                                 | Tiến hành các cuộc kiểm toán an ninh hàng năm; ban hành các báo cáo xác nhận Khung DLT tuân thủ các thực tiễn tốt nhất; ban hành các báo cáo ủng hộ Cơ quan đăng ký khi cần thiết.                                                                                                                                                                                                                                                      |

Lưu ý: Các thực thể được xác định trong Sách Trắng là các đối tác trong hệ sinh thái nhưng không đảm nhận vai trò quản trị hoặc kỹ thuật cụ thể liên quan đến công nghệ sổ cái phân tán (DLT) sẽ không được liệt kê trong bảng này. Để có mô tả đầy đủ về các mối quan hệ trong hệ sinh thái của Quỹ DLT, xin tham khảo Sách Trắng.

## 6. Các biện pháp an ninh và kỹ thuật

Phần này mô tả các biện pháp về tổ chức, kỹ thuật và an ninh mà Quỹ DLT áp dụng để bảo vệ tính toàn vẹn và an ninh của công nghệ DLT và Khung công nghệ DLT của mình, theo quy định tại Khoản 23(4) của Quy chế.

### 6.1 Bảo mật hợp đồng thông minh

KVM hỗ trợ tất cả các mã lệnh (opcode) của Máy ảo Ethereum (EVM) và cung cấp các hợp đồng được biên dịch sẵn bổ sung dành riêng cho Mạng KAIA, được gán địa chỉ theo dải giảm dần bắt đầu từ 0x03ff để tránh xung đột với các hợp đồng được biên dịch sẵn tiêu chuẩn của EVM. Các hợp đồng hệ thống được phân loại nội bộ ở mức độ bảo mật cao nhất.

Cơ chế đồng thuận của Mạng KAIA mang lại lớp bảo vệ bổ sung ở cấp độ giao thức: những người đề xuất khối được lựa chọn một cách ngẫu nhiên thông qua Hàm Ngẫu nhiên Có thể Xác minh, giúp giảm thiểu rủi ro trước các cuộc tấn công từ chối dịch vụ có chủ đích; đồng thời, cơ chế đồng thuận IBFT đảm bảo tính cuối cùng ngay lập tức mà không xảy ra phân nhánh ngay khi khối được thống nhất, do quá trình xác thực và đồng thuận diễn ra tại mỗi khối.

### 6.2 Quản lý khóa và các cơ chế chữ ký đa bên

Các hợp đồng hệ thống được quản lý theo cơ chế đa chữ ký. Các khóa ký được bảo vệ thông qua các biện pháp lưu giữ riêng biệt và có kiểm soát; đồng thời, các giao dịch hành chính phải tuân thủ ngưỡng phê duyệt đa chữ ký áp dụng và các quy trình ký có kiểm soát.

### 6.3 Các biện pháp bảo mật trong tổ chức

Quỹ duy trì các biện pháp kiểm soát an ninh kỹ thuật và tổ chức chặt chẽ như sau:

#### (a) Kiểm soát truy cập và xác thực

Quỹ áp dụng cơ chế Kiểm soát truy cập dựa trên vai trò (RBAC) theo nguyên tắc đặc quyền tối thiểu. Xác thực đa yếu tố (MFA) bắt buộc được áp dụng trên tất cả các hệ thống vận hành và quản trị quan trọng. Các phiên làm việc của người dùng được quản lý thông qua việc áp dụng thời gian chờ bắt buộc và yêu cầu xác thực lại; đồng thời, quyền truy cập sẽ bị thu hồi ngay lập tức khi nhân viên rời khỏi tổ chức hoặc được điều chuyển sang vị trí khác.

#### (b) Phân chia nhiệm vụ

Các nhiệm vụ vận hành được phân chia nhằm ngăn chặn việc tập trung quyền hạn đối với các hệ thống quan trọng. Các chức năng phát triển giao thức và rà soát mã nguồn được tách biệt khỏi việc thực thi các quyền quản trị đối với các Hợp đồng Hệ thống. Các hành động quản trị quan trọng liên quan đến Hợp đồng Hệ thống bắt buộc phải có sự ủy quyền của nhiều bên thông qua cơ chế đa chữ ký, như được quy định tại Mục 6.2. và Phụ lục B – Được gửi riêng cho ADGM dưới dạng Phụ lục bảo mật.

#### (c) Bảo vệ chống lại các hành vi lừa đảo trực tuyến và kỹ thuật xã hội

Các thủ tục xác minh được áp dụng đối với tất cả các yêu cầu liên quan đến quyền hành chính, thay đổi cấu hình hệ thống, quỹ hoặc khóa mã hóa, bao gồm cả việc xác minh bắt buộc qua kênh thứ hai.

#### (d) Báo cáo sự cố

Nhân viên phải báo cáo ngay lập tức mọi trường hợp nghi ngờ thông tin đăng nhập bị xâm phạm, xâm nhập máy chủ hoặc hoạt động trái phép. Các quy trình ứng phó yêu cầu phải thực hiện các biện pháp ngăn chặn nhanh chóng, bao gồm thu hồi phiên làm việc, cấp lại thông tin đăng nhập, cách ly máy chủ và phân tích nhật ký hệ thống. Các quy trình chi tiết liên quan đến các sự cố ảnh hưởng đến mạng và giao thức DLT được trình bày riêng trong Mục 6.6: Ứng phó sự cố và duy trì hoạt động kinh doanh.

#### (e) Chương trình đào tạo về an ninh

Quỹ tổ chức các khóa đào tạo nâng cao nhận thức về an ninh mạng thường xuyên cho toàn thể nhân viên, bao gồm các nội dung như nhận diện các vụ lừa đảo qua email (phishing), các phương pháp xác thực đa yếu tố, quản lý khóa bảo mật và các quy trình báo cáo khẩn cấp.

### 6.4 Cơ sở hạ tầng kỹ thuật, các biện pháp kiểm soát trong quá trình phát triển và triển khai

Quỹ duy trì cơ sở hạ tầng kỹ thuật, phát triển phần mềm, triển khai và các biện pháp kiểm soát quản lý thay đổi nhằm bảo vệ tính toàn vẹn, an ninh và hoạt động đáng tin cậy của Mạng lưới KAIA cũng như các Hợp đồng Hệ thống trong phạm vi của Khung này.

Mạng KAIA áp dụng kiến trúc phát sóng đa kênh nhằm giảm thiểu tình trạng tắc nghẽn mạng. Các kênh truyền tải riêng biệt được phân bổ cho các giao dịch và các khối, nhằm đảm bảo các khối mới được tạo ra vẫn có thể tiếp tục được truyền tải kịp thời ngay cả trong những khoảng thời gian có tải giao dịch cao. Quỹ cũng duy trì các cơ chế giám sát để liên tục theo dõi Mạng lưới cũng như tình trạng hoạt động của cơ sở hạ tầng liên quan và các Validator.

#### (a) Cơ sở hạ tầng đám mây

Quỹ sử dụng Amazon Web Services (AWS) và Google Cloud Platform (GCP) để hỗ trợ hoạt động của Mạng lưới KAIA và các dịch vụ liên quan. Cơ sở hạ tầng đám mây được sử dụng để hỗ trợ các hoạt động mạng, các dịch vụ liên quan và các hệ thống kỹ thuật, trong đó môi trường đám mây phù hợp sẽ được lựa chọn dựa trên mục đích, các yêu cầu về an ninh và các yêu cầu vận hành của từng hệ thống.

Việc truy cập vào cơ sở hạ tầng sản xuất bị hạn chế và được quản lý theo các quy trình kiểm soát truy cập và bảo mật hiện hành của Quỹ, như được mô tả tại Mục 6.3. Vì lý do bảo mật, các thông tin chi tiết về tài khoản đám mây cá nhân, cấu hình máy chủ, kiến trúc mạng, khu vực và các cấu hình cơ sở hạ tầng chi tiết khác sẽ không được tiết lộ trong Khung này.

#### (b) Phát triển phần mềm và kiểm soát thay đổi

Mã nguồn của Mạng KAIA được quản lý thông qua các kho lưu trữ mã nguồn được kiểm soát và quy trình phát triển dựa trên Pull Request. Các thay đổi về mã nguồn phải trải qua quá trình rà soát và kiểm thử phù hợp với bản chất và tác động tiềm tàng của thay đổi đó trước khi được tích hợp vào bản phát hành chính thức.

Quỹ duy trì các biện pháp kiểm soát phát triển và thay đổi, bao gồm kiểm soát phiên bản mã nguồn, đánh giá mã nguồn bởi đồng nghiệp, các quy trình xây dựng và kiểm thử tự động, quản lý phiên bản phát hành, cũng như các biện pháp kiểm soát đối với những thay đổi quan trọng đối với mã nguồn và các sản phẩm phát hành.

Các thay đổi quan trọng ảnh hưởng đến sự đồng thuận, hành vi của giao thức hoặc các chức năng quan trọng khác của mạng sẽ phải trải qua quá trình rà soát và xác nhận kỹ thuật bổ sung. Khi cần thiết, những thay đổi quan trọng về giao thức hoặc thỏa thuận chung sẽ được ghi nhận thông qua quy trình đề xuất hoặc quy định kỹ thuật có liên quan, để có thể rà soát hành vi dự kiến cùng với việc triển khai tương ứng.

Các lỗ hổng bảo mật được xử lý thông qua các quy trình báo cáo và khắc phục có kiểm soát. Quỹ cũng duy trì các cơ chế công bố có trách nhiệm và chương trình thưởng lỗi nhằm phát hiện và khắc phục các lỗ hổng tiềm ẩn có thể ảnh hưởng đến Giao thức KAIA.

#### (c) Các biện pháp kiểm soát việc phát hành và triển khai

Quỹ sử dụng GitHub Actions làm môi trường CI/CD để hỗ trợ các quy trình tự động hóa việc xây dựng, kiểm thử và phát hành phần mềm. Các thay đổi quan trọng về phần mềm được phát hành sau khi hoàn tất các quy trình rà soát mã nguồn, kiểm thử và xác nhận áp dụng.

Các bản phát hành phần mềm và các thành phần liên quan đến bản phát hành được quản lý thông qua các quy trình phát hành có kiểm soát và được quản lý phiên bản. Khi cần thiết, các thay đổi quan trọng về giao thức sẽ được kiểm chứng trong môi trường không sản xuất trước khi được kích hoạt trên Mạng sản xuất.

Trong trường hợp một bản phát hành ảnh hưởng đến các Quy tắc Đồng thuận hoặc các hoạt động khác của Mạng lưới và đòi hỏi phải nâng cấp phần mềm của các Validator, Quỹ sẽ phối hợp với các Validator để thực hiện các biện pháp liên quan đến việc phát hành và nâng cấp nhằm đảm bảo quá trình chuyển đổi của Mạng lưới diễn ra ổn định.

Đối với các hoạt động triển khai liên quan đến AWS, GitHub Actions sử dụng các quyền truy cập có thời hạn ngắn dựa trên OIDC (OpenID Connect) để truy cập các tài nguyên AWS cần thiết, từ đó giảm sự phụ thuộc vào các khóa truy cập (Access Keys) tĩnh có thời hạn dài. Các hình ảnh Docker được phân phối thông qua các kho lưu trữ chính thức do Quỹ quản lý, và các thẻ phiên bản phát hành chính được quản lý thông qua các quy trình phát hành tự động nhằm giảm thiểu rủi ro do các thay đổi thủ công trái phép hoặc tùy tiện.

Các chức năng phát triển và rà soát mã nguồn được tách biệt khỏi việc thực thi các quyền quản trị thực chất đối với các Hợp đồng Hệ thống theo quy định tại Mục 6.3(b).

#### (d) Triển khai hợp đồng thông minh và quản lý thay đổi

Việc triển khai các Hợp đồng Hệ thống mới, cũng như các thay đổi quan trọng, nâng cấp, chuyển đổi hoặc thay thế các Hợp đồng Hệ thống hiện có, phải trải qua quá trình rà soát kỹ thuật, thử nghiệm và đánh giá an ninh phù hợp với chức năng và mức độ rủi ro của Hợp đồng liên quan trước khi triển khai vào môi trường sản xuất.

Việc triển khai Hợp đồng Hệ thống vào môi trường sản xuất phải được thực hiện thông qua các quy trình triển khai và phê duyệt do Quỹ kiểm soát, đồng thời phải có sự ủy quyền của một hoặc nhiều bên có thẩm quyền. Việc triển khai đó không được thực hiện chỉ dựa trên quyết định riêng của một nhà phát triển.

Trong trường hợp việc triển khai, nâng cấp hoặc di chuyển yêu cầu phải sử dụng quyền quản trị, các biện pháp kiểm soát Quản lý Khóa và Chữ ký Đa bên được mô tả tại Mục 6.2 sẽ được áp dụng. Trong khuôn khổ quy trình triển khai, Quỹ sẽ tiến hành xác minh thích hợp đối với Hợp đồng đã được triển khai, bao gồm — nếu có — Địa chỉ Hợp đồng, các thiết lập liên quan và quyền quản trị.

Các Hợp đồng Hệ thống mới được triển khai phải được ghi nhận trong Sổ đăng ký Hợp đồng Thông minh tại Mục 3.2 và Phụ lục A, đồng thời phải được đưa vào các thỏa thuận Giám sát sau triển khai có liên quan được mô tả tại Mục 6.5.

Việc nâng cấp, chuyển đổi hoặc thay thế các Hợp đồng Hệ thống hiện có phải tuân thủ các quy trình kiểm soát về phát triển, rà soát, phê duyệt và triển khai tương đương về cơ bản.

#### (e) Công cụ giám sát liên tục

Quỹ duy trì các biện pháp giám sát và cảnh báo liên tục nhằm theo dõi tình trạng của Mạng lưới KAIA và cơ sở hạ tầng liên quan, đồng thời phát hiện các sự cố vận hành hoặc các tình huống bất thường.

DataDog được sử dụng để thu thập và giám sát các chỉ số hoạt động chính trên toàn mạng và các hệ thống liên quan. Khi các điều kiện được định sẵn cho thấy có sự bất thường, các cảnh báo sẽ được gửi đến nhân viên vận hành phụ trách thông qua các kênh thông báo được chỉ định, bao gồm cả Slack.

Các quy định chi tiết về việc giám sát, cảnh báo và phát hiện sự cố sau khi triển khai được trình bày riêng trong Mục 6.5.

### 6.5 Sau khi triển khai hệ thống giám sát, cảnh báo và phát hiện sự cố

Phần này mô tả các biện pháp mà Quỹ DLT sử dụng để giám sát liên tục các hệ thống DLT và hợp đồng thông minh được nêu tại các Phần 3.1 và 3.2 của Khung này sau khi chúng được triển khai, phát hiện các hoạt động bất thường hoặc trái phép, và báo cáo lên cấp trên các sự kiện được phát hiện để có biện pháp xử lý. Các biện pháp này là một phần của các biện pháp tổ chức, kỹ thuật và an ninh do Quỹ DLT áp dụng nhằm bảo vệ tính toàn vẹn và an ninh của công nghệ DLT và Khung DLT của mình, theo quy định tại Khoản 23(4) của Quy chế, và phải được đánh giá trong mỗi đợt Kiểm toán An ninh hàng năm theo quy định tại Mục 7.3 của Khung này.

#### 6.5.1 Phạm vi giám sát

Quỹ DLT phải đảm bảo duy trì việc giám sát liên tục đối với từng hệ thống sau đây (gọi chung là “Các hệ thống được giám sát”):

- **Hợp đồng hệ thống và hợp đồng đăng ký.** Trạng thái trên chuỗi và các hoạt động liên quan của các hợp đồng và loại hợp đồng được liệt kê trong Mục 3.2 và Phụ lục A, bao gồm cụ thể: (i) việc thực hiện quyền hành chính và quyền nâng cấp của Quỹ; (ii) những thay đổi quan trọng đối với thông tin đăng ký của người xác thực, trạng thái tham gia và khóa BLS; (iii) các thay đổi tham số trong GovParam và sự tương ứng của chúng với các đề xuất quản trị đã được phê duyệt hợp lệ theo Mục 4.3; (iv) các thay đổi quan trọng liên quan đến tư cách đủ điều kiện tham gia GC và quyền tham gia quản trị; và (v) các sự cố bất thường liên quan đến bảo mật liên quan đến việc staking, ủy quyền công khai và các thành phần chia sẻ liên quan. Khi rà soát các sự kiện và xác định biện pháp ứng phó phù hợp, cần phân biệt rõ các hoạt động đăng ký và chuyển đổi trạng thái diễn ra theo quy trình thông thường với các hoạt động bất thường hoặc trái phép.
- **Địa chỉ thực thi đa chữ ký.** Tất cả các giao dịch đi được khởi tạo từ (các) địa chỉ mà từ đó các chức năng của Hợp đồng Hệ thống được thực thi. (các địa chỉ này được lưu giữ trong hồ sơ hoạt động bí mật của Quỹ), nhằm đảm bảo rằng bất kỳ giao dịch nào không xuất phát từ một buổi lễ ký kết được ủy quyền và tiến hành theo quy định tại Mục 6.2 đều được xác định và báo cáo lên cấp trên. Tất cả các hợp đồng được liệt kê tại Mục 3.2 đều nằm trong phạm vi giám sát.
- **Tình trạng hoạt động của mạng và cơ chế đồng thuận.** Tình trạng hoạt động của Mạng KAIA, bao gồm tính liên tục trong việc sản xuất khối và thời gian tạo khối, tính cuối cùng của giao dịch, mức độ tham gia và số lượng tối thiểu cần thiết của các Nút Đồng thuận, tính sẵn sàng của các Nút Đầu cuối, thông lượng giao dịch và tình trạng tắc nghẽn mempool, cũng như quá trình lan truyền ngang hàng trong kiến trúc phát sóng đa kênh được mô tả trong Phần 6.4.
- **Cơ sở hạ tầng do Quỹ DLT vận hành.** Các nút mạng, cơ sở hạ tầng đám mây, thiết bị ký (trong phạm vi có khả năng kỹ thuật để giám sát phù hợp với hình thức lưu trữ ngoại tuyến và cách ly của chúng theo Mục 6.2), kho lưu trữ và cơ sở hạ tầng kỹ thuật số hỗ trợ do Quỹ DLT vận hành hoặc được vận hành thay mặt cho Quỹ DLT, như được mô tả tại Mục 6.4.

  Cơ sở hạ tầng kỹ thuật chính do Quỹ trực tiếp vận hành hoặc quản lý được phân loại thành các nhóm sau:

  - **Mã nguồn và cơ sở hạ tầng kho lưu trữ:** Các kho lưu trữ trên GitHub và các môi trường quản lý mã nguồn liên quan được sử dụng để quản lý mã nguồn và lịch sử thay đổi của Mạng KAIA cùng các hệ thống liên quan.
  - **Cơ sở hạ tầng CI/CD:** Các môi trường CI/CD dựa trên GitHub Actions được sử dụng để tự động hóa các quy trình xây dựng, kiểm thử, phát hành và triển khai phần mềm.
  - **Hạ tầng đám mây:** Hạ tầng đám mây dựa trên Amazon Web Services (AWS) và Google Cloud Platform (GCP) được sử dụng để hỗ trợ các hoạt động mạng và các dịch vụ kỹ thuật liên quan.
  - **Cơ sở hạ tầng mạng và nút:** Các nút và cơ sở hạ tầng mạng liên quan do Quỹ trực tiếp quản lý nhằm hỗ trợ hoạt động của Mạng KAIA và giám sát tình trạng mạng.
  - **Cơ sở hạ tầng sản phẩm và container:** Các kho lưu trữ chính thức và cơ sở hạ tầng triển khai liên quan được sử dụng để quản lý và phân phối các sản phẩm phát hành và hình ảnh Docker.
  - **Hạ tầng giám sát và cảnh báo:** Hạ tầng giám sát dựa trên DataDog cùng các kênh thông báo được chỉ định, được sử dụng để liên tục theo dõi tình trạng và các chỉ số vận hành chính của mạng, các nút và các hệ thống liên quan.
  - **Cơ sở hạ tầng hỗ trợ vận hành:** Các hệ thống hỗ trợ kỹ thuật và vận hành khác cần thiết cho việc vận hành, triển khai và quản lý các hệ thống được mô tả ở trên.

  Các thành phần cơ sở hạ tầng này được quản lý theo các quy trình quản lý tài sản và kiểm soát truy cập nội bộ của Quỹ. Vì lý do bảo mật, các thông tin chi tiết như tài khoản đám mây cá nhân, ID dự án, tên máy chủ, địa chỉ IP, khu vực, cấu hình mạng và các thông tin chi tiết khác về tài sản sẽ không được tiết lộ trong Khung này. Quỹ duy trì riêng một danh mục cơ sở hạ tầng chi tiết nhằm phục vụ công tác quản lý nội bộ.
- **Thông tin tình báo về các mối đe dọa từ bên ngoài.** Các lỗ hổng bảo mật, các phương thức khai thác và thông tin tình báo về mối đe dọa đã được công bố công khai liên quan đến KVM, chuỗi công cụ Solidity, các bản phát hành phần mềm khách hàng và các thành phần phụ thuộc được Mạng KAIA sử dụng, cũng như các mạng tương thích với EVM tương tự.

#### 6.5.2 Các công cụ và phương pháp giám sát

Việc giám sát các Hệ thống được giám sát được thực hiện thông qua sự kết hợp của: (a) các công cụ giám sát tự động trên chuỗi được cấu hình để theo dõi các hợp đồng, địa chỉ và sự kiện được mô tả trong Mục 6.5.1; (b) hệ thống giám sát cơ sở hạ tầng và ứng dụng được triển khai trên toàn bộ cơ sở hạ tầng kỹ thuật số của DLT Foundation và, như được mô tả tại Mục 6.4, trên tất cả các Validator; và (c) việc rà soát và đối chiếu thủ công định kỳ do nhân viên được chỉ định tại Mục 6.5.5 thực hiện. Việc giám sát phải được thực hiện liên tục, 24 giờ mỗi ngày, 7 ngày mỗi tuần.

Quỹ sử dụng kết hợp các công cụ giám sát hạ tầng và các công cụ giám sát an ninh trên chuỗi để theo dõi liên tục Mạng Kaia về mặt hạ tầng kỹ thuật cũng như các hoạt động chính trên chuỗi.

**Giám sát mạng và hạ tầng**

Tình trạng mạng, các nút và cơ sở hạ tầng liên quan của Mạng KAIA được giám sát liên tục, chủ yếu thông qua DataDog.

Các lĩnh vực giám sát chính bao gồm:

- Sản lượng khối và tính khả dụng của mạng
- Trạng thái trình xác thực và nút
- Kết nối mạng và trạng thái kết nối ngang hàng
- Các chỉ số về tài nguyên và hiệu suất
- Các sự cố bất thường khác liên quan đến hoạt động mạng

Khi phát hiện sự cố bất thường dựa trên các điều kiện đã được xác định trước, cảnh báo liên quan sẽ được gửi đến nhân viên vận hành phụ trách thông qua các Kênh thông báo được chỉ định và, nếu cần thiết, sẽ được chuyển lên cấp trên theo các quy trình Ứng phó sự cố hiện hành.

**Giám sát trên chuỗi và hợp đồng thông minh**

Quỹ sử dụng Blockaid để giám sát các Hợp đồng Hệ thống quan trọng và các hoạt động trên chuỗi liên quan nhằm đảm bảo an ninh.

Blockaid được sử dụng để phát hiện các hoạt động bất thường và các mối đe dọa an ninh tiềm ẩn liên quan đến các hợp đồng thông minh quan trọng và các giao dịch trên chuỗi. Khi cần thiết, các nhân viên có liên quan sẽ rà soát và đánh giá các sự cố được phát hiện.

Phạm vi giám sát được xác định dựa trên mức độ quan trọng và hồ sơ rủi ro của các hệ thống liên quan, và có thể bao gồm việc thực hiện các chức năng quản trị, các giao dịch hợp đồng bất thường, cũng như các hoạt động trên chuỗi khác có liên quan đến an ninh.

**Cảnh báo và ứng phó**

Khi một công cụ giám sát phát hiện ra sự bất thường hoặc một sự cố an ninh tiềm ẩn, một cảnh báo sẽ được gửi đến các nhân viên có liên quan.

Nhân viên vận hành sẽ rà soát sự cố và, nếu cần thiết, thực hiện các biện pháp bao gồm:

- xem xét lại sự kiện và các bản ghi liên quan;
- kiểm tra các giao dịch trên chuỗi và hoạt động của hợp đồng;
- đánh giá tác động tiềm tàng và mức độ nghiêm trọng;
- chuyển vụ việc lên các nhân viên kỹ thuật hoặc an ninh có liên quan; và
- khởi động các quy trình Ứng phó sự cố phù hợp khi cần thiết.

**Việc sử dụng các dịch vụ giám sát của bên thứ ba**

Quỹ sử dụng các dịch vụ giám sát và bảo mật chuyên biệt của bên thứ ba, bao gồm DataDog và Blockaid, để hỗ trợ một số chức năng giám sát nhất định.

Các dịch vụ này hỗ trợ các hoạt động như thu thập và phân tích tình trạng mạng và hệ thống, phát hiện hoạt động trên chuỗi và tạo cảnh báo.

Tuy nhiên, ngay cả khi sử dụng các dịch vụ của bên thứ ba, trách nhiệm rà soát kết quả giám sát, xác định liệu có xảy ra Sự cố hay không, báo cáo lên cấp trên và đưa ra biện pháp ứng phó cuối cùng vẫn thuộc về Quỹ.

Thông qua các biện pháp này, Quỹ theo dõi cả tình trạng vận hành ở cấp độ hạ tầng lẫn các sự cố an ninh trên chuỗi nhằm phát hiện và ứng phó kịp thời với các sự cố vận hành tiềm ẩn hoặc các mối đe dọa an ninh.

#### 6.5.3 Cảnh báo và phân loại mức độ nghiêm trọng

Các cảnh báo tự động sẽ được tạo ra, mà không có sự chậm trễ không cần thiết, ngay khi phát hiện bất kỳ sự kiện nào sau đây (mỗi sự kiện được gọi là “Sự kiện được giám sát”): (a) bất kỳ giao dịch nào kích hoạt chức năng quản trị hoặc chức năng đa chữ ký của một Hợp đồng Hệ thống; (b) bất kỳ giao dịch nào từ một địa chỉ thực thi đa chữ ký mà không tương ứng với một nghi thức ký kết được ủy quyền; (c) bất kỳ thay đổi tham số nào trong GovParam mà không tương ứng với một đề xuất quản trị đã được phê duyệt đúng thủ tục; (d) bất kỳ thay đổi bất ngờ nào đối với tập hợp Validator hoặc sổ đăng ký khóa BLS; (e) gián đoạn sản xuất khối, mất tính cuối cùng hoặc suy giảm sự tham gia đồng thuận xuống dưới mức quorum theo yêu cầu của đồng thuận IBFT được mô tả trong Mục 3.1; (f) các nút hoặc cơ sở hạ tầng do Quỹ vận hành không khả dụng hoặc hiệu suất bị suy giảm; và (g) việc công bố lỗ hổng bảo mật hoặc khai thác được đánh giá là có liên quan đến các Hệ thống được giám sát.

Mỗi sự kiện được giám sát sẽ được phân loại mức độ nghiêm trọng ngay khi được phát hiện. Trừ khi có quy định khác theo các thủ tục nội bộ được đề cập tại Mục 6.5.5, các Sự kiện được giám sát sẽ được phân loại như sau: Nghiêm trọng (giao dịch trái phép thực tế hoặc nghi ngờ, thông tin khóa bị lộ, việc khai thác lỗ hổng trong Hợp đồng Hệ thống hoặc KVM, hoặc tình trạng mất khả năng sản xuất khối hoặc tính cuối cùng trên toàn mạng); Cấp độ Cao (sự suy giảm đáng kể về mức độ tham gia vào quá trình đồng thuận, tính sẵn sàng của nút hoặc chức năng của hợp đồng mà không có bằng chứng về việc bị xâm phạm); Cấp độ Trung bình (các sự cố bất thường cần được điều tra nhưng không gây ra tác động vận hành ngay lập tức); và Cấp độ Thấp (các sự kiện thông tin được ghi lại để phân tích xu hướng và rà soát định kỳ).

Quỹ liên tục theo dõi các sự kiện phát sinh từ Mạng lưới KAIA, cơ sở hạ tầng liên quan và các hoạt động trên chuỗi của các Hợp đồng Hệ thống, đồng thời phân loại các cảnh báo dựa trên bản chất của sự kiện và tác động tiềm tàng của nó.

**Cảnh báo về mạng và hạ tầng**

Từ góc độ mạng và hạ tầng, Quỹ theo dõi các chỉ số hoạt động chính như việc sản xuất khối, trạng thái của các Validator và Node, kết nối giữa các nút, sự thay đổi vòng, tính sẵn sàng của RPC, cũng như tính sẵn sàng của các dịch vụ quan trọng.

Khi các ngưỡng đã được định sẵn bị vượt quá hoặc phát hiện các tình huống có thể ảnh hưởng đến hoạt động bình thường của mạng, hệ thống sẽ gửi thông báo cảnh báo. Các cảnh báo được phân loại theo mức độ ảnh hưởng, từ các cảnh báo vận hành chung đến các sự cố nghiêm trọng.

Cụ thể, các loại sự cố sau đây được coi là các sự cố có mức độ nghiêm trọng cao hơn vì chúng có thể ảnh hưởng trực tiếp đến sự đồng thuận, quá trình tạo khối hoặc tính sẵn sàng của mạng:

- sự gián đoạn kéo dài hoặc suy giảm đáng kể trong sản lượng khối;
- các tình huống bất thường ảnh hưởng đến nhiều Validator hoặc Nút đồng thuận;
- sự gia tăng bất thường trong các vòng bỏ phiếu đồng thuận;
- các sự cố có thể ảnh hưởng đến Network Quorum hoặc khả năng duy trì sự đồng thuận; và
- các sự cố mất kết nối trên diện rộng ảnh hưởng đến các dịch vụ RPC hoặc dịch vụ mạng quan trọng.

**Cảnh báo về hợp đồng hệ thống trên chuỗi**

Quỹ theo dõi các sự kiện quan trọng và các hoạt động trên chuỗi của các Hợp đồng Hệ thống được xác định là thuộc phạm vi của Khung công nghệ sổ cái phân tán (DLT).

Các sự kiện trong Hợp đồng Hệ thống được phân loại theo mức độ quan trọng của chức năng liên quan và tác động tiềm tàng của chúng đối với an ninh. Các chức năng có khả năng tác động đến quyền hạn quản trị hoặc trạng thái mạng sẽ phải chịu mức độ giám sát an ninh cao hơn.

Một số ví dụ về các sự cố có thể được coi là có mức độ nghiêm trọng cao hơn bao gồm:

- các sự kiện liên quan đến quyền của chủ sở hữu hoặc quyền quản trị;
- thực hiện các chức năng hành chính quan trọng thông qua các thỏa thuận đa chữ ký;
- các thay đổi đối với Validator hoặc cấu hình mạng;
- các thay đổi đối với các thông số quản trị;
- đăng ký hoặc sửa đổi các khóa BLS;
- những thay đổi về quyền sở hữu hợp đồng hoặc thẩm quyền quản lý;
- các tương tác bất thường hoặc không mong đợi trong Hợp đồng Hệ thống; và
- các sự kiện khác có thể ảnh hưởng đáng kể đến Mạng lưới hoặc các tài sản do Quỹ quản lý.

Ngược lại, các sự kiện thường xuyên được dự kiến là một phần của hoạt động bình thường có thể được phân loại ở mức độ thấp hơn, và chỉ tiến hành rà soát bổ sung hoặc báo cáo lên cấp trên khi phát hiện các tình huống bất thường hoặc vi phạm các tiêu chí an ninh đã được xác định trước.

**Phân loại mức độ nghiêm trọng**

Mức độ nghiêm trọng của cảnh báo thường được xác định dựa trên các yếu tố bao gồm khả năng xảy ra sự cố, phạm vi ảnh hưởng, mức độ quan trọng của hệ thống bị ảnh hưởng và tác động tiềm tàng đối với Mạng hoặc các tài sản.

Phân loại chung sau đây được áp dụng:

| Mức độ nghiêm trọng       | Tiêu chí chung                                                                                                                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Quan trọng                | Các sự cố đòi hỏi phải có phản ứng ngay lập tức, chẳng hạn như sự gián đoạn đồng thuận, tác động đáng kể đến tính sẵn sàng của mạng, hoặc hoạt động quản trị trái phép liên quan đến các hợp đồng hệ thống quan trọng |
| Cao                       | Các sự kiện có thể gây ảnh hưởng đáng kể đến Mạng lưới hoặc các Hợp đồng Hệ thống quan trọng và đòi hỏi phải xem xét và phản hồi kịp thời                                                                             |
| Cảnh báo / Mức trung bình | Các sự cố nằm ngoài phạm vi hoạt động bình thường mà hiện tại vẫn chưa xác nhận được có ảnh hưởng ngay lập tức đến mạng hoặc an ninh hay không                                                                        |
| Thông tin / Mức độ thấp   | Các thay đổi trạng thái định kỳ hoặc các sự kiện cần được ghi chép và theo dõi trong quá trình vận hành                                                                                                               |

Đối với các sự kiện liên quan đến Hợp đồng Hệ thống, Quỹ áp dụng phương pháp tiếp cận thận trọng: các sự kiện liên quan đến quyền quản trị, Trạng thái Mạng, cấu hình Bộ xác thực, Quản trị hoặc các chức năng nhạy cảm về mặt bảo mật khác thường được gán mức độ nghiêm trọng cao hơn.

**Xem xét và chuyển cấp cảnh báo**

Khi một cảnh báo được phát sinh, nhân viên vận hành hoặc kỹ thuật có liên quan sẽ xem xét nguyên nhân, phạm vi ảnh hưởng và mức độ nghiêm trọng của sự cố.

Khi một sự cố được phân loại là “Nghiêm trọng” hoặc “Cấp cao”, sự cố đó sẽ được ưu tiên báo cáo lên các nhân viên kỹ thuật và an ninh có liên quan, và khi cần thiết.

Các cảnh báo được gửi đến nhân viên phụ trách thông qua hệ thống giám sát liên tục của Quỹ, và mức độ ưu tiên ứng phó được xác định dựa trên mức độ nghiêm trọng và tác động thực tế của sự cố liên quan.

#### 6.5.4 Phát hiện và báo cáo sự cố

Một sự kiện được giám sát được phân loại là “Nghiêm trọng” hoặc “Cao”, hoặc bất kỳ sự kiện nào khác mà nhân viên được nêu tại Mục 6.5.5 đánh giá một cách hợp lý là có dấu hiệu cho thấy sự xâm phạm thực tế hoặc nghi ngờ đối với tính toàn vẹn hoặc an ninh của DLT thuộc DLT Foundation hoặc của Khung này, sẽ được xử lý như một sự cố nghi ngờ và được báo cáo lên cấp trên mà không chậm trễ không cần thiết theo các quy trình ứng phó sự cốtheo Kế hoạch Ứng phó Sự cố được mô tả tại Mục 6.6.

Trong trường hợp một sự cố nghi ngờ có thể dẫn đến hậu quả bất lợi do một cuộc tấn công nhằm vào Khung thỏa thuận này gây ra, vấn đề đó phải được báo cáo lên Hội đồng Quỹ DLT mà không được chậm trễ một cách không cần thiết, để Hội đồng có thể xem xét việc thực hiện Quyền phủ quyết của mình theo Mục 4.2 của Khung thỏa thuận này và Điều 11 của Hiến chương.

#### 6.5.5 Vai trò, trách nhiệm và hồ sơ

Quỹ duy trì sự phân công vai trò và trách nhiệm rõ ràng giữa Nhóm DevOps, Nhóm Nòng cốt và Hội đồng Quỹ DLT liên quan đến việc giám sát và ứng phó với các cảnh báo.

**Đội ngũ DevOps**

Đội ngũ DevOps chịu trách nhiệm giám sát hàng ngày Mạng KAIA và cơ sở hạ tầng liên quan, cũng như việc rà soát ban đầu các cảnh báo.

Các nhiệm vụ chính của đơn vị này bao gồm:

- Giám sát mạng, nút mạng và hạ tầng
- Kiểm tra ban đầu và phân loại cảnh báo
- Đánh giá phạm vi và tác động đến hoạt động của các sự cố hoặc hiện tượng bất thường
- Kiểm tra các bản ghi liên quan và tình trạng hệ thống
- Thực hiện các biện pháp ứng phó ban đầu và khắc phục hậu quả khi cần thiết
- Chuyển các vấn đề lên Nhóm Lõi khi cần phân tích ở cấp độ Giao thức hoặc cấp độ Đồng thuận

Các vấn đề chung về cơ sở hạ tầng hoặc vận hành sẽ được Đội DevOps xử lý trước tiên. Trong những trường hợp cần phân tích kỹ thuật sâu hơn, Nhóm DevOps sẽ phối hợp với các nhóm kỹ thuật liên quan.

**Đội ngũ nòng cốt**

Nhóm Lõi chịu trách nhiệm phân tích và giải quyết các vấn đề kỹ thuật liên quan đến Giao thức KAIA, Cơ chế đồng thuận, Hợp đồng hệ thống và Ứng dụng khách lõi.

Trong trường hợp một Cảnh báo hoặc Sự cố được Đội DevOps chuyển lên cấp cao hơn được xác định là có liên quan đến Quy trình, Thỏa thuận chung hoặc Hợp đồng hệ thống, Đội Nòng cốt sẽ thực hiện các hoạt động bao gồm:

- Phân tích giao thức và hành vi đồng thuận
- Rà soát Hợp đồng hệ thống và Hoạt động trên chuỗi
- Phân tích Core Client và mã liên quan
- Hỗ trợ đánh giá tác động kỹ thuật và mức độ nghiêm trọng
- Xem xét các biện pháp khắc phục cần thiết, các biện pháp giảm thiểu rủi ro hoặc các biện pháp khôi phục
- Phối hợp với các đội ứng phó có liên quan để triển khai các giải pháp kỹ thuật trong trường hợp xảy ra sự cố nghiêm trọng

**Hội đồng Quỹ DLT**

Hội đồng Quỹ DLT không trực tiếp thực hiện các hoạt động giám sát hàng ngày, mà đảm nhận vai trò giám sát tổng thể và quản trị theo Khung DLT.

Các cảnh báo định kỳ hoặc cảnh báo vận hành được quản lý bởi các nhóm vận hành có liên quan. Tuy nhiên, các vấn đề có thể ảnh hưởng đáng kể đến sự ổn định và an ninh của Mạng lưới, các Hợp đồng Hệ thống do Quỹ quản lý, hoặc các nghĩa vụ tuân thủ quy định của Quỹ — bao gồm các Sự cố ở mức Độ nghiêm trọng Cao hoặc Rất cao — sẽ được báo cáo lên Hội đồng.

Khi cần thiết, Hội đồng sẽ xem xét các vấn đề bao gồm:

- Các sự cố đáng kể và tác động của chúng
- Các biện pháp giảm thiểu hoặc khắc phục có ý nghĩa
- Các vấn đề cần có quyết định về quản trị hoặc chính sách
- Các vấn đề có thể cần phải báo cáo cho cơ quan quản lý hoặc các bên liên quan bên ngoài
- Các biện pháp khắc phục cần thực hiện sau khi xảy ra sự cố

Tất cả các hồ sơ này phải được cung cấp cho Công ty IS khi cần thiết hoặc theo yêu cầu, và cho Cơ quan Đăng ký theo yêu cầu, phù hợp với Khoản 14(4) của Quy định. Quỹ DLT sẽ lưu giữ hồ sơ về các cảnh báo dẫn đến việc nâng cấp sự cố. Các hồ sơ liên quan đến các sự cố nghiêm trọng, bao gồm các cảnh báo có liên quan, mức độ nghiêm trọng đã được phân loại, các bước báo cáo lên cấp trên đã thực hiện, các biện pháp khắc phục đã áp dụng, cũng như các thay đổi về cấu hình giám sát hoặc ngưỡng liên quan, phải được lưu giữ trong thời hạn không dưới ba (3) năm.

#### 6.5.6 Rà soát và đảm bảo

Tính đầy đủ và hiệu quả của các biện pháp giám sát, cảnh báo và phát hiện sự cố được mô tả trong Mục 6.5 này, bao gồm phạm vi cảnh báo, ngưỡng cảnh báo và hiệu suất báo cáo lên cấp trên, phải: (a) được đánh giá trong mỗi đợt Kiểm toán An ninh hàng năm như một phần của phạm vi được quy định tại Mục 7.3 của Khung này; (b) được rà soát sau bất kỳ sự cố nghiêm trọng nào, bất kỳ việc triển khai hợp đồng thông minh mới hoặc sửa đổi đáng kể đối với hợp đồng thông minh hiện có được ghi nhận trong sổ đăng ký tại Mục 3.2, và bất kỳ thay đổi đáng kể nào đối với giao thức Mạng KAIA; và (c) được cập nhật khi cần thiết theo thủ tục sửa đổi được quy định tại Mục 8.3 của Khung này.

### 6.6 Ứng phó sự cố và duy trì hoạt động kinh doanh

Phần này mô tả các quy trình mà Quỹ DLT áp dụng để ứng phó với các sự cố ảnh hưởng đến tính toàn vẹn, tính bảo mật hoặc tính sẵn sàng của nền tảng DLT, các hợp đồng thông minh hoặc Khung này, cũng như các biện pháp mà Quỹ DLT thực hiện để duy trì tính liên tục của các hoạt động liên quan đến DLT trong trường hợp xảy ra gián đoạn. Các biện pháp này là một phần của các biện pháp tổ chức, kỹ thuật và an ninh được quy định tại Khoản 23(4) của Quy chế, và phải được đánh giá trong mỗi đợt Kiểm toán An ninh hàng năm theo quy định tại Mục 7.3 của Khung hướng dẫn này.

Trong khuôn khổ của Khung này, “Sự cố” được hiểu là bất kỳ sự kiện nào — dù được phát hiện thông qua các biện pháp giám sát được mô tả tại Mục 6.5 hay được xác định hoặc báo cáo theo cách khác — đã gây ảnh hưởng hoặc có thể dự kiến một cách hợp lý là sẽ gây ảnh hưởng đến: (a) tính toàn vẹn, bảo mật hoặc tính sẵn sàng của Mạng KAIA, KVM hoặc bất kỳ hợp đồng thông minh nào được liệt kê trong sổ đăng ký tại Mục 3.2; (b) tính bảo mật, tính toàn vẹn hoặc tính sẵn sàng của các khóa và các thỏa thuận đa chữ ký được mô tả tại Mục 6.2; (c) cơ sở hạ tầng kỹ thuật số của DLT Foundation được mô tả tại Mục 6.4; hoặc (d) tính chính xác, tính sẵn sàng hoặc tính toàn vẹn của Khung này như đã được công bố theo Mục 8.1. Các sự kiện được giám sát được phân loại là “Nghiêm trọng” hoặc “Cao” theo Mục 6.5.3 sẽ được coi là các sự cố nghi ngờ ngay khi được phát hiện.

#### 6.6.1 Kế hoạch ứng phó sự cố

Quỹ DLT sẽ duy trì và thường xuyên rà soát một kế hoạch ứng phó sự cố được lập thành văn bản (gọi tắt là “Kế hoạch Ứng phó Sự cố”) quy định việc ứng phó với các sự cố thông qua các giai đoạn sau: (a) phát hiện và báo cáo, thông qua các biện pháp giám sát và cảnh báo được mô tả tại Mục 6.5 và thông qua các kênh báo cáo nội bộ dành cho nhân viên, Người xác thực và nhà cung cấp dịch vụ; (b) phân loại và xếp hạng, áp dụng hệ thống phân loại mức độ nghiêm trọng được quy định tại Mục 6.5.3; (c) ngăn chặn, là các biện pháp tức thời nhằm hạn chế tác động của sự cố, bao gồm, nếu có, các biện pháp được mô tả tại Mục 6.6.3; (d) loại bỏ và khắc phục, là việc loại bỏ nguyên nhân gây ra sự cố và khắc phục các hệ thống và hợp đồng bị ảnh hưởng; (e) phục hồi, tức là khôi phục hoạt động bình thường, được xác minh dựa trên các mốc tham chiếu giám sát được mô tả tại Mục 6.5; và (f) rà soát sau sự cố, theo quy định tại Mục 6.6.5.

Quỹ duy trì một Kế hoạch Ứng phó Sự cố riêng biệt nhằm xử lý các sự cố vận hành, sự cố an ninh và các sự cố quan trọng khác có thể ảnh hưởng đến Mạng KAIA và cơ sở hạ tầng kỹ thuật liên quan.

Các quy trình này được ghi chép nội bộ dưới dạng “Hướng dẫn Ứng phó Sự cố Mainnet”, bao gồm các quy trình ứng phó nội bộ, phối hợp với Hội đồng Quản trị (GC), truyền thông với cộng đồng và hợp tác với các đối tác cơ sở hạ tầng trong hệ sinh thái, tùy thuộc vào bản chất của sự cố và các bên liên quan.

Quy trình Ứng phó sự cố thường bao gồm các giai đoạn sau:

1. Phát hiện — Phát hiện sự cố hoặc hiện tượng bất thường thông qua giám sát và cảnh báo
2. Thông báo — Thông báo về sự cố cho các nhân viên nội bộ có liên quan và các đội ứng phó
3. Giao tiếp — Giao tiếp với các bên liên quan dựa trên phạm vi và tác động của sự cố
4. Khôi phục — Phân tích nguyên nhân gốc rễ và triển khai các biện pháp giảm thiểu rủi ro, khôi phục hệ thống hoặc khôi phục mạng cần thiết
5. Theo dõi — Tiếp tục giám sát Mạng và Hệ thống sau khi khôi phục
6. Báo cáo sự cố — Tài liệu ghi chép về nguyên nhân, tác động, các biện pháp ứng phó và các biện pháp khắc phục
7. Đánh giá hồi cứu — Rà soát quy trình ứng phó và kết quả, đồng thời xác định các cải tiến cần thiết

Tùy thuộc vào loại và mức độ nghiêm trọng của sự cố, Nhóm DevOps, Nhóm nòng cốt cùng các nhân viên kỹ thuật và vận hành có liên quan khác sẽ tham gia vào quá trình ứng phó. Các sự cố ở mức độ nghiêm trọng cao hoặc cực kỳ nghiêm trọng phải tuân theo các quy trình báo cáo lên cấp trên phù hợp trong nội bộ.

**Tài liệu và Bảo mật**

Kế hoạch Ứng phó Sự cố được lưu trữ trong hệ thống tài liệu nội bộ có quyền truy cập hạn chế của Quỹ và không được công bố rộng rãi vì chứa thông tin nhạy cảm về mặt hoạt động và an ninh.

Các quy trình ứng phó chi tiết có thể bao gồm cơ cấu báo cáo lên cấp trên trong nội bộ, phân công vai trò và trách nhiệm, các quy trình khắc phục sự cố kỹ thuật, các quy trình liên lạc, cũng như các thông tin hoạt động nhạy cảm về mặt an ninh khác. Theo đó, Khung DLT này chỉ mô tả khung tổng thể về Ứng phó sự cố và các nguyên tắc chính của nó.

Thông qua phương pháp tiếp cận này, Quỹ đã thiết lập Khung quản trị và kiểm soát tổng thể cho công tác ứng phó sự cố trong Khung công nghệ sổ cái phân tán (DLT) công cộng, trong khi các thông tin vận hành chi tiết cần thiết cho việc ứng phó sự cố thực tế được bảo mật dưới sự kiểm soát truy cập phù hợp.

#### 6.6.2 Đội ứng phó sự cố và quy trình báo cáo lên cấp trên

Trách nhiệm thực hiện Kế hoạch Ứng phó Sự cố thuộc về Nhóm Ứng phó Sự cố do Chỉ huy Sự cố đứng đầu, dưới sự giám sát của Ban Lãnh đạo Quỹ (Trung tâm Điều hành), và bao gồm các đại diện được chỉ định từ các bộ phận DevOps, Kỹ thuật Cốt lõi, Phát triển Hệ sinh thái/Kinh doanh, Truyền thông, Pháp lý và An ninh, cũng như các Nhà điều hành Nút GC/Validator.

**Đội Ứng phó Sự cố**

Các vai trò và trách nhiệm chính như sau:

- **Tháp điều khiển / Ban lãnh đạo Quỹ:**
  - Chịu trách nhiệm chỉ đạo công tác ứng phó trên toàn Quỹ đối với các sự cố nghiêm trọng và triệu tập các cuộc họp khẩn cấp khi cần thiết. Ngoài ra, đơn vị này còn phối hợp với Hội đồng Quỹ DLT trong việc truyền thông và báo cáo lên cấp trên liên quan đến các sự cố mạng hoặc an ninh có tính chất nghiêm trọng.
- **Chỉ huy hiện trường:**
  - Chịu trách nhiệm chỉ đạo toàn bộ quy trình Ứng phó sự cố đối với các sự cố nghiêm trọng hoặc các sự cố có mức độ quan trọng tương đương. Chỉ huy hiện trường đánh giá mức độ nghiêm trọng và phạm vi ảnh hưởng, tổ chức các đội ứng phó cần thiết, đồng thời điều phối các hoạt động ứng phó kỹ thuật, khôi phục mạng lưới và liên lạc.
- **Đội ngũ DevOps:**
  - Thực hiện việc phát hiện và phân loại ban đầu các sự cố thông qua việc giám sát mạng và hạ tầng. Nhóm sẽ rà soát các bản ghi (Logs) và tình trạng hệ thống có liên quan, thực hiện các biện pháp ứng phó ban đầu, đồng thời chuyển vụ việc lên Nhóm Nòng cốt và Chỉ huy Sự cố khi cần tiến hành phân tích ở cấp độ Quy trình hoặc Thỏa thuận.
  - Đội DevOps cũng thực hiện các hoạt động khắc phục sự cố liên quan đến hoạt động của mạng và các nút. Khi cần thiết, hệ thống sẽ phối hợp với các Validator và các nhà điều hành nút GC để thực hiện các thao tác như khởi động lại nút, đồng bộ hóa lại, thay đổi cấu hình, khôi phục bản nhị phân hoặc các biện pháp khắc phục sự cố mạng khác.
- **Nhóm nòng cốt / Phân tích và giải quyết nguyên nhân:**
  - Phân tích các nguyên nhân kỹ thuật liên quan đến Giao thức KAIA, Cơ chế đồng thuận, Ứng dụng khách cốt lõi và Hợp đồng hệ thống. Khi cần thiết, nhóm sẽ chuẩn bị các bản vá khẩn cấp (Hotfixes), bản cập nhật cho khách hàng (Client Updates) hoặc các biện pháp giảm thiểu kỹ thuật khác, đồng thời hỗ trợ giải quyết sự cố.
- **Đội ngũ Biz:**
  - Trong trường hợp một sự cố ảnh hưởng đến các sàn giao dịch, tổ chức, các ứng dụng phi tập trung (DApps) lớn hoặc các đối tác kinh doanh/hệ sinh thái khác, Nhóm Kinh doanh sẽ thông báo tình trạng sự cố, phạm vi ảnh hưởng và tiến độ khắc phục cho các đối tác liên quan, đồng thời phối hợp thực hiện các biện pháp cần thiết.
- **Nhóm Phát triển Hệ sinh thái:**
  - Trong trường hợp một sự cố ảnh hưởng đến các nhà cung cấp RPC, trình khám phá, ví hoặc các đối tác cơ sở hạ tầng khác trong hệ sinh thái, Nhóm Eco có trách nhiệm liên lạc với các đối tác cơ sở hạ tầng liên quan, cung cấp thông tin về tình trạng mạng và các biện pháp kỹ thuật cần thiết, đồng thời điều phối việc ứng phó.
- **Chức năng cộng đồng / giao tiếp:**
  - Trong trường hợp một sự cố ảnh hưởng đến người dùng hoặc cộng đồng, chức năng này sẽ thực hiện các hoạt động truyền thông bên ngoài cần thiết dựa trên thông tin đã được xác minh, đồng thời cung cấp các bản cập nhật về tiến trình xử lý sự cố và tình trạng khôi phục.
- **GC / Các nhà điều hành nút xác thực:**
  - Trong trường hợp xảy ra sự cố ở cấp độ mạng, các nhà điều hành GC và nút xác thực sẽ tham gia vào kênh liên lạc hoặc phòng chỉ huy tương ứng và thực hiện các biện pháp vận hành nút một cách phối hợp theo yêu cầu để khôi phục mạng.

Tùy thuộc vào tính chất của sự cố, các bộ phận An ninh, Pháp chế hoặc các bộ phận liên quan khác cũng có thể tham gia.

Quỹ duy trì hệ thống giám sát và cảnh báo tự động liên tục 24/7, giúp kích hoạt quy trình báo cáo lên cấp trên và huy động đội ngũ ngay lập tức khi phát hiện các sự cố có mức độ nghiêm trọng “Cấp độ cao” hoặc “Rất cao”. Đội ứng phó sự cố sẽ được kích hoạt ngay khi bất kỳ sự cố nào được phân loại là “Nghiêm trọng” hoặc “Cấp cao”.

Hội đồng Quỹ DLT phải được thông báo ngay lập tức về bất kỳ Sự cố nào được phân loại là “Nghiêm trọng”, cũng như về bất kỳ Sự cố nào có thể dẫn đến hậu quả bất lợi do một cuộc tấn công vào Khung này gây ra, để Hội đồng có thể xem xét việc thực hiện Quyền Phủ quyết của mình theo Điều 4.2 của Khung này và Điều 11 của Hiến chương, cũng như bất kỳ Vấn đề Dự trữ nào khác.

Đội Ứng phó Sự cố sẽ được kích hoạt ngay khi bất kỳ sự cố nào được phân loại là “Nghiêm trọng” hoặc “Cấp cao”. Các cảnh báo vận hành thông thường và các sự cố có mức độ nghiêm trọng thấp sẽ được các Nhóm vận hành có liên quan xử lý ban đầu.

**(a) Các sự cố nghiêm trọng và tác động đáng kể:** Bất kỳ sự cố nào được phân loại là nghiêm trọng, hoặc bất kỳ sự cố nào có thể gây ra tác động đáng kể đối với Mạng lưới hoặc Quỹ, đều phải được báo cáo ngay lập tức lên Chỉ huy xử lý sự cố và Trung tâm điều hành, đồng thời báo cáo cho Hội đồng Quỹ DLT mà không được chậm trễ một cách không cần thiết. Các tác động đáng kể bao gồm, nhưng không giới hạn ở:

- Các sự cố có ảnh hưởng đáng kể đến việc sản xuất khối trên toàn mạng hoặc tính cuối cùng;
- Các sự cố có ảnh hưởng đáng kể đến hoạt động của Consensus hoặc Validator;
- Các sự cố liên quan đến an ninh vật chất có liên quan đến các hợp đồng hệ thống hoặc thẩm quyền hành chính;
- Nghi ngờ thông tin đăng nhập bị lộ hoặc có giao dịch trái phép; và
- Các sự cố có thể ảnh hưởng đáng kể đến tài sản, cơ cấu quản trị hoặc các nghĩa vụ tuân thủ quy định của Quỹ.

**(b) Mức cao:** Các sự cố có mức độ nghiêm trọng cao phải được đánh giá dựa trên tác động thực tế và thời gian kéo dài tiềm tàng của chúng, đồng thời được báo cáo lên Ban Lãnh đạo Quỹ và Hội đồng khi cần thiết.

**(c) Các sự cố có mức độ nghiêm trọng trung bình và thấp:** Các sự cố có mức độ nghiêm trọng trung bình hoặc thấp sẽ do các Nhóm vận hành có liên quan xử lý, trừ khi tác động của chúng gia tăng hoặc mức độ nghiêm trọng của chúng được nâng lên.

**Kênh quản trị và giao tiếp:** Việc giao tiếp với Hội đồng Quỹ DLT sẽ được điều phối thông qua Trung tâm Điều hành và Ban Lãnh đạo Quỹ, thay vì phụ thuộc vào một cá nhân cụ thể nào đó. Trung tâm Điều hành sẽ phối hợp thực hiện phân tích nguyên nhân gốc rễ về mặt kỹ thuật, khôi phục mạng lưới và các cuộc thảo luận khẩn cấp với Hội đồng, Hội đồng Quản trị (GCs)/Các bên xác thực, các đối tác kinh doanh, các đối tác cơ sở hạ tầng hệ sinh thái và cộng đồng.

#### 6.6.3 Các biện pháp ngăn chặn dành riêng cho các hệ thống DLT

Trong trường hợp một sự cố ảnh hưởng đến các Hệ thống được giám sát được mô tả tại Mục 6.5.1, các biện pháp khống chế có thể bao gồm, tùy theo từng trường hợp cụ thể và phù hợp với mức độ nghiêm trọng:

- **Các Hợp đồng Hệ thống nằm dưới sự kiểm soát của cơ chế đa chữ ký.** Khi xảy ra Sự cố An ninh hoặc phát hiện lỗ hổng nghiêm trọng trong một Hợp đồng Hệ thống, Quỹ sẽ triển khai các biện pháp ngăn chặn phù hợp, được điều chỉnh sao cho phù hợp với kiến trúc kỹ thuật và cơ cấu quyền hạn của hợp đồng đó. Các biện pháp ứng phó có thể bao gồm hạn chế các chức năng hành chính, hạn chế các hoạt động liên quan đến hợp đồng, tạm dừng, nâng cấp hoặc chuyển đổi các hợp đồng bị ảnh hưởng. Do các khả năng ứng phó khẩn cấp như tạm dừng, ngừng hoạt động hoặc nâng cấp có sự khác biệt tùy theo từng hợp đồng, nên các biện pháp kiểm soát cụ thể sẽ được xác định dựa trên thiết kế kỹ thuật của từng hợp đồng. Tất cả các quyết định hành chính quan trọng đều phải tuân thủ nghiêm ngặt các cơ chế phê duyệt đa chữ ký được quy định tại Mục 6.2.
- **Sự cố liên quan đến khóa.** Ngừng ngay lập tức việc sử dụng tài liệu khóa bị ảnh hưởng, thực hiện các biện pháp khôi phục và thay thế khóa được ghi trong Phụ lục B bí mật được đề cập tại Mục 6.3.b, đồng thời xác minh trên chuỗi rằng không có giao dịch trái phép nào được thực hiện từ các địa chỉ bị ảnh hưởng.
- **Lỗ hổng trong các Hợp đồng bất biến.** Trong trường hợp phát hiện lỗ hổng trong một Hợp đồng bất biến hiện đang được Quỹ DLT sử dụng và không thể khắc phục ở cấp độ mã nguồn, Quỹ DLT sẽ đánh giá và triển khai các biện pháp ứng phó phù hợp, có tính đến bản chất và tác động của lỗ hổng đó. Các biện pháp này có thể bao gồm, tùy theo từng trường hợp cụ thể:

  - (i) đánh giá xem chức năng bị ảnh hưởng có thể được cô lập, hạn chế hoặc bỏ qua ở cấp độ Giao thức hay cấp độ Khách hàng hay không;
  - (ii) trong trường hợp việc khắc phục sự cố yêu cầu, việc soạn thảo, rà soát và triển khai Hợp đồng Thay thế, đồng thời xây dựng và thực hiện Kế hoạch Chuyển đổi phù hợp đối với các State, Balances hoặc References bị ảnh hưởng. Tùy theo từng trường hợp cụ thể của Hợp đồng bất biến có liên quan, cần tuân thủ các quy trình quản trị và phê duyệt áp dụng được quy định trong Khung này;
  - (iii) truyền đạt thông tin liên quan đến những người bị ảnh hưởng theo quy định tại Mục 6.6.4.

  Các biện pháp ứng phó cụ thể có thể áp dụng trên thực tế có thể khác nhau tùy thuộc vào thiết kế kỹ thuật và chức năng của Hợp đồng bất biến liên quan.
- **Các sự cố liên quan đến sự đồng thuận hoặc cấp độ mạng.** Phối hợp với các Validator và Hội đồng Quản trị KAIA để khôi phục việc sản xuất khối, tính cuối cùng hoặc số lượng tối thiểu cần thiết, bao gồm, khi cần thiết, việc chuẩn bị và lên lịch phát hành phiên bản khách hàng khẩn cấp hoặc hardfork; bất kỳ thay đổi giao thức nào như vậy đều phải tuân theo các thỏa thuận quản trị được mô tả trong Mục 4 của Khung này, trừ trường hợp Sự cố liên quan đến Nút, Mạng hoặc Cơ sở hạ tầng, Quỹ có thể thực hiện các biện pháp Kiểm soát thích hợp khi cần thiết, bao gồm:

  - Cách ly mạng các nút hoặc máy chủ bị ảnh hưởng;
  - hủy bỏ và thay thế các Thông tin xác thực, Khóa API hoặc Khóa mật mã có liên quan;
  - Khởi động lại nút hoặc đồng bộ hóa lại;
  - Thay đổi cấu hình;
  - Khôi phục về phiên bản nhị phân đã từng ổn định trước đó; và
  - hạn chế tạm thời việc truy cập vào Cơ sở hạ tầng hoặc Dịch vụ bị ảnh hưởng.

  Các biện pháp này được thực hiện bởi Nhóm DevOps, Nhóm Nòng cốt và các nhân viên liên quan khác dưới sự điều phối của Chỉ huy xử lý sự cố.

  **Giấy phép khẩn cấp**

  Trong trường hợp khẩn cấp có ảnh hưởng đáng kể đến an ninh hoặc tính ổn định của mạng, có thể cần phải có phản ứng nhanh hơn so với quy trình phát hành tiêu chuẩn.

  Trong những trường hợp như vậy, Quỹ có thể triển khai bản vá khẩn cấp (Hotfix), bản cập nhật cho khách hàng (Client Update), thay đổi cấu hình hoặc biện pháp giảm thiểu rủi ro ở cấp độ giao thức sau khi hoàn tất các thủ tục rà soát kỹ thuật cần thiết và quy trình phê duyệt nội bộ.

  Trong trường hợp cần phải thực hiện các biện pháp an ninh khẩn cấp để ngăn chặn những thiệt hại tiếp theo đối với Mạng lưới, các biện pháp ứng phó cần thiết có thể được triển khai ưu tiên, đồng thời bất kỳ cuộc rà soát hoặc kiểm toán an ninh nào cần thiết sẽ được thực hiện sau đó theo các chính sách nội bộ của Quỹ.

  Các thay đổi quan trọng liên quan đến sự cố có mức độ nghiêm trọng “Nghiêm trọng” hoặc “Cao” sẽ được báo cáo lên Chỉ huy xử lý sự cố và Ban lãnh đạo Quỹ. Trong trường hợp thay đổi đó có thể ảnh hưởng đáng kể đến cơ chế quản trị hoặc mạng lưới, Quỹ cũng sẽ phối hợp với Hội đồng Quỹ DLT khi cần thiết.

  **Giao tiếp và Phục hồi**

  Trong trường hợp một biện pháp cách ly có thể ảnh hưởng đến các đơn vị xác thực (Validators), các nhà cung cấp dịch vụ (GCs), các sàn giao dịch (Exchanges), các ứng dụng phi tập trung (DApps), các ví (Wallets), các nhà cung cấp RPC, các trình khám phá blockchain (Explorers) hoặc các thành phần cơ sở hạ tầng khác của hệ sinh thái, các nhóm liên quan sẽ thông báo các biện pháp kỹ thuật cần thiết và thông tin phục hồi cho các bên liên quan bị ảnh hưởng.

  Sau khi sự cố đã được kiểm soát, Quỹ sẽ rà soát nguyên nhân và tác động của sự cố, đồng thời, nếu cần thiết, sẽ triển khai giải pháp khắc phục vĩnh viễn, di chuyển hợp đồng, cập nhật cho khách hàng hoặc các biện pháp khắc phục khác.
- **Sự cố cơ sở hạ tầng.** Cô lập các nút hoặc môi trường bị ảnh hưởng, chuyển sang cơ sở hạ tầng dự phòng, luân chuyển thông tin đăng nhập và, trong trường hợp các nhà cung cấp bên thứ ba bị ảnh hưởng, áp dụng các điều khoản về xử lý khẩn cấp và khắc phục sự cố theo các thỏa thuận dịch vụ liên quan.

#### 6.6.4 Giao tiếp và thông báo

Kế hoạch Ứng phó Sự cố phải quy định các biện pháp liên lạc và thông báo liên quan đến các Sự cố như sau:

- **Cơ quan đăng ký..** Quỹ phải thông báo cho Cơ quan đăng ký về bất kỳ Sự cố nào có ảnh hưởng đáng kể đến tính toàn vẹn hoặc an ninh của công nghệ sổ cái phân tán (DLT) của Quỹ DLT hoặc Khung quy định này, hoặc yêu cầu phải sửa đổi Khung quy định này hoặc bất kỳ thành phần nào khác của Thông báo liên quan (gọi là “Sự cố nghiêm trọng”). Đối với mục đích của Mục này, một Sự cố nghiêm trọng được coi là đã xảy ra khi một sự kiện (i) gây ra sự gián đoạn nghiêm trọng đối với các hoạt động cốt lõi hoặc an ninh của Mạng KAIA, hoặc (ii) đòi hỏi phải có một sửa đổi chính thức đối với Khung thỏa thuận này. Việc thông báo này phải được gửi đến Thư ký đăng ký ngay sau khi hoàn tất việc đánh giá ban đầu của Quỹ, trong đó xác nhận rằng Sự cố đó đáp ứng ngưỡng này. Nếu Sự cố đó đòi hỏi phải sửa đổi Khung quy định này, Quỹ sẽ tuân thủ các thủ tục kiểm toán tuân thủ, sửa đổi và nộp hồ sơ được quy định tại Mục 8.3 của Khung quy định này và Mục 25(4) của Quy định.
- **Các nhà xác thực, Hội đồng Quản trị KAIA và các chủ sở hữu token.** Các thông báo kịp thời và chính xác về các sự cố ảnh hưởng đến hoạt động của Mạng KAIA, tính hợp lệ của các giao dịch hoặc tính bảo mật của các tương tác giữa người dùng với hợp đồng thông minh sẽ được công bố thông qua các kênh chính thức chính của DLT Foundation được liệt kê dưới đây;

  - Tài khoản X chính thức: @kaiachain
  - Các kênh cộng đồng chính thức: Discord chính thức của Kaia ([discord.gg/kaiachain](http://discord.gg/kaiachain))
  - Diễn đàn Quản trị chính thức của KAIA ([https://govforum.kaia.io/](https://govforum.kaia.io/)) và các kênh chuyên dụng để ứng phó sự cố dành cho GC/Validator

  Các chủ sở hữu token, người xác thực và các đối tác trong hệ sinh thái chỉ nên dựa vào các thông báo được công bố qua các kênh được chỉ định này để xác minh tính xác thực của các thông tin liên quan đến sự cố. Các thông tin nội bộ liên quan đến an ninh hoặc các giả thuyết chưa được xác minh không được công bố công khai trong quá trình ứng phó với sự cố đang diễn ra. Tuy nhiên, tùy thuộc vào mức độ khẩn cấp của tình huống, các nhân viên được chỉ định của Quỹ có thể liên lạc với các Bên xác thực và các Đối tác trong hệ sinh thái theo thời gian thực thông qua các kênh liên lạc riêng biệt
- **Bảo vệ dữ liệu.** Trong trường hợp một sự cố liên quan đến việc vi phạm dữ liệu cá nhân, việc đánh giá và, nếu cần thiết, thông báo phải được thực hiện theo các quy tắc và quy định về bảo vệ dữ liệu của ADGM có liên quan được đề cập tại Khoản 23(1) và 23(2) của Quy chế. Quỹ Kaia DLT không thu thập hay xử lý bất kỳ dữ liệu cá nhân nào liên quan đến các hoạt động DLT của mình. Theo đó, trong phạm vi các hoạt động liên quan đến công nghệ sổ cái phân tán (DLT) và các quy trình ứng phó sự cố được mô tả trong Khung hướng dẫn này, các vấn đề liên quan đến việc xử lý Dữ liệu cá nhân và việc bổ nhiệm Cán bộ bảo vệ dữ liệu (DPO) không áp dụng. Quỹ cũng không tiết lộ thông tin nhận dạng cá nhân trong các thông báo về sự cố và chỉ giới hạn các thông báo đó ở những thông tin cần thiết cho việc ứng phó với sự cố về mạng và kỹ thuật.
- **Công ty IS.** Việc báo cáo các sự cố cho Công ty IS chỉ được yêu cầu trong trường hợp sự cố đó đòi hỏi phải thực hiện điều chỉnh cơ cấu hoặc cập nhật Khung này theo quy định tại các Mục 4.2 và 7.5. Việc báo cáo này phải được thực hiện trong khuôn khổ đợt Kiểm toán An ninh tiếp theo theo lịch trình, hoặc sớm hơn nếu cần thiết để xác nhận bản cập nhật được đề xuất.
- **Cơ quan thực thi pháp luật và các cơ quan có thẩm quyền khác.** Báo cáo cho cơ quan thực thi pháp luật hoặc các cơ quan có thẩm quyền khác trong trường hợp Sự cố liên quan đến hành vi bị nghi ngờ là hành vi phạm tội, hoặc trong trường hợp việc báo cáo là bắt buộc theo các luật, quy tắc và quy định được đề cập tại Khoản 23(2) của Quy định.

#### 6.6.5 Rà soát và kiểm tra sau sự cố

Sau khi giải quyết xong bất kỳ sự cố ở mức Độ nghiêm trọng cao hoặc Cao nào, Quỹ DLT sẽ tiến hành đánh giá sau sự cố nhằm xác định nguyên nhân gốc rễ, thời gian phát hiện và ứng phó so với các mục tiêu được đề cập tại Mục 6.5.3, hiệu quả của các biện pháp ngăn chặn và truyền thông, cũng như bất kỳ hành động khắc phục nào, bao gồm các cập nhật phát sinh đối với Khung này (phải tuân theo thủ tục sửa đổi tại Mục 8.3), đối với sổ đăng ký tại Mục 3.2, đối với sổ đăng ký rủi ro tại Mục 9, hoặc đối với các biện pháp giám sát tại Mục 6.5. Quỹ DLT sẽ tiến hành kiểm tra Kế hoạch Ứng phó Sự cố cũng như các biện pháp đảm bảo tính liên tục của hoạt động kinh doanh và khôi phục sau thảm họa ít nhất một lần mỗi năm, bao gồm thông qua các cuộc diễn tập dựa trên kịch bản, luân phiên tập trung vào các tình huống như sự xâm nhập hệ thống quan trọng, khai thác lỗ hổng hợp đồng thông minh (bao gồm cả lỗ hổng trong hợp đồng bất biến) và sự gián đoạn mạng hoặc hạ tầng. Tóm tắt các báo cáo đánh giá sau sự cố và kết quả kiểm tra phải được lưu trữ nội bộ và chỉ được cung cấp cho Công ty IS trong trường hợp được quy định bởi các quy định hiện hành, theo chỉ đạo của Cơ quan đăng ký, hoặc khi có yêu cầu hợp lý trong quá trình Kiểm toán An ninh hàng năm theo lịch trình.

Quỹ DLT sẽ duy trì và triển khai chương trình kiểm tra ứng phó sự cố định kỳ nhằm đánh giá mức độ sẵn sàng hoạt động và khả năng phục hồi của hệ thống. Quỹ tổ chức các cuộc diễn tập ứng phó khẩn cấp và các bài tập ứng phó sự cố ít nhất một lần trong sáu (6) tháng một lần theo các quy trình nội bộ của mình. Quỹ xác nhận rằng các cuộc diễn tập ứng phó sự cố như vậy đã được tiến hành thường xuyên cho đến nay nhằm đánh giá khả năng phát hiện, quy trình báo cáo lên cấp trên, các quy trình khôi phục mạng và việc liên lạc với các bên liên quan trong các tình huống khẩn cấp được mô phỏng.

Các cuộc diễn tập ứng phó khẩn cấp được xây dựng dựa trên các kịch bản đe dọa hoạt động thực tế, bao gồm sự cố gián đoạn mạng, sự bất thường trong quá trình đạt đồng thuận, sự cố nút mạng và các vụ vi phạm an ninh. Mỗi bài tập kiểm tra:

- Phát hiện mối đe dọa tự động và phân loại ban đầu;
- Việc huy động Đội ứng phó sự cố và công tác điều phối do Chỉ huy ứng phó sự cố đảm nhiệm;
- Các quy trình chuyển giao vấn đề kỹ thuật giữa nhóm DevOps và nhóm Core;
- Các quy trình khôi phục mạng và giảm thiểu rủi ro liên quan đến giao thức; và
- Các kênh truyền thông nội bộ và bên ngoài (bao gồm việc phối hợp với các nhà điều hành GC/Validator và các đối tác trong hệ sinh thái).

Sau mỗi cuộc diễn tập hoặc sự cố thực tế, Quỹ tiến hành một cuộc rà soát sau sự cố (Retrospective) bắt buộc nhằm phân tích nguyên nhân gốc rễ, tính kịp thời của phản ứng và kết quả khắc phục. Các cải tiến về hoạt động đã được xác định được tích hợp một cách có hệ thống vào các quy trình giám sát, cảnh báo và ứng phó sự cố của Quỹ. Các hồ sơ toàn diện về tất cả các cuộc diễn tập, đánh giá sau sự cố và kế hoạch khắc phục được lưu giữ dưới dạng hồ sơ hoạt động bí mật.

#### 6.6.6 Hồ sơ

Quỹ DLT sẽ lưu giữ hồ sơ về tất cả các sự cố được báo cáo lên cấp trên, bao gồm phân loại, diễn biến thời gian, các biện pháp đã thực hiện, các hoạt động liên lạc, các cuộc rà soát sau sự cố và các cuộc diễn tập. Các hồ sơ này phải được lưu giữ trong thời hạn không dưới 3 năm và phải được cung cấp cho Công ty IS nhằm phục vụ cho từng cuộc Kiểm toán An ninh, cũng như cho Cơ quan Đăng ký khi có yêu cầu theo quy định tại Khoản 14(4) của Quy chế

## 7. Kiểm toán an ninh

Mục này quy định các nghĩa vụ và thủ tục của Quỹ DLT liên quan đến Kiểm toán An ninh, theo quy định tại Khoản 4 Điều 23 của Quy chế và Điều 22 của Điều lệ.

### 7.1 Tần số

Quỹ DLT phải tiến hành các cuộc kiểm toán an ninh ít nhất mỗi năm một lần, theo quy định tại Điều 22 của Điều lệ và Khoản 23(4) của Quy chế. Chu kỳ hàng năm bắt đầu từ ngày hoàn tất cuộc Kiểm toán An ninh đầu tiên.

### 7.2 Công ty An ninh Thông tin

Cơ cấu tổ chức của Công ty IS được quy định như sau:

- Lần bổ nhiệm đầu tiên: do (các) Người sáng lập thực hiện;
- Các cuộc bổ nhiệm tiếp theo: do Hội đồng Quỹ DLT tiến hành chậm nhất là ba mươi (30) ngày trước khi kết thúc kỳ kiểm toán, theo quy định tại Khoản 22(b) của Điều lệ.

Công ty IS phải có uy tín và được Cơ quan Đăng ký chấp thuận, theo quy định tại Khoản 7(1)(d) của Quy chế. Công ty IS phải xác nhận rằng Khung DLT phù hợp với các thực tiễn tốt nhất về an ninh thông tin và quản trị DLT.

### 7.3 Phạm vi kiểm toán an ninh

- Đánh giá tính toàn vẹn và bảo mật của các hệ thống DLT thuộc Quỹ DLT, bao gồm tất cả các hợp đồng thông minh được liệt kê trong sổ đăng ký tại Mục 3.2 của Khung này.
- Xác minh rằng Khung này phù hợp với các thực tiễn tốt nhất hiện hành trong lĩnh vực an ninh thông tin và quản trị công nghệ sổ cái phân tán (DLT).

### 7.4 Nộp hồ sơ cho Cơ quan Đăng ký

Quỹ DLT phải nộp một bản sao của mỗi Báo cáo Kiểm toán An ninh đã hoàn tất cho Cơ quan Đăng ký trong vòng mười bốn (14) ngày kể từ ngày hoàn tất cuộc kiểm toán, theo quy định tại Khoản 23(4) của Quy chế. Theo Khoản 23(6) của Quy định, nếu không tuân thủ thời hạn này, sẽ phải nộp phí nộp hồ sơ trễ hạn.

Trong trường hợp Khung DLT được sửa đổi và việc sửa đổi đó có hiệu lực sau khi được Hội đồng Quỹ DLT phê duyệt, Quỹ DLT phải nộp một bản sao của Khung DLT đã được cập nhật cho Cơ quan Đăng ký trong vòng mười bốn (14) ngày kể từ ngày việc sửa đổi có hiệu lực, theo quy định tại Khoản 25(4) của Quy chế. Trong trường hợp Cơ quan đăng ký yêu cầu lập báo cáo sau khi tiến hành Kiểm toán an ninh, báo cáo đó phải do Công ty IS lập và gửi cho Cơ quan đăng ký, theo quy định tại Khoản 7(1)(d) của Quy chế.

### 7.5 Điều kiện cập nhật khung DLT

Mọi bản cập nhật đối với Khung này đều phải được xác nhận thông qua một cuộc Kiểm toán An ninh trước khi được Hội đồng Quỹ DLT phê duyệt, theo quy định tại Khoản 24(b) của Điều lệ và Khoản 25(3) của Quy chế. Hội đồng Quỹ DLT sẽ không phê duyệt bất kỳ sửa đổi nào đối với Khung này nếu chưa có xác nhận từ cuộc Kiểm toán An ninh về các thay đổi được đề xuất.

### 7.6 Lịch sử kiểm toán an ninh trước đây

Chúng tôi đã tiến hành các cuộc kiểm toán bảo mật dưới đây sau khi Kaia chính thức ra mắt. Trong thời gian chúng tôi vận hành Mạng lưới Kaia, đã có thêm một số cuộc kiểm toán được thực hiện vì mục đích bảo mật nội bộ, nhưng những cuộc kiểm toán này không được gửi lên ADGM.

| Kỳ                                                                                       | Kiểm toán viên | Phạm vi                                                                                                                                                                                                                                                                                         |
| ---------------------------------------------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tháng 4 năm 2024                                                                         | Hacken         | Kho lưu trữ kaiachain/kaia — Báo cáo đánh giá mã hợp đồng thông minh và phân tích bảo mật                                                                                                                                                                                                       |
| Tháng 6 năm 2024                                                                         | Hacken         | Kho lưu trữ kaiachain/kaia — Báo cáo đánh giá mã hợp đồng thông minh và phân tích bảo mật cho Kaia                                                                                                                                                                                              |
| Tháng 3 năm 2025                                                                         | Certik         | Kiểm toán bảo mật của Kaia phiên bản 2.0.0 (chuỗi)                                                                                                                                                                                           |
| Tháng 5 năm 2025                                                                         | Hacken         | kaiachain/kaia + kaiachain/cldex-contracts — Báo cáo đánh giá mã hợp đồng thông minh và phân tích bảo mật cho Kaia                                                                                                                                                                              |
| Tháng 8 năm 2025                                                                         | CertiK         | Kiểm toán bảo mật của Kaia phiên bản 2.1.0                                                                                                                                                                                                                      |
| Tháng 11–tháng 12 năm 2025 (hoàn thành vào ngày 24 tháng 12 năm 2025) | CertiK         | Kiểm toán tuân thủ ADGM bao gồm các hợp đồng hệ thống (system_contracts), các hợp đồng cldex (cldex-contracts) (bao gồm AddressBook, Registry, GovParam, SimpleBlsRegistry, v.v.) |
| Tháng 11 năm 2025                                                                        | CertiK         | Kiểm toán an ninh đối với cầu FNSA sau khi ngừng hoạt động                                                                                                                                                                                                                                      |
| Tháng 1 năm 2026                                                                         | CertiK         | Kiểm toán bảo mật của Kaia phiên bản 2.2.0                                                                                                                                                                                                                      |
| Tháng 4 năm 2026                                                                         | CertiK         | Kiểm toán bảo mật Kaia phiên bản 2.2.2 (Phần thưởng linh hoạt) — Phạm vi: github.com/kaiachain/kaia                                                                                                          |
| Tháng 8 năm 2026                                                                         | CertiK         | Hợp đồng thông minh Kaia (V3) - Kiểm toán: Không cần xin phép                                                                                                                                                                                                |
| Tháng 9 năm 2026                                                                         | CertiK         | Chuỗi Kaia (V3) - Kiểm toán: Không cần xin phép                                                                                                                                                                                                              |

## 8. Kiểm soát phiên bản và Xuất bản

### 8.1 Xuất bản

Khung DLT này phải được công bố công khai thông qua một liên kết ổn định và có phiên bản, theo quy định tại Phụ lục: Các định nghĩa (định nghĩa về “Khung DLT”, khoản (b)) của Quy chế và Điều lệ. Tài liệu này được ghi ngày tháng và được quản lý phiên bản để các bên liên quan và Cơ quan đăng ký có thể xác định phiên bản hiện tại và các phiên bản trước đó vào bất kỳ thời điểm nào. Văn bản được công bố phải hoàn toàn trùng khớp với bản đã nộp cho Cơ quan Đăng ký và phải được cập nhật đồng bộ mỗi khi có thay đổi.

Tính sẵn có của tài liệu: Tài liệu phải luôn được duy trì ở trạng thái có thể truy cập được tại địa chỉ URL đã công bố. Trong trường hợp có sự thay đổi về URL công bố, phải thông báo cho Cơ quan đăng ký và các Chủ sở hữu token, đồng thời cập nhật Điều lệ cho phù hợp, theo quy định tại Khoản 25(4) của Quy chế.

### 8.2 Lịch sử các phiên bản

| Phiên bản           | Ngày              | Mô tả các thay đổi                                                                                                                                                                                                                              | Được phê duyệt bởi                                                             |
| ------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1,0                 | Tháng 8 năm 2026  | Khung DLT ban đầu, được soạn thảo theo quy định tại Khoản 25(3) của Quy chế và Điều 24(a) của Điều lệ.                                                                                    | Nghị quyết của các ủy viên Hội đồng ngày 10 tháng 9 năm 2026.  |
| 2.0 | Tháng 12 năm 2026 | Cơ cấu vận hành không cần xin phép; vai trò và điều kiện đủ tiêu chuẩn riêng biệt của Validator và GC; sổ đăng ký Hợp đồng Hệ thống và Phụ lục A; việc giám sát Hợp đồng Hệ thống liên quan; và lịch sử kiểm toán phiên bản v3. | Nghị quyết của các ủy viên Hội đồng ngày 21 tháng 12 năm 2026. |

### 8.3 Thủ tục sửa đổi

Quy trình sửa đổi Khung DLT này như sau:

- **Đề xuất.** Một đề xuất sửa đổi có thể do Hội đồng Quỹ DLT hoặc một Nhà sáng lập khởi xướng, hoặc có thể phát sinh từ một thay đổi kỹ thuật được thực thi thông qua cơ chế quản trị trên chuỗi được mô tả tại Mục 4.3.
- **Xác nhận kiểm toán an ninh.** Bản sửa đổi được đề xuất đã được gửi đến Công ty IS để xem xét. Công ty IS phải xác nhận rằng bản cập nhật này phù hợp với các thực tiễn tốt nhất hiện hành trước khi Hội đồng Quỹ DLT có thể phê duyệt bản cập nhật đó, theo quy định tại Khoản 25(3) của Quy chế và Điều 24(b) của Điều lệ.
- **Sự phê duyệt của Hội đồng.** Do việc sửa đổi Khung này thuộc phạm vi “Vấn đề được dành riêng” theo Phụ lục 1(ii) của Hiến chương, Hội đồng Quỹ DLT phê duyệt việc sửa đổi này thông qua Nghị quyết của các thành viên Hội đồng; không cần có nghị quyết của các chủ sở hữu token.
- **Công bố và nộp hồ sơ.** Khung DLT đã được cập nhật được công bố tại địa chỉ URL ổn định (sẽ được cập nhật nếu cần thiết) và một bản sao phải được nộp cho Cơ quan Đăng ký trong vòng mười bốn (14) ngày kể từ ngày sửa đổi có hiệu lực, theo quy định tại Khoản 25(4) của Quy chế.

## 9. Quản lý rủi ro

Phần này xác định các loại rủi ro chính áp dụng cho các hoạt động DLT của Quỹ DLT và mô tả các biện pháp giảm thiểu tương ứng. Danh mục rủi ro này sẽ được Quỹ rà soát và cập nhật khi cần thiết, đồng thời được cung cấp để xem xét trong khuôn khổ cuộc Kiểm toán An ninh hàng năm được quy định tại Mục 7.3.

| Loại rủi ro                                    | Mô tả rủi ro                                                                                                                                                                                                   | Biện pháp giảm thiểu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Mức phơi nhiễm còn lại                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rủi ro liên quan đến hợp đồng thông minh       | Các lỗ hổng trong Hợp đồng hệ thống hoặc KVM có thể bị khai thác để gây ra các hành vi không mong muốn hoặc dẫn đến việc mất mát tài sản của Quỹ.                                              | Kiểm soát bằng nhiều chữ ký đối với các Hợp đồng Hệ thống; xác thực các thay đổi trạng thái ở cấp độ đồng thuận; giám sát liên tục sau khi triển khai, cảnh báo và phát hiện sự cố theo quy định tại Mục 6.5. Các quy trình ứng phó sự cố và duy trì hoạt động kinh doanh theo quy định tại Mục 6.6.                                                                                                                                                                                                                                                                                                                                                     | Từ thấp đến trung bình. Các cuộc kiểm toán bảo mật độc lập giúp giảm thiểu rủi ro ở cấp độ mã nguồn trong các Hợp đồng Hệ thống liên quan. Tuy nhiên, vẫn còn tồn tại những rủi ro tiềm ẩn, bao gồm việc các khóa đa chữ ký bị xâm phạm hoặc sử dụng sai mục đích, sự cố vận hành trong quá trình phối hợp giữa các bên ký tên, cũng như các lỗ hổng bảo mật hoặc sai sót trong thiết kế của các hợp đồng bất biến không thể nâng cấp trực tiếp. Các lỗ hổng bảo mật không lường trước được ở cấp độ thời gian chạy, KVM hoặc cấp độ giao thức cũng có thể vẫn còn tồn tại. Các rủi ro này được quản lý thông qua việc giám sát liên tục, các biện pháp kiểm soát quản lý khóa, các quy trình quản trị đa chữ ký và các biện pháp ứng phó sự cố được nêu tại Mục 6.5. |
| Rủi ro chính về quản lý                        | Việc các khóa điều khiển cơ chế đa chữ ký của Hợp đồng Hệ thống bị xâm phạm, mất mát hoặc sử dụng sai mục đích.                                                                                | Các hợp đồng hệ thống được quản lý theo cơ chế đa chữ ký. Các khóa ký được bảo vệ thông qua các biện pháp lưu giữ riêng biệt và có kiểm soát; đồng thời, các giao dịch hành chính phải tuân thủ ngưỡng phê duyệt đa chữ ký áp dụng và các quy trình ký có kiểm soát. Việc giám sát liên tục sau khi triển khai, cảnh báo và phát hiện sự cố theo quy định tại Mục 6.5. Các quy trình ứng phó sự cố và duy trì hoạt động kinh doanh theo quy định tại Mục 6.6.                                                                                                                                                            | Thông tin có mức độ bảo mật trung bình, chi tiết, bí mật và nhạy cảm được nộp cho Cơ quan Đăng ký                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Rủi ro quản trị                                | Các cơ chế quản trị không hoạt động như dự kiến, dẫn đến các quyết định không phù hợp với các nghĩa vụ tuân thủ quy định của Quỹ DLT.                                                          | Cơ cấu quản trị hai cấp, trong đó Hội đồng Quỹ DLT có quyền xem xét và quyền phủ quyết đối với các quyết định của Hội đồng Quản trị KAIA; việc sửa đổi Khung này được giữ lại là một Vấn đề Độc quyền của Hội đồng Quỹ DLT.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Thấp. Tầng quản trị tổ chức đảm nhận vai trò giám sát đối với tất cả các quyết định liên quan đến công nghệ sổ cái phân tán (DLT)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Rủi ro về quy định                             | Những thay đổi đối với các Quy định hoặc hướng dẫn có liên quan của ADGM đòi hỏi phải sửa đổi Khung công nghệ sổ cái phân tán (DLT) hoặc Cơ sở hạ tầng DLT.                 | Chu kỳ kiểm toán an ninh hàng năm; nghĩa vụ nộp hồ sơ trong vòng 14 ngày cho Cơ quan Đăng ký; thủ tục sửa đổi tuân thủ các Quy định; việc theo dõi liên tục các diễn biến về quy định của ADGM                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Trung bình. Môi trường pháp lý đang không ngừng thay đổi; Khung hướng dẫn này sẽ được cập nhật khi cần thiết.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Rủi ro liên quan đến việc chuyển đổi công nghệ | Các rủi ro phát sinh từ việc nâng cấp kỹ thuật và thay đổi đối với Mạng KAIA và các hệ thống liên quan, như đã được mô tả trong Sách Trắng.                                                    | Các tiến bộ kỹ thuật phải tuân thủ các tiêu chuẩn kỹ thuật và thử nghiệm nghiêm ngặt. Các biện pháp kiểm soát chính bao gồm các thông số được xác định của Validator (số KAIA đặt cọc tối thiểu là 5.000.000 và các giới hạn đối với các Validator đang hoạt động được quy định theo chính sách mạng áp dụng). Quỹ dành ra các khoảng thời gian dự phòng đủ dài cho quá trình phát triển và thử nghiệm, đồng thời được hỗ trợ bởi các cuộc kiểm toán bảo mật do bên thứ ba thực hiện đối với các thay đổi của Core Client và các Hợp đồng Hệ thống, nhằm giảm thiểu và quản lý rủi ro hoạt động một cách có hệ thống. | Các cuộc kiểm toán an ninh V3 đã được hoàn tất, như đã ghi nhận tại Mục 7.6. Các rủi ro còn lại vẫn đang được theo dõi và rà soát liên tục.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Rủi ro mạng từ bên thứ ba                      | Các rủi ro phát sinh từ việc phụ thuộc vào các Validator và cơ sở hạ tầng do các bên thứ ba (các thành viên Hội đồng Quản trị KAIA) vận hành, thay vì chính DLT Foundation. | Yêu cầu đặt cọc tối thiểu đối với các Validator; cơ chế lựa chọn người đề xuất ngẫu nhiên dựa trên VRF; cơ chế đồng thuận IBFT yêu cầu số lượng chữ ký tối thiểu để xác nhận tính chính thức của khối. Việc giám sát liên tục sau khi triển khai, cảnh báo và phát hiện sự cố theo quy định tại Mục 6.5. Các quy trình ứng phó sự cố và duy trì hoạt động kinh doanh theo quy định tại Mục 6.6.                                                                                                                                                                                                                                          | Trung bình. Phụ thuộc vào việc một nhóm Validator đủ đa dạng tiếp tục tham gia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

## Phụ lục A — Cơ sở dữ liệu hợp đồng thông minh (Chi tiết đầy đủ)

Phụ lục này là sổ đăng ký hợp đồng thông minh toàn diện của Quỹ DLT và là một phần của Khung DLT này. Văn bản này sẽ được cập nhật theo thủ tục sửa đổi quy định tại Mục 8.3 mỗi khi có hợp đồng mới được triển khai hoặc hợp đồng hiện có được sửa đổi.

### A.1 Sổ địa chỉ phiên bản 2

| Lĩnh vực                        | Chi tiết                                                                                                                                                                                                                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tên hợp đồng                    | Sổ địa chỉ phiên bản 2                                                                                                                                                                                                                                                                                                    |
| Mạng                            | Mạng KAIA (Mainnet)                                                                                                                                                                                                                                                                                    |
| Chức năng                       | Hệ thống đăng ký thống nhất dành cho các nhà xác thực và ứng viên, bao gồm các khóa BLS, trạng thái tham gia và thông tin liên quan đến quản trị.                                                                                                                                                         |
| Tiêu chuẩn / Thông số kỹ thuật  | KIP-290                                                                                                                                                                                                                                                                                                                   |
| Địa chỉ hợp đồng / Xác minh     | 0x0000000000000000000000000000000000000400 (máy chủ proxy)                                                                                                                                                                                                                                             |
| Triển khai / Kích hoạt          | Việc triển khai và kích hoạt giao thức được ghi lại riêng biệt trong các bản ghi triển khai tương ứng.                                                                                                                                                                                                    |
| Khả năng nâng cấp               | Proxy có thể nâng cấp.                                                                                                                                                                                                                                                                                    |
| Quản trị / Kiểm soát chính      | Các quá trình chuyển đổi theo giao thức, các chức năng của trình quản lý nút và các vai trò quản trị được chỉ định là các thành phần riêng biệt. Quyền hành chính của Quỹ phải tuân theo quy định tại Mục 6.2.                                                            |
| Tài liệu tham khảo về kiểm toán | CertiK: Hợp đồng thông minh Kaia (V3) - kiểm toán. Phạm vi và các bản sửa đổi đã được rà soát được nêu rõ trong báo cáo đánh giá riêng; các thay đổi trong quá trình triển khai sau đó vẫn phải tuân thủ các biện pháp kiểm soát rà soát có liên quan. |
| Kho mã nguồn                    | [Nguồn AddressBookV2](https://github.com/kaiachain/kaia-system-contracts/blob/v3.0.0/contracts-v3.0/src/AddressBookV2/AddressBookV2.sol)                                                                                                                                                                                  |

### A.2 GovParam

| Lĩnh vực                   | Chi tiết                                                                                                                                                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tên hợp đồng               | GovParam                                                                                                                                                                                                                                               |
| Mạng                       | Mạng KAIA (Mainnet)                                                                                                                                                                                                                 |
| Chức năng                  | Hệ thống lưu trữ dạng cặp khóa-giá trị cho phép thực thi các đề xuất quản trị trên chuỗi; Các trình xác thực đọc và áp dụng các thay đổi về tham số mạng đã được phê duyệt từ khối kích hoạt được chỉ định.                            |
| Địa chỉ hợp đồng           | 0x362976Cc2Ef6751DE6bf6008e3E90e1e02deCa51                                                                                                                                                                                                             |
| Trình khám phá khối        | [https://kaiascan.io/address/0x362976cc2ef6751de6bf6008e3e90e1e02deca51?tabId=contract&page=1](https://kaiascan.io/address/0x362976cc2ef6751de6bf6008e3e90e1e02deca51?tabId=contract&page=1) |
| Ngày triển khai            | 21 tháng 11 năm 2024                                                                                                                                                                                                                                   |
| Khả năng nâng cấp          | Không                                                                                                                                                                                                                                                  |
| Quản trị / Kiểm soát chính | Thỏa thuận đa chữ ký; xem Mục 6.2 của Khung hướng dẫn này và phụ lục bảo mật.                                                                                                                                          |
| Tình trạng kiểm toán       | CertiKAudit (24/12/2025). Mã băm kiểm toán: 4831f49bbab1f0043ab45195ffc90bc054046bfb                                                                                                                |
| Kho mã nguồn               | [https://github.com/kaiachain/kaia/blob/dev/contracts](https://github.com/kaiachain/kaia/blob/dev/contracts)                                                                                                           |

### A.3 Bầu cử

| Lĩnh vực                        | Chi tiết                                                                                                                                                                                   |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tên hợp đồng                    | Bỏ phiếu                                                                                                                                                                                   |
| Mạng                            | Mạng KAIA (Mainnet)                                                                                                                                                     |
| Chức năng                       | Hỗ trợ các đề xuất GC, việc bỏ phiếu và thực thi theo KIP-81, đồng thời sử dụng công cụ theo dõi việc đặt cược đã được cấu hình.                                           |
| Tiêu chuẩn / Thông số kỹ thuật  | KIP-81                                                                                                                                                                                     |
| Địa chỉ hợp đồng / Xác minh     | 0xca4ef926634a530f12e55a0aee87f195a7b22aa3                                                                                                                                                 |
| Triển khai / Kích hoạt          | Việc triển khai và kích hoạt giao thức được ghi lại riêng biệt trong các bản ghi triển khai tương ứng.                                                                     |
| Khả năng nâng cấp               | Cách triển khai hệ thống bỏ phiếu hiện tại vẫn được giữ nguyên; các thay đổi cấu hình được phép phải tuân thủ các quy định quản trị của hệ thống này.                      |
| Quản trị / Kiểm soát chính      | Cơ chế quản trị và các vai trò được chỉ định theo cách thức triển khai bởi Hợp đồng bỏ phiếu.                                                                              |
| Tài liệu tham khảo về kiểm toán | Các bằng chứng kiểm toán hiện có theo tiêu chuẩn KIP-81 áp dụng cho việc triển khai được duy trì; việc tích hợp phiên bản v3 được đánh giá trong phạm vi kiểm toán đã nêu. |
| Kho mã nguồn                    | [Nguồn bỏ phiếu](https://github.com/kaiachain/kaia-system-contracts/blob/v3.0.0/contracts-klaytn-v1.10/contracts/Voting.sol)                                                               |

### A.4 StakingTrackerV3

| Lĩnh vực                        | Chi tiết                                                                                                                                                                                                                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tên hợp đồng                    | StakingTrackerV3                                                                                                                                                                                                                                                                                                          |
| Mạng                            | Mạng KAIA (Mainnet)                                                                                                                                                                                                                                                                                    |
| Chức năng                       | Theo dõi danh tính thành viên Hội đồng Quản trị (GC), địa chỉ của cử tri và số dư tiền đặt cọc đủ điều kiện được sử dụng trong việc tính toán quyền biểu quyết trong quản trị.                                                                                                         |
| Tiêu chuẩn / Thông số kỹ thuật  | KIP-81; KIP-290                                                                                                                                                                                                                                                                                                           |
| Địa chỉ hợp đồng / Xác minh     | 0xB041D50E0d9Eb0f69e2f0fB1fa4C97F20C4Ecd7C                                                                                                                                                                                                                                                                                |
| Triển khai / Kích hoạt          | Việc triển khai và kích hoạt giao thức được ghi lại riêng biệt trong các bản ghi triển khai tương ứng.                                                                                                                                                                                                    |
| Khả năng nâng cấp               | proxy có thể nâng cấp.                                                                                                                                                                                                                                                                                    |
| Quản trị / Kiểm soát chính      | Quyền hạn của chủ sở hữu được chỉ định và người gọi; thẩm quyền quản lý của Quỹ phải tuân theo Điều 6.2.                                                                                                                                                                                  |
| Tài liệu tham khảo về kiểm toán | CertiK: Hợp đồng thông minh Kaia (V3) - kiểm toán. Phạm vi và các bản sửa đổi đã được rà soát được nêu rõ trong báo cáo đánh giá riêng; các thay đổi trong quá trình triển khai sau đó vẫn phải tuân thủ các biện pháp kiểm soát rà soát có liên quan. |
| Kho mã nguồn                    | [Nguồn StakingTrackerV3](https://github.com/kaiachain/kaia-system-contracts/blob/v3.0.0/contracts-v3.0/src/StakingTrackerV3/StakingTrackerV3.sol)                                                                                                                                                                         |

### A.5 CnStakingV4

| Lĩnh vực                        | Chi tiết                                                                                                                                                                                                                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tên hợp đồng                    | CnStakingV4                                                                                                                                                                                                                                                                                                               |
| Mạng                            | Mạng KAIA (Mainnet)                                                                                                                                                                                                                                                                                    |
| Chức năng                       | Quản lý việc đặt cược validator, các yêu cầu rút tiền và các tương tác ủy quyền liên quan.                                                                                                                                                                                                                |
| Tiêu chuẩn / Thông số kỹ thuật  | KIP-290; KIP-287                                                                                                                                                                                                                                                                                                          |
| Địa chỉ hợp đồng / Xác minh     |                                                                                                                                                                                                                                                                                                                           |
| Triển khai / Kích hoạt          | Việc triển khai và kích hoạt giao thức được ghi lại riêng biệt trong các bản ghi triển khai tương ứng.                                                                                                                                                                                                    |
| Khả năng nâng cấp               | Proxy Beacon; các thay đổi về triển khai được điều khiển thông qua Beacon chia sẻ liên quan.                                                                                                                                                                                                              |
| Quản trị / Kiểm soát chính      | Các quyền sở hữu và ủy quyền dành riêng cho trình xác thực khác biệt với quyền nâng cấp chung. Quyền hành chính của Quỹ phải tuân theo quy định tại Mục 6.2.                                                                                                              |
| Tài liệu tham khảo về kiểm toán | CertiK: Hợp đồng thông minh Kaia (V3) - kiểm toán. Phạm vi và các bản sửa đổi đã được rà soát được nêu rõ trong báo cáo đánh giá riêng; các thay đổi trong quá trình triển khai sau đó vẫn phải tuân thủ các biện pháp kiểm soát rà soát có liên quan. |
| Kho mã nguồn                    | [Nguồn CnStakingV4](https://github.com/kaiachain/kaia-system-contracts/blob/v3.0.0/contracts-v3.0/src/CnStaking/CnStakingV4/CnStakingV4.sol)                                                                                                                                                                              |

### A.6 Ủy quyền công khai (Phiên bản 2)

| Lĩnh vực                        | Chi tiết                                                                                                                                                                                                                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tên hợp đồng                    | PublicDelegation (Phiên bản 2)                                                                                                                                                                                                                                                                         |
| Mạng                            | Mạng KAIA (Mainnet)                                                                                                                                                                                                                                                                                    |
| Chức năng                       | Kho lưu trữ ủy quyền công khai phát hành cổ phần pdKAIA có thể chuyển nhượng và hỗ trợ các giao dịch rút tiền cũng như tái ủy quyền. Hợp đồng nguồn có tên là PublicDelegation và khai báo phiên bản là VERSION 2.                                                                        |
| Tiêu chuẩn / Thông số kỹ thuật  | KIP-290; Giao diện KIP-163; Cổ phần có thể chuyển nhượng theo tiêu chuẩn ERC-20                                                                                                                                                                                                                                           |
| Địa chỉ hợp đồng / Xác minh     |                                                                                                                                                                                                                                                                                                                           |
| Triển khai / Kích hoạt          | Việc triển khai và kích hoạt giao thức được ghi lại riêng biệt trong các bản ghi triển khai tương ứng.                                                                                                                                                                                                    |
| Khả năng nâng cấp               | Proxy Beacon.                                                                                                                                                                                                                                                                                             |
| Quản trị / Kiểm soát chính      | Các chức năng của người dùng và cấu hình nhà điều hành là độc lập với quyền nâng cấp đèn hiệu chung. Quyền hành chính của Quỹ phải tuân theo quy định tại Mục 6.2.                                                                                                        |
| Tài liệu tham khảo về kiểm toán | CertiK: Hợp đồng thông minh Kaia (V3) - kiểm toán. Phạm vi và các bản sửa đổi đã được rà soát được nêu rõ trong báo cáo đánh giá riêng; các thay đổi trong quá trình triển khai sau đó vẫn phải tuân thủ các biện pháp kiểm soát rà soát có liên quan. |
| Kho mã nguồn                    | [Mã nguồn PublicDelegation (V2)](https://github.com/kaiachain/kaia-system-contracts/blob/d3818eb3d3780f8527aa7563dff343abef841c85/contracts-v3.0/src/PublicDelegation/PublicDelegation.sol)                                                                                                            |
