// Ghi chú lý thuyết theo chương + phân tích cách ra đề
window.NOTES = {
analysis: `
<h2>🎯 Đề ra theo kiểu gì?</h2>
<p class="lead">Mình đã đọc và giải cả 254 câu. Đề <b>không hỏi lan man</b>: khoảng 80% câu xoay quanh 10 "lò ra đề" dưới đây. Ôn đúng 10 lò này là đủ đậu cao.</p>
<div class="grid2">
 <div class="card"><h3>1. Bẫy "hoán đổi chủ thể"</h3><p>Lấy đặc điểm của A gắn cho B. Ví dụ: đặc điểm của <b>Đảng</b> (đội tiên phong, lực lượng lãnh đạo) gắn cho <b>MTTQ</b>; tính chất <b>HĐND</b> (cơ quan quyền lực ở địa phương) gắn cho <b>UBND</b>; đặc điểm <b>NLPLDS</b> (có từ khi sinh ra) gắn cho <b>NLHVDS</b>.</p><p class="tip">👉 Thuộc "chứng minh thư" của từng cơ quan/khái niệm (bảng ở Chương 1, 2).</p></div>
 <div class="card"><h3>2. Bẫy "đảo mệnh đề"</h3><p>"Cơ quan lập pháp <b>là</b> cơ quan đại diện" (đúng) ≠ "Cơ quan đại diện <b>là</b> cơ quan lập pháp" (sai, vì HĐND cũng là cơ quan đại diện).</p><p class="tip">👉 Nghĩ theo tập hợp: tập nhỏ ⊂ tập lớn thì chỉ nói được "nhỏ là lớn".</p></div>
 <div class="card"><h3>3. Bẫy 1 chữ</h3><p>"từ <b>đủ</b> 18" vs "từ 18"; "<b>đặc</b> xá" (CTN) vs "<b>đại</b> xá" (QH); "<b>bãi</b> nhiệm" vs "<b>miễn</b> nhiệm"; "<b>không quá</b> 60 ngày" vs "<b>ít nhất</b>"; "<b>liên tục</b>" vs "<b>cộng dồn</b>".</p><p class="tip">👉 Đọc chậm từng chữ ở đáp án, khoanh từ khóa.</p></div>
 <div class="card"><h3>4. Cơ cấu QPPL (~20 câu)</h3><p>Cho 1 điều luật, hỏi có mấy bộ phận / bộ phận nào. Có <b>mẫu cố định</b>: "hành vi bị cấm" → GĐ + QĐ; "bị phạt/phải bồi thường/kỷ luật" → GĐ + CT.</p><p class="tip">👉 Xem bảng mẫu ở Chương 1.</p></div>
 <div class="card"><h3>5. Đòi lại tài sản (~20 câu)</h3><p>Tình huống cho mượn → bán/tặng/cầm cố. Giải bằng <b>1 sơ đồ 4 câu hỏi</b>: căn cứ PL? ngay tình? động sản phải đăng ký? có đền bù + rời theo ý chí?</p></div>
 <div class="card"><h3>6. Chia thừa kế (~40 câu – nhiều nhất!)</h3><p>Luôn có 1 trong 4 "gia vị": <b>kỷ phần bắt buộc</b>, <b>thế vị / chết cùng lúc</b>, <b>xác định di sản</b> (tài sản chung, hoa lợi từ tài sản riêng), <b>di chúc vô hiệu</b> (di chúc miệng quá 3 tháng, người mất NLHVDS, &lt;15 tuổi).</p><p class="tip">👉 Làm theo thuật toán 5 bước ở Chương 2 – các đáp án nhiễu chính là kết quả khi bạn quên 1 bước.</p></div>
 <div class="card"><h3>7. Con số lao động (~50 câu)</h3><p>Chỉ cần thuộc <b>1 bảng số</b>: thử việc 6/30/60/180 ngày, 85% lương, HĐ ≤36 tháng, ký tối đa 2 lần, 30 ngày chuyển HĐ, báo trước 3/30/45 ngày, 5 ngày liên tục/cộng dồn.</p></div>
 <div class="card"><h3>8. Phân loại tội phạm</h3><p>Căn cứ <b>mức cao nhất của khung</b> trong điều luật – KHÔNG phải mức VKS đề nghị, Tòa tuyên, hay chữ "ít nghiêm trọng" ghi trong điều luật. Khoản chỉ có hình phạt bổ sung → "không phân loại".</p></div>
 <div class="card"><h3>9. Tổng hợp hình phạt (~20 câu)</h3><p>Phân biệt <b>tội cũ</b> (cộng → áp trần 30 → trừ đã chấp hành) và <b>tội mới</b> (lấy phần còn lại + án mới → áp trần). CTKGG đổi 3:1, tạm giam trừ 1:1 với tù, 1:3 với CTKGG. Án treo bị "kích hoạt" lấy mức án tù, không lấy thời gian thử thách.</p></div>
 <div class="card"><h3>10. Thời sự 2025</h3><p><b>34</b> tỉnh/thành; chính quyền <b>2 cấp</b> từ <b>01/7/2025</b>; TAND/VKSND cấp <b>khu vực</b> thay cấp huyện; Luật Ban hành VBQPPL <b>2025</b>. "BLDS 2025" là đáp án bịa.</p></div>
</div>
<h2>📊 Phân bố câu hỏi</h2>
<div id="stats"></div>
<h2>🧠 Chiến thuật làm bài</h2>
<ol class="steps">
 <li><b>Đề lặp rất nhiều</b>: cùng 1 câu xuất hiện 2–3 lần với phương án đảo thứ tự (50/51, 54/56, 109/113, 120/145, 211/213, 219/224/241…). Học hiểu 1 câu = ăn trọn cả cụm.</li>
 <li><b>Câu tính toán</b>: tính ra số trước rồi mới nhìn đáp án. Các đáp án sai thường = kết quả khi quên áp trần 30 năm / quên cha mẹ người chết / quên kỷ phần bắt buộc / chia đôi chi phí mai táng.</li>
 <li><b>Câu "đâu KHÔNG phải"</b>: gạch chân chữ KHÔNG, loại dần 3 phương án đúng.</li>
 <li><b>Câu nhận định</b>: phương án có từ tuyệt đối ("mọi", "luôn", "duy nhất", "trong mọi trường hợp") thường sai.</li>
</ol>`,

c1: `
<h2>Chương 1 · Nhà nước và Pháp luật</h2>
<h3>1. Nguồn gốc nhà nước</h3>
<table><tr><th>Học thuyết</th><th>Nhà nước sinh ra do…</th></tr>
<tr><td>Thần quyền</td><td>Thượng đế tạo ra</td></tr><tr><td>Gia trưởng</td><td>Phát triển từ gia đình</td></tr>
<tr><td>Khế ước xã hội (Rousseau)</td><td>Hợp đồng giữa các thành viên</td></tr><tr><td>Bạo lực</td><td>Chiến tranh thị tộc – bộ lạc</td></tr>
<tr class="hl"><td><b>Mác – Lênin</b></td><td>Tiền đề KT: <b>tư hữu</b>; tiền đề XH: <b>giai cấp, mâu thuẫn không điều hòa</b> (sau 3 lần phân công lao động)</td></tr></table>
<p><b>5 đặc trưng NN</b>: (1) quyền lực công cộng đặc biệt – độc quyền cưỡng chế; (2) phân chia dân cư theo lãnh thổ; (3) chủ quyền quốc gia; (4) ban hành pháp luật; (5) thu thuế bắt buộc.</p>
<p><b>Chức năng NN</b>: theo phạm vi → đối nội/đối ngoại; theo hình thức pháp lý thực hiện quyền lực → lập pháp/hành pháp/tư pháp.</p>

<h3>2. 5 nguyên tắc tổ chức BMNN (HP 2013)</h3>
<ol class="steps">
<li><b>Tất cả QLNN thuộc về Nhân dân</b> (Đ2) – <span class="mark">quan trọng nhất</span>. Thực hiện qua dân chủ trực tiếp (bầu cử, trưng cầu ý dân) + dân chủ đại diện (QH, HĐND). Đại biểu không xứng đáng → bị cử tri <b>bãi nhiệm</b>.</li>
<li><b>QLNN thống nhất, có phân công – phối hợp – kiểm soát</b> (Đ2 k3). "Thống nhất" = thuộc về Nhân dân, tập trung ở <b>Quốc hội</b>. "Phân công" = tiếp thu hạt nhân hợp lý của thuyết phân quyền (QH không tự làm cả 3 quyền). <b>Không</b> tam quyền phân lập, <b>không</b> "phân chia" quyền lực.</li>
<li><b>Đảng lãnh đạo</b> (Đ4): cương lĩnh, đường lối; giới thiệu cán bộ; kiểm tra, giám sát; bằng giáo dục, thuyết phục. Một Đảng – không đa đảng.</li>
<li><b>Quản lý xã hội bằng HP và PL</b> (Đ8) – "trăm điều phải có thần linh pháp quyền".</li>
<li><b>Tập trung dân chủ</b>: cấp dưới phục tùng cấp trên; tập thể → thiểu số phục tùng đa số; thủ trưởng → nhân viên phục tùng thủ trưởng.</li></ol>

<h3>3. "Chứng minh thư" các cơ quan (học thuộc để né bẫy hoán đổi)</h3>
<table><tr><th>Cơ quan</th><th>Tính chất (Hiến pháp)</th><th>Ghi nhớ</th></tr>
<tr><td><b>Quốc hội</b> (Đ69)</td><td>CQ đại biểu cao nhất của ND; CQ <b>quyền lực NN cao nhất</b>; lập hiến, lập pháp; quyết định vấn đề quan trọng; <b>giám sát tối cao</b></td><td>Nhiệm kỳ 5 năm. BẦU Chủ tịch nước, Thủ tướng, Chánh án TANDTC, Viện trưởng VKSNDTC. Quyết định <b>đại xá</b>.</td></tr>
<tr><td><b>Chủ tịch nước</b> (Đ86)</td><td>Người đứng đầu NN, thay mặt nước về đối nội, đối ngoại</td><td>Công bố luật; <b>đề nghị</b> QH bầu TTg, Chánh án, Viện trưởng; <b>bổ nhiệm</b> Phó TTg, Bộ trưởng theo NQ QH; quyết định <b>đặc xá</b> (tư pháp). Ban hành Lệnh, Quyết định.</td></tr>
<tr><td><b>Chính phủ</b> (Đ94)</td><td>CQ <b>hành chính NN cao nhất</b>; thực hiện quyền <b>hành pháp</b>; CQ <b>chấp hành của QH</b></td><td>Tập thể, quyết định theo đa số. Ban hành Nghị định.</td></tr>
<tr><td><b>HĐND</b> (Đ113)</td><td>CQ <b>quyền lực</b> NN ở địa phương; đại diện ý chí ND địa phương; do cử tri <b>trực tiếp bầu</b></td><td>Chịu trách nhiệm trước ND địa phương và CQNN cấp trên.</td></tr>
<tr><td><b>UBND</b> (Đ114)</td><td>CQ <b>chấp hành</b> của HĐND; CQ <b>hành chính</b> NN ở địa phương</td><td>Do <b>HĐND bầu</b> (không phải dân bầu).</td></tr>
<tr><td><b>TAND</b> (Đ102)</td><td>CQ xét xử; thực hiện quyền <b>tư pháp</b></td><td>TANDTC – cấp cao – tỉnh – <b>khu vực</b>. Xét xử độc lập. (Bộ Tư pháp thuộc CP!)</td></tr>
<tr><td><b>VKSND</b> (Đ107)</td><td><b>Công tố</b> (buộc tội) + <b>kiểm sát</b> hoạt động tư pháp</td><td>Không xét xử. Kiểm sát = giám sát tính hợp pháp của hoạt động tư pháp.</td></tr>
<tr><td><b>MTTQ</b> (Đ9)</td><td>Liên minh chính trị; <b>cơ sở chính trị</b> của chính quyền ND</td><td>Gắn kết Đảng – NN – Nhân dân. (Đội tiên phong, lực lượng lãnh đạo = <b>Đảng</b>)</td></tr></table>
<p class="tip">Sơ đồ tập hợp: <b>Đại diện</b> = {QH, HĐND} ⊃ <b>Lập hiến/lập pháp</b> = {QH}. → "Lập pháp là đại diện" ✔; "Đại diện là lập pháp" ✘.</p>

<h3>4. Pháp luật: khái niệm & 3 thuộc tính</h3>
<ul><li><b>Quy phạm phổ biến</b>: quy phạm = khuôn mẫu, giới hạn xử sự; phổ biến = hiệu lực với <b>tất cả</b>.</li>
<li><b>Xác định chặt chẽ về hình thức</b>: ngôn ngữ pháp lý rõ ràng, <b>một nghĩa</b>.</li>
<li><b>Được NN bảo đảm thực hiện</b> (cưỡng chế) – điểm phân biệt với quy phạm xã hội khác.</li></ul>
<h3>5. Hình thức pháp luật</h3>
<table><tr><th>Hình thức</th><th>Con đường</th><th>Ở VN</th></tr>
<tr><td>Tập quán pháp</td><td>NN <b>thừa nhận</b></td><td>Có (ví dụ vụ "cây chà 19 tiếng")</td></tr>
<tr><td>Tiền lệ pháp = <b>án lệ</b></td><td>NN thừa nhận</td><td>NQ 04/2019: HĐTP TANDTC lựa chọn, Chánh án công bố. Tòa <b>phải</b> nghiên cứu, áp dụng; không áp dụng phải nêu lý do. Chỉ áp phần lập luận, phán quyết.</td></tr>
<tr class="hl"><td>VBQPPL</td><td>NN <b>ban hành</b></td><td><b>Hình thức chủ yếu</b></td></tr></table>

<h3>6. Ai ban hành văn bản gì? (Luật BHVBQPPL 2025)</h3>
<table><tr><th>Chủ thể</th><th>Văn bản</th></tr>
<tr class="hl"><td>Quốc hội</td><td>Hiến pháp, Bộ luật, Luật, Nghị quyết → <b>văn bản LUẬT</b></td></tr>
<tr><td>UBTVQH</td><td>Pháp lệnh, Nghị quyết</td></tr><tr><td>Chủ tịch nước</td><td>Lệnh, Quyết định</td></tr>
<tr><td>Chính phủ</td><td>Nghị định, Nghị quyết</td></tr><tr><td>Thủ tướng</td><td>Quyết định</td></tr>
<tr><td>Hội đồng Thẩm phán TANDTC</td><td>Nghị quyết</td></tr><tr><td>Chánh án TANDTC, Viện trưởng VKSNDTC, Bộ trưởng, Tổng KTNN</td><td><b>Thông tư</b></td></tr>
<tr><td>HĐND cấp tỉnh / UBND cấp tỉnh</td><td>Nghị quyết / Quyết định</td></tr></table>
<p>Không phải VBQPPL: văn bản của Đảng, điều lệ tổ chức xã hội, nội quy doanh nghiệp, <b>công văn</b>, bản án.</p>

<h3>7. Cơ cấu quy phạm pháp luật ⭐</h3>
<table><tr><th>Bộ phận</th><th>Trả lời câu hỏi</th><th>Dấu hiệu chữ</th></tr>
<tr><td><b>Giả định</b></td><td>AI? trong HOÀN CẢNH nào?</td><td>"Người nào…", "Tổ chức, cá nhân…", "Khi…", "nếu…", phần trước chữ "thì"</td></tr>
<tr><td><b>Quy định</b></td><td>Được/phải/cấm làm GÌ?</td><td>"có quyền", "có nghĩa vụ", "phải", "không được", "bị cấm", "không có quyền"</td></tr>
<tr><td><b>Chế tài</b></td><td>Hậu quả BẤT LỢI nếu vi phạm?</td><td>"bị phạt", "phạt tù", "phải bồi thường", "bị xử phạt", "kỷ luật", "khiển trách"</td></tr></table>
<p><b>Mẫu ra đề thường gặp:</b></p>
<ul><li>"Các hành vi bị cấm: …" → <b>Giả định + Quy định</b> (câu 50, 51, 66)</li>
<li>"… thì bị phạt tù/phạt tiền/kỷ luật/bồi thường" → <b>Giả định + Chế tài</b> (47, 57, 67, 69)</li>
<li>"Chủ sở hữu không có quyền đòi lại… nếu…" → GĐ + QĐ, <b>ẩn chế tài</b> (54, 56)</li>
<li>Câu hỏi "bộ phận quy định là gì" → chỉ lấy phần <b>cách xử sự</b>, chủ thể thuộc giả định (71).</li>
<li>Câu hỏi "giả định là gì" → lấy <b>toàn bộ</b> điều kiện trước chữ "thì" (62).</li></ul>
<p class="tip">Một điều luật không nhất thiết đủ 3 bộ phận; một QPPL có thể nằm ở nhiều điều luật.</p>`,

c2: `
<h2>Chương 2 · Pháp luật dân sự</h2>
<h3>1. Đối tượng & phương pháp</h3>
<p>Đối tượng: <b>quan hệ tài sản + quan hệ nhân thân</b>. Phương pháp: bình đẳng, thỏa thuận, tự định đoạt. Quan hệ với UBND (xin cấp sổ đỏ) là quan hệ <b>hành chính</b>, không phải dân sự.</p>
<h3>2. Năng lực chủ thể của cá nhân</h3>
<table><tr><th></th><th>NL pháp luật DS (Đ16)</th><th>NL hành vi DS (Đ19)</th></tr>
<tr><td>Là gì</td><td>Khả năng <b>có</b> quyền, nghĩa vụ</td><td>Khả năng <b>bằng hành vi của mình</b> xác lập, thực hiện</td></tr>
<tr><td>Thời điểm</td><td>Sinh ra → chết</td><td>Phụ thuộc <b>tuổi + nhận thức</b></td></tr>
<tr><td>Giống nhau?</td><td><b>Như nhau</b> với mọi người</td><td>Khác nhau</td></tr>
<tr><td>Hạn chế?</td><td>Chỉ bởi <b>Bộ luật, luật</b> (Đ18)</td><td>Tòa tuyên hạn chế</td></tr></table>
<table><tr><th>Mức NLHVDS</th><th>Ai</th><th>Giao dịch</th></tr>
<tr><td>Đầy đủ</td><td>Từ <b>đủ 18</b></td><td>Tự mình</td></tr>
<tr><td>Chưa đầy đủ</td><td>&lt;6 | 6–&lt;15 | 15–&lt;18</td><td>Đại diện làm | cần đồng ý (trừ nhu cầu hằng ngày) | tự làm trừ BĐS, động sản phải đăng ký</td></tr>
<tr><td><b>Mất</b> (Đ22)</td><td>Tâm thần/bệnh khác → <b>không thể</b> nhận thức</td><td>Người đại diện xác lập</td></tr>
<tr><td><b>Khó khăn nhận thức</b> (Đ23)</td><td>Thành niên, do thể chất/tinh thần, <b>chưa đến mức mất</b></td><td>Có người giám hộ</td></tr>
<tr><td><b>Hạn chế</b> (Đ24)</td><td>Nghiện <b>ma túy, chất kích thích</b> → phá tán tài sản</td><td>Cần đồng ý của người đại diện (trừ nhu cầu hằng ngày)</td></tr></table>
<p class="tip">Cả 3 trường hợp đặc biệt đều cần <b>quyết định của Tòa án</b>. "Người nghiện ma túy là người hạn chế NLHVDS" chưa chắc đúng nếu chưa có Tòa tuyên.</p>

<h3>3. Pháp nhân – 4 điều kiện (Đ74)</h3>
<ol class="steps"><li>Thành lập hợp pháp</li><li>Cơ cấu tổ chức (có cơ quan điều hành)</li><li>Tài sản độc lập, tự chịu trách nhiệm bằng tài sản đó</li><li>Nhân danh mình tham gia quan hệ PL độc lập</li></ol>
<p>✔ Pháp nhân: công ty TNHH, cổ phần, Bộ/cơ quan ngang Bộ (phi thương mại)… ✘ Không: <b>DNTN</b>, hộ kinh doanh, <b>chi nhánh, văn phòng đại diện</b>, hộ gia đình, tổ hợp tác.</p>

<h3>4. Tài sản</h3>
<p>Tài sản = <b>vật, tiền, giấy tờ có giá, quyền tài sản</b> (Đ105). Bộ phận cơ thể người không phải tài sản.</p>
<p><b>BĐS</b>: đất đai; nhà, công trình gắn với đất (cầu cống); tài sản gắn với các thứ đó. Còn lại là <b>động sản</b>. Lưu thông: tự do / <b>hạn chế</b> (vàng miếng…) / cấm (ma túy, vũ khí quân dụng).</p>
<p><b>Quyền đối với tài sản</b> = quyền sở hữu + quyền khác (BĐS liền kề, hưởng dụng, bề mặt). <b>Quyền sở hữu</b> = chiếm hữu + sử dụng + định đoạt.</p>

<h3>5. ⭐ Sơ đồ ĐÒI LẠI TÀI SẢN – làm theo 4 câu hỏi</h3>
<div class="flow">
<div class="fstep"><b>Q1. Người đang giữ có căn cứ PL không?</b> (Đ165: chủ sở hữu; người được ủy quyền; nhận qua giao dịch hợp pháp; nhặt được đúng thủ tục) → Có: <span class="no">không đòi</span> (nếu họ đang có quyền khác hợp pháp).</div>
<div class="fstep"><b>Q2. Ngay tình không?</b> (biết/phải biết mình không có quyền = không ngay tình) → Không ngay tình: <span class="yes">ĐÒI ĐƯỢC</span> (Đ166).</div>
<div class="fstep"><b>Q3. Tài sản là BĐS / động sản PHẢI ĐĂNG KÝ (ô tô, xe máy)?</b> → Có: <span class="yes">ĐÒI ĐƯỢC</span> (Đ168) – trừ ngoại lệ k2 Đ133 (người thứ 3 ngay tình dựa vào đăng ký, mua qua đấu giá…).</div>
<div class="fstep"><b>Q4. Động sản không đăng ký (điện thoại, laptop, máy ảnh, nữ trang):</b><br>• Nhận qua HĐ <b>không đền bù</b> (tặng cho) → <span class="yes">ĐÒI ĐƯỢC</span><br>• HĐ <b>có đền bù</b> + tài sản <b>rời ngoài ý chí</b> chủ (trộm, cướp, mất, lừa) → <span class="yes">ĐÒI ĐƯỢC</span><br>• HĐ có đền bù + <b>rời theo ý chí</b> (chủ tự cho mượn, gửi) → <span class="no">KHÔNG ĐÒI</span>, chỉ kiện người mượn bồi thường (Đ167).</div></div>
<p class="tip">Tiền mặt đã tiêu: không đòi được từ người nhận, chỉ đòi người vay/mượn. Người nhận cầm cố từ người chỉ được <i>mượn</i> → không có căn cứ PL.</p>

<h3>6. ⭐ THỪA KẾ – thuật toán 5 bước</h3>
<div class="flow">
<div class="fstep"><b>B1. Xác định di sản</b> = tài sản riêng + ½ tài sản chung vợ chồng (+ phần TS chung với người sống chung).<br>• Hoa lợi, lợi tức từ tài sản riêng <b>trong thời kỳ hôn nhân</b> = TS chung. Trước kết hôn/sau ly hôn = riêng.<br>• Tài sản riêng đổi hình thái (tiền → xe → bán) vẫn riêng.<br>• Thừa kế riêng được hưởng = riêng.<br>• <b>Chi phí mai táng trừ thẳng vào di sản</b> (không chia đôi).</div>
<div class="fstep"><b>B2. Kiểm tra di chúc có hiệu lực?</b><br>• Người lập mất NLHVDS / chưa đủ 15 tuổi → vô hiệu. 15–&lt;18: văn bản + cha mẹ đồng ý.<br>• Di chúc miệng: người lập còn sống, minh mẫn <b>sau 3 tháng</b> → mặc nhiên hủy.<br>• Người hưởng chết <b>trước/cùng lúc</b> người lập → phần đó vô hiệu → chia theo PL (KHÔNG thế vị theo di chúc).<br>• Người hủy/giả mạo di chúc → mất quyền hưởng (Đ621), di chúc vẫn hiệu lực.</div>
<div class="fstep"><b>B3. Phần không định đoạt / phần vô hiệu → chia theo pháp luật</b><br>• Hàng 1: <b>vợ/chồng, cha mẹ (đẻ, nuôi), con (đẻ, nuôi, ngoài giá thú)</b>.<br>• Hàng 2: ông bà, anh chị em ruột, cháu ruột. Hàng 3: cụ, bác chú cô dì cậu, chắt.<br>• Còn người hàng trước thì hàng sau không hưởng.<br>• Đang ly thân, đang chờ ly hôn = vẫn là vợ/chồng. Sống chung không đăng ký = không phải vợ/chồng. Con dâu/rể không thừa kế.<br>• Bị loại (Đ621): bị kết án xâm phạm tính mạng người để lại DS; <b>vi phạm nghiêm trọng nghĩa vụ nuôi dưỡng</b> (bỏ rơi con); hủy/giả mạo di chúc…</div>
<div class="fstep"><b>B4. Thế vị & chuyển tiếp</b><br>• Con chết <b>trước hoặc cùng lúc</b> cha/mẹ → cháu <b>thế vị</b> nhận phần của con (chỉ theo PL).<br>• Con chết <b>sau</b> → phần con nhận trở thành di sản của con → chia cho vợ, con, cha mẹ… của người đó (thừa kế chuyển tiếp).</div>
<div class="fstep"><b>B5. Kỷ phần bắt buộc (Đ644)</b> – cho <b>cha, mẹ, vợ/chồng, con chưa thành niên, con thành niên không có khả năng lao động</b>:<br><span class="formula">KPBB = 2/3 × (Di sản ÷ số người thừa kế theo PL)</span><br>Nếu người đó nhận chưa đủ → bù phần thiếu, lấy từ những người hưởng theo di chúc <b>theo tỷ lệ phần di chúc</b> của họ.</div></div>
<div class="card"><h4>Ví dụ mẫu (câu 107/133)</h4><p>Vợ B, con C, D (thành niên). Di sản 720; di chúc C 300, D 300.</p><p>① Còn 120 không định đoạt → B, C, D mỗi người 40. ② KPBB của B = 2/3 × 720/3 = 160. B mới có 40 → thiếu 120. ③ Lấy từ C:D = 300:300 → mỗi người bớt 60. ⇒ <b>C = 300 + 40 − 60 = 280</b>.</p></div>
<p class="tip">Bẫy hay gặp: quên <b>cha/mẹ của người chết</b> còn sống (câu 140, 141); quên người bị loại không được tính vào suất (câu 120: 70 chứ không phải 75); quên rằng thừa kế nhận được trước đó là tài sản riêng (câu 119, 134).</p>

<h3>7. Tố tụng dân sự</h3>
<p><b>2 cấp xét xử</b>: sơ thẩm, phúc thẩm. Giám đốc thẩm, tái thẩm = thủ tục đặc biệt, không phải cấp xét xử.</p>
<p>HĐXX sơ thẩm: 1 TP + 2 HTND (đặc biệt 2 TP + 3 HTND). Phúc thẩm: <b>3 Thẩm phán</b>. Rút gọn: 1 TP.</p>`,

c3: `
<h2>Chương 3 · Pháp luật lao động (BLLĐ 2019)</h2>
<h3>1. Nhận diện HĐLĐ (Đ13)</h3>
<p>Là HĐLĐ nếu có: <b>việc làm có trả công/tiền lương</b> + <b>sự quản lý, điều hành, giám sát</b> của một bên. <b>Tên gọi không quan trọng</b>; giao kết sai hình thức (không bằng văn bản) thì quan hệ LĐ <b>vẫn tồn tại</b>.</p>
<p>Người lao động (Đ3): làm việc theo thỏa thuận + được trả lương + chịu quản lý, giám sát. Tổ chức đại diện NLĐ tại cơ sở = công đoàn cơ sở + tổ chức của NLĐ tại doanh nghiệp.</p>
<p>NSDLĐ <b>không được</b> (Đ17): giữ bản chính giấy tờ tùy thân, văn bằng; buộc đặt cọc; buộc làm để trả nợ.</p>

<h3>2. ⭐ Bảng số phải thuộc</h3>
<table><tr><th>Nội dung</th><th>Con số</th></tr>
<tr><td>Loại HĐLĐ</td><td><b>2 loại</b>: không xác định thời hạn; xác định thời hạn <b>≤ 36 tháng</b> (đã bỏ HĐ mùa vụ)</td></tr>
<tr><td>Ký HĐ xác định thời hạn</td><td>Tối đa <b>2 lần</b>; lần 3 phải là không xác định thời hạn</td></tr>
<tr><td>HĐ hết hạn mà vẫn làm</td><td>Trong <b>30 ngày</b> phải ký HĐ mới; quá 30 ngày → thành <b>không xác định thời hạn</b></td></tr>
<tr><td>Thử việc tối đa (Đ25)</td><td><b>180</b> ngày: người quản lý doanh nghiệp | <b>60</b>: cao đẳng trở lên | <b>30</b>: trung cấp, CNKT, nhân viên nghiệp vụ | <b>6 ngày làm việc</b>: công việc khác</td></tr>
<tr><td>Lương thử việc</td><td>≥ <b>85%</b></td></tr>
<tr><td>Thử việc</td><td>Chỉ <b>1 lần</b>/1 công việc; HĐ &lt; <b>1 tháng</b> không thử việc; trong thử việc được hủy <b>không cần báo trước, không bồi thường</b>; hết thử việc NSDLĐ <b>phải thông báo kết quả</b></td></tr>
<tr><td>Học nghề, tập nghề xong</td><td><b>Phải</b> ký HĐLĐ khi đủ điều kiện</td></tr>
<tr><td>Đào tạo bằng tiền NSDLĐ</td><td>Ký <b>hợp đồng đào tạo nghề</b>; vi phạm cam kết → <b>bồi hoàn chi phí đào tạo</b></td></tr></table>

<h3>3. Báo trước khi đơn phương chấm dứt</h3>
<table><tr><th>Loại HĐ</th><th>NLĐ (Đ35)</th><th>NSDLĐ (Đ36)</th></tr>
<tr><td>Không xác định thời hạn</td><td>45 ngày</td><td>45 ngày</td></tr>
<tr><td>12 – 36 tháng</td><td>30 ngày</td><td>30 ngày</td></tr>
<tr><td>&lt; 12 tháng</td><td>3 ngày làm việc</td><td>3 ngày làm việc</td></tr></table>
<ul><li><b>NLĐ</b>: KHÔNG cần lý do, chỉ cần báo trước. <b>Không cần báo trước</b> khi: bị trả lương không đủ/không đúng hạn, không bố trí đúng việc, bị ngược đãi/quấy rối, đủ tuổi nghỉ hưu, thai sản phải nghỉ…</li>
<li><b>NSDLĐ</b>: PHẢI có căn cứ (thường xuyên không hoàn thành công việc <i>theo quy chế đánh giá</i>; ốm đau dài ngày; thiên tai; <b>tự ý bỏ việc 5 ngày làm việc LIÊN TỤC</b>…) + báo trước đúng hạn. Thiếu 1 trong 2 → <b>trái luật</b>.</li>
<li>Hậu quả NSDLĐ chấm dứt trái luật (Đ41): nhận lại NLĐ, trả lương + BH những ngày không được làm + <b>ít nhất 2 tháng lương</b> + bồi thường những ngày vi phạm báo trước.</li></ul>
<h3>4. Kỷ luật lao động (Đ124, 125)</h3>
<p>4 hình thức: <b>khiển trách → kéo dài nâng lương ≤6 tháng → cách chức → sa thải</b> (nặng nhất). Cấm phạt tiền, trừ lương.</p>
<p>Sa thải khi: trộm cắp, tham ô, đánh bạc, cố ý gây thương tích, ma túy <b>tại nơi làm việc</b>; tiết lộ bí mật; tái phạm khi chưa xóa kỷ luật; tự ý bỏ việc <b>5 ngày CỘNG DỒN/30 ngày</b> hoặc 20 ngày cộng dồn/365 ngày.</p>
<p class="tip">5 ngày <b>liên tục</b> → đơn phương chấm dứt. 5 ngày <b>cộng dồn</b> trong 30 ngày → sa thải.</p>`,

c4: `
<h2>Chương 4 · Luật hình sự</h2>
<h3>1. Tội phạm – 4 dấu hiệu</h3>
<p>(1) Nguy hiểm đáng kể cho xã hội; (2) <b>có lỗi</b>; (3) trái pháp luật hình sự; (4) phải chịu hình phạt. "Trái đạo đức" <b>không</b> phải dấu hiệu.</p>
<h3>2. ⭐ Phân loại tội phạm (Đ9) – căn cứ MỨC CAO NHẤT CỦA KHUNG</h3>
<table><tr><th>Loại</th><th>Max khung</th><th>Thời hiệu truy cứu</th></tr>
<tr><td>Ít nghiêm trọng</td><td>Phạt tiền, CTKGG, tù ≤ <b>3 năm</b></td><td>5 năm</td></tr>
<tr><td>Nghiêm trọng</td><td>&gt;3 – <b>7 năm</b></td><td>10 năm</td></tr>
<tr><td>Rất nghiêm trọng</td><td>&gt;7 – <b>15 năm</b></td><td>15 năm</td></tr>
<tr><td>Đặc biệt nghiêm trọng</td><td>&gt;15 – 20 năm, chung thân, tử hình</td><td>20 năm</td></tr></table>
<p class="tip">Không nhìn mức Tòa tuyên, VKS đề nghị, mức thấp nhất, hay chữ "ít nghiêm trọng" ghi trong điều luật. Khoản chỉ có hình phạt <b>bổ sung</b> ("còn có thể bị…") → <b>không phân loại</b>.</p>
<h3>3. ⭐ 4 loại lỗi</h3>
<table><tr><th>Lỗi</th><th>Lý trí (thấy trước?)</th><th>Ý chí</th><th>Ví dụ đề</th></tr>
<tr><td>Cố ý trực tiếp</td><td>Thấy trước</td><td><b>Mong muốn</b> hậu quả</td><td>Bắn chết người</td></tr>
<tr><td>Cố ý gián tiếp</td><td>Thấy trước có thể xảy ra</td><td>Không mong nhưng <b>bỏ mặc</b></td><td>Bẫy điện bắt <b>trộm</b> (nhắm vào người); truy đuổi nạn nhân tốc độ cao (AL 47/2021)</td></tr>
<tr><td>Vô ý vì quá tự tin</td><td>Thấy trước</td><td><b>Tin</b> sẽ không xảy ra / ngăn được</td><td>Bẫy <b>chuột</b>, có cảnh báo, canh gác, người qua lại bị giật</td></tr>
<tr><td>Vô ý do cẩu thả</td><td><b>Không thấy trước</b> dù phải thấy</td><td>—</td><td>Bác sĩ sơ suất kê sai thuốc</td></tr></table>
<p>Sự kiện bất ngờ (không thể/không buộc phải thấy trước) → không chịu TNHS.</p>
<h3>4. Tuổi & năng lực TNHS</h3>
<ul><li>Đủ <b>16</b>: mọi tội. Đủ <b>14</b> – &lt;16: chỉ tội <b>rất NT, đặc biệt NT</b> ở các điều liệt kê (giết người, cố ý gây thương tích, hiếp dâm, cướp, bắt cóc, cưỡng đoạt, <b>cướp giật</b>, trộm cắp, ma túy…).</li>
<li>Bệnh tâm thần mất nhận thức → <b>không phải chịu TNHS</b> (Đ21). Say rượu bia, chất kích thích → <b>vẫn chịu</b> (Đ13).</li>
<li>Vượt quá phòng vệ chính đáng → vẫn có lỗi, chịu TNHS (giảm nhẹ).</li></ul>
<h3>5. Hình phạt</h3>
<p><b>Chính</b>: cảnh cáo, phạt tiền*, CTKGG (<b>6 tháng – 3 năm</b>), trục xuất*, tù có thời hạn (3 tháng – 20 năm), chung thân, tử hình. <b>Bổ sung</b>: cấm đảm nhiệm chức vụ, cấm cư trú, quản chế (1–5 năm), tước quyền công dân, tịch thu tài sản, phạt tiền*, trục xuất*. (*) <b>phạt tiền, trục xuất</b> vừa chính vừa bổ sung.</p>
<p>Biện pháp tư pháp (tịch thu vật liên quan, bồi thường, xin lỗi, bắt buộc chữa bệnh) không phải hình phạt → <b>không có án tích</b>. Tạm giam = biện pháp ngăn chặn (bảo đảm điều tra).</p>
<h3>6. ⭐ Tổng hợp hình phạt – công thức</h3>
<div class="flow">
<div class="fstep"><b>Quy đổi</b>: 3 ngày CTKGG = 1 ngày tù. Tạm giam: 1 ngày = 1 ngày tù = 3 ngày CTKGG. Trần: tù ≤ <b>30 năm</b>; CTKGG ≤ 3 năm.</div>
<div class="fstep"><b>A. Phạm nhiều tội, xét xử 1 lần (Đ55)</b>: cộng các án (đổi CTKGG ra tù) → áp trần 30 → trừ tạm giam.<br>VD câu 232: 3 năm CTKGG (=1 năm) + 15 = 16 → trừ 4 tháng tạm giam = <b>15n8t</b>.</div>
<div class="fstep"><b>B. Tội CŨ (thực hiện trước bản án đang chấp hành) – Đ56 k1</b>:<br><span class="formula">min(Án cũ + Án mới, 30) − thời gian đã chấp hành</span><br>VD câu 245: 15n7t + 18 = 33n7t → 30 → − 1n2t = <b>28n10t</b>. (Câu 219: 32 → 30 − 5 = <b>25</b>.)</div>
<div class="fstep"><b>C. Tội MỚI (phạm trong khi đang chấp hành) – Đ56 k2</b>:<br><span class="formula">min((Án cũ − đã chấp hành) + Án mới, 30)</span><br>VD câu 233: (20 − 3) + 15 = 32 → <b>30</b>.</div>
<div class="fstep"><b>D. Đang hưởng án treo mà bị xét xử tội khác</b> (dù tội mới hay tội trước): buộc chấp hành <b>mức án tù</b> của bản án treo (không lấy thời gian thử thách, không trừ thời gian thử thách đã qua) + án mới.<br>VD câu 206: 2n9t + (2 năm CTKGG = 8 tháng) = <b>3n5t</b>.</div></div>
<h3>7. Án treo – xóa án tích</h3>
<ul><li>Án treo: phạt tù <b>không quá 3 năm</b>; thử thách = <b>2 × mức án tù</b>, trong khoảng <b>1 – 5 năm</b>. Tạm giam <b>không</b> trừ vào thời gian thử thách.</li>
<li>Đương nhiên xóa án tích sau khi chấp hành xong: <b>1 năm</b> (cảnh cáo, phạt tiền, CTKGG, án treo); <b>2 năm</b> (tù ≤5 năm); <b>3 năm</b> (tù 5–15 năm); <b>5 năm</b> (tù &gt;15 năm, chung thân, tử hình được giảm).</li></ul>`
};
