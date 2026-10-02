import { motion } from "motion/react";
import { Book, Scale, ClipboardCheck, AlertCircle, FileText, ExternalLink, ChevronRight, Info } from "lucide-react";

export default function Regulations() {
  const appendixI = [
    { stt: "1", moTa: "Tình huống có nguy cơ gây ra sự cố (near miss)", dienBien: "A", phanNhom: "Chưa xảy ra (NC0)", hinhThuc: "Báo cáo tự nguyện" },
    { stt: "2", moTa: "Sự cố đã xảy ra, chưa tác động trực tiếp đến người bệnh", dienBien: "B", phanNhom: "Tổn thương nhẹ (NC1)", hinhThuc: "Báo cáo tự nguyện" },
    { stt: "3", moTa: "Sự cố đã xảy ra tác động trực tiếp đến người bệnh, chưa gây nguy hại", dienBien: "C", phanNhom: "Tổn thương nhẹ (NC1)", hinhThuc: "Báo cáo tự nguyện" },
    { stt: "4", moTa: "Sự cố đã xảy ra tác động trực tiếp đến người bệnh, cần phải theo dõi hoặc đã can thiệp điều trị kịp thời nên không gây nguy hại", dienBien: "D", phanNhom: "Tổn thương nhẹ (NC1)", hinhThuc: "Báo cáo tự nguyện" },
    { stt: "5", moTa: "Sự cố đã xảy ra gây nguy hại tạm thời và cần phải can thiệp điều trị", dienBien: "E", phanNhom: "Tổn thương trung bình (NC2)", hinhThuc: "Báo cáo tự nguyện" },
    { stt: "6", moTa: "Sự cố đã xảy ra gây nguy hại tạm thời, cần phải can thiệp điều trị và kéo dài thời gian nằm viện", dienBien: "F", phanNhom: "Tổn thương trung bình (NC2)", hinhThuc: "Báo cáo tự nguyện" },
    { stt: "7", moTa: "Sự cố đã xảy ra gây nguy hại kéo dài, để lại di chứng", dienBien: "G", phanNhom: "Tổn thương nặng (NC3)", hinhThuc: "Báo cáo bắt buộc" },
    { stt: "8", moTa: "Sự cố đã xảy ra gây nguy hại cần phải hồi sức tích cực", dienBien: "H", phanNhom: "Tổn thương nặng (NC3)", hinhThuc: "Báo cáo bắt buộc" },
    { stt: "9", moTa: "Sự cố đã xảy ra có ảnh hưởng hoặc trực tiếp gây tử vong", dienBien: "I", phanNhom: "Tổn thương nặng (NC3)", hinhThuc: "Báo cáo bắt buộc" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-10 pb-20"
    >
      {/* Introduction Header */}
      <div className="glass-card p-8 border-l-4 border-l-medical-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <FileText size={120} />
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-medical-primary text-white rounded-2xl shadow-lg shadow-medical-primary/20">
              <FileText size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-display font-black text-slate-900 leading-tight">
                Thông tư 43/2018/TT-BYT
              </h2>
              <p className="text-sm text-medical-primary font-bold uppercase tracking-wider mt-1">
                Hướng dẫn phòng ngừa sự cố y khoa trong cơ sở KB, CB
              </p>
            </div>
          </div>
          <a 
            href="https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Thong-tu-43-2018-TT-BYT-huong-dan-phong-ngua-su-co-y-khoa-trong-co-so-kham-benh-chua-benh-366845.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-200"
          >
            <span>Thư viện pháp luật</span>
            <ExternalLink size={14} />
          </a>
        </div>
        <div className="mt-6 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
          <p className="text-sm text-slate-600 leading-relaxed italic">
            Thông tư này quy định việc báo cáo, phân tích và phản hồi sự cố y khoa; trách nhiệm của các cơ quan, tổ chức, cá nhân có liên quan. Áp dụng đối với các cơ sở khám bệnh, chữa bệnh và các cơ quan, tổ chức, cá nhân có liên quan trên toàn quốc.
          </p>
        </div>
      </div>

      {/* Definitions Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <Book className="text-medical-primary" />
          <h3 className="text-xl font-bold text-slate-800">1. Giải thích từ ngữ (Điều 2)</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 space-y-3 bg-white">
            <h4 className="font-black text-rose-600 text-sm uppercase">Sự cố y khoa (AE)</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Là các tình huống không mong muốn xảy ra trong quá trình chẩn đoán, chăm sóc và điều trị do các yếu tố khách quan, chủ quan mà không phải do diễn biến bệnh lý hoặc cơ địa người bệnh, tác động sức khỏe, tính mạng của người bệnh.
            </p>
          </div>
          <div className="glass-card p-6 space-y-3 bg-white">
            <h4 className="font-black text-amber-600 text-sm uppercase">Tình huống Near-miss</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Là tình huống đã xảy ra nhưng chưa gây hậu quả hoặc gần như xảy ra nhưng được phát hiện và ngăn chặn kịp thời, chưa gây tổn thương đến sức khỏe người bệnh.
            </p>
          </div>
          <div className="glass-card p-6 space-y-3 bg-white">
            <h4 className="font-black text-emerald-600 text-sm uppercase">Nguyên nhân gốc rễ</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Là nguyên nhân ban đầu có mối quan hệ nhân quả trực tiếp dẫn đến việc xảy ra sự cố y khoa, nguyên nhân gốc có thể khắc phục được để phòng ngừa sự cố y khoa.
            </p>
          </div>
        </div>
      </section>

      {/* Appendix I - Classification Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <Scale className="text-medical-primary" />
          <h3 className="text-xl font-bold text-slate-800">2. Phân loại mức độ tổn thương (Phụ lục I)</h3>
        </div>
        <div className="glass-card overflow-hidden border-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 border-r border-slate-800 font-bold text-center">STT</th>
                  <th className="p-4 border-r border-slate-800 font-bold">Mô tả sự cố y khoa</th>
                  <th className="p-4 border-r border-slate-800 font-bold text-center">Diễn biến</th>
                  <th className="p-4 border-r border-slate-800 font-bold">Mức độ nguy cơ (NC)</th>
                  <th className="p-4 font-bold">Hình thức báo cáo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {appendixI.map((item, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                    <td className="p-4 text-center font-bold text-slate-400 border-r border-slate-100">{item.stt}</td>
                    <td className="p-4 font-medium text-slate-700 leading-normal border-r border-slate-100">{item.moTa}</td>
                    <td className="p-4 text-center font-black text-medical-primary border-r border-slate-100">{item.dienBien}</td>
                    <td className="p-4 border-r border-slate-100">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                        item.phanNhom.includes("NC0") ? "bg-slate-100 text-slate-600" :
                        item.phanNhom.includes("NC1") ? "bg-blue-100 text-blue-700" :
                        item.phanNhom.includes("NC2") ? "bg-amber-100 text-amber-700" :
                        "bg-rose-100 text-rose-700"
                      }`}>
                        {item.phanNhom}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`font-bold ${item.hinhThuc.includes("bắt buộc") ? "text-rose-600" : "text-emerald-600"}`}>
                        {item.hinhThuc}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4 italic text-[10px] text-slate-500">
            <p>¹ Tổn thương nhẹ: Tổn thương hồi phục hoặc không cần can thiệp điều trị.</p>
            <p>² Tổn thương trung bình: Tổn thương hồi phục, cần can thiệp điều trị, kéo dài thời gian nằm viện, ảnh hưởng chức năng lâu dài.</p>
            <p>³ Tổn thương nặng: Tổn thương đòi hỏi phải cấp cứu hoặc can thiệp điều trị lớn, gây mất chức năng vĩnh viễn hoặc tử vong.</p>
          </div>
        </div>
      </section>

      {/* Appendix II - Serious Incidents */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <AlertCircle className="text-medical-primary" />
          <h3 className="text-xl font-bold text-slate-800">3. Danh mục sự cố nghiêm trọng (Phụ lục II)</h3>
        </div>
        <div className="space-y-6">
          {/* I. SỰ CỐ PHẪU THUẬT */}
          <div className="glass-card p-0 overflow-hidden bg-white border-l-4 border-l-rose-500 shadow-md">
            <div className="bg-rose-50/50 p-4 border-b border-slate-200">
              <h4 className="font-bold text-rose-700 uppercase tracking-wider text-sm">I. SỰ CỐ PHẪU THUẬT</h4>
            </div>
            <div className="p-6 space-y-6 text-sm text-slate-700">
              <div className="space-y-2">
                <p className="font-bold">1. Phẫu thuật sai vị trí (bộ phận cơ thể):</p>
                <p className="pl-4">Là phẫu thuật ở vị trí cơ thể người bệnh không đúng với những dữ kiện ghi trong hồ sơ bệnh án, ngoại trừ những tình huống khẩn cấp như:</p>
                <p className="pl-8">A. Thay đổi vị trí phẫu thuật xảy ra quá trình phẫu thuật</p>
                <p className="pl-8">B. Sự thay đổi này được chấp thuận.</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold">2. Phẫu thuật sai người bệnh:</p>
                <p className="pl-4">Là phẫu thuật trên người bệnh không đúng với những dữ kiện về nhận diện người bệnh ghi trong hồ sơ bệnh án.</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold">3. Phẫu thuật sai phương pháp (sai quy trình) gây tổn thương nặng:</p>
                <p className="pl-4">Là phương pháp phẫu thuật thực hiện không đúng với kế hoạch phẫu thuật đã đề ra trước đó, ngoại trừ những tình huống khẩn cấp như:</p>
                <p className="pl-8">A. Thay đổi phương pháp phẫu thuật xảy ra trong quá trình phẫu thuật.</p>
                <p className="pl-8">B. Sự thay đổi này được chấp thuận.</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold">4. Bỏ quên y dụng cụ, vật tư tiêu hao trong cơ thể người bệnh sau khi kết thúc phẫu thuật hoặc những thủ thuật xâm lấn khác:</p>
                <p className="pl-4 font-semibold text-slate-500">Ngoại trừ:</p>
                <p className="pl-8 italic">A. Y dụng cụ đó được cấy ghép vào người bệnh (theo chỉ định).</p>
                <p className="pl-8 italic">B. Y dụng cụ đó có trước phẫu thuật và được chủ ý giữ lại.</p>
                <p className="pl-8 italic">C. Y dụng cụ không có trước phẫu thuật được chủ ý để lại do có thể nguy hại khi lấy bỏ. Ví dụ như: những kim rất nhỏ hoặc những mảnh vỡ ốc vít.</p>
              </div>
              <p className="font-bold">5. Tử vong xảy ra trong toàn bộ quá trình phẫu thuật (tiền mê, rạch da, đóng da) hoặc ngay sau phẫu thuật trên người bệnh có phân loại ASA độ I.</p>
            </div>
          </div>

          {/* II. SỰ CỐ DO TRANG THIẾT BỊ */}
          <div className="glass-card p-0 overflow-hidden bg-white border-l-4 border-l-amber-500 shadow-md">
            <div className="bg-amber-50/50 p-4 border-b border-slate-200">
              <h4 className="font-bold text-amber-700 uppercase tracking-wider text-sm">II. SỰ CỐ DO TRANG THIẾT BỊ</h4>
            </div>
            <div className="p-6 space-y-6 text-sm text-slate-700">
              <p><span className="font-bold">6.</span> Tử vong hoặc di chứng nặng liên quan tới thuốc, thiết bị hoặc sinh phẩm</p>
              <p><span className="font-bold">7.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng liên quan đến việc sử dụng hoặc liên quan đến chức năng của y dụng cụ trong quá trình chăm sóc người bệnh khác với kế hoạch đề ra ban đầu.</p>
              <div className="space-y-2">
                <p><span className="font-bold">8.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng liên quan đến thuyên tắc khí nội mạch trong quá trình chăm sóc, điều trị người bệnh.</p>
                <p className="pl-4 italic text-slate-500 font-semibold">Ngoại trừ: Những thủ thuật ngoại thần kinh hoặc tim mạch được xác định có nguy cơ thuyên tắc khí nội mạch cao.</p>
              </div>
            </div>
          </div>

          {/* III. SỰ CỐ LIÊN QUAN ĐẾN QUẢN LÝ NGƯỜI BỆNH */}
          <div className="glass-card p-0 overflow-hidden bg-white border-l-4 border-l-blue-500 shadow-md">
            <div className="bg-blue-50/50 p-4 border-b border-slate-200">
              <h4 className="font-bold text-blue-700 uppercase tracking-wider text-sm">III. SỰ CỐ LIÊN QUAN ĐẾN QUẢN LÝ NGƯỜI BỆNH</h4>
            </div>
            <div className="p-6 space-y-4 text-sm text-slate-700">
              <p><span className="font-bold">9.</span> Giao nhầm trẻ sơ sinh</p>
              <p><span className="font-bold">10.</span> Người bệnh trốn viện bị tử vong hoặc bị di chứng nghiêm trọng</p>
              <p><span className="font-bold">11.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng do tự tử tại cơ sở khám bệnh, chữa bệnh.</p>
            </div>
          </div>

          {/* IV. SỰ CỐ LIÊN QUAN ĐẾN CHĂM SÓC */}
          <div className="glass-card p-0 overflow-hidden bg-white border-l-4 border-l-emerald-500 shadow-md">
            <div className="bg-emerald-50/50 p-4 border-b border-slate-200">
              <h4 className="font-bold text-emerald-700 uppercase tracking-wider text-sm">IV. SỰ CỐ LIÊN QUAN ĐẾN CHĂM SÓC TẠI CƠ SỞ KHÁM BỆNH, CHỮA BỆNH</h4>
            </div>
            <div className="p-6 space-y-6 text-sm text-slate-700">
              <div className="space-y-2">
                <p><span className="font-bold">12. Người bệnh tử vong hoặc di chứng nghiêm trọng liên quan đến lỗi dùng thuốc:</span></p>
                <p className="pl-4">Bao gồm: Cho một loại thuốc mà biết người bệnh có tiền sử dị ứng thuốc và tương tác thuốc có khả năng đưa đến tử vong hoặc di chứng nghiêm trọng.</p>
                <p className="pl-4 italic text-slate-500 font-semibold">Ngoại trừ: Những khác biệt có lý do của việc lựa chọn thuốc và liều dùng trong xử trí lâm sàng.</p>
              </div>
              <p><span className="font-bold">13.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng liên quan đến tán huyết do truyền nhầm nhóm máu</p>
              <div className="space-y-2">
                <p><span className="font-bold">14. Sản phụ tử vong hoặc di chứng nghiêm trọng liên quan đến quá trình chuyển dạ, sinh con:</span></p>
                <p className="pl-4">Bao gồm những sự cố xảy ra trong thời kỳ hậu sản (42 ngày sau sinh).</p>
                <p className="pl-4 italic text-slate-500 font-semibold">Ngoại trừ:</p>
                <p className="pl-8">A. Thuyên tắc phổi hoặc thuyên tắc ối</p>
                <p className="pl-8">B. Gan nhiễm mỡ cấp tính trong thai kỳ</p>
                <p className="pl-8">C. Bệnh cơ tim.</p>
              </div>
              <p><span className="font-bold">15.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng do hạ đường huyết trong thời gian điều trị.</p>
              <p><span className="font-bold">16.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng (vàng da nhân) do tăng bilirubin máu ở trẻ sơ sinh.</p>
              <p><span className="font-bold">17.</span> Loét do tì đè độ 3 hoặc 4 xảy ra trong lúc nằm viện.</p>
              <p><span className="font-bold">18.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng do tập vật lý trị liệu gây sang chấn cột sống</p>
              <div className="space-y-2">
                <p><span className="font-bold">19. Nhầm lẫn trong cấy ghép mô tạng:</span></p>
                <p className="pl-4 italic text-slate-500 font-semibold">Bao gồm nhầm lẫn tinh trùng hoặc trứng trong thụ tinh nhân tạo</p>
              </div>
            </div>
          </div>

          {/* V. SỰ CỐ DO MÔI TRƯỜNG */}
          <div className="glass-card p-0 overflow-hidden bg-white border-l-4 border-l-slate-400 shadow-md">
            <div className="bg-slate-50 p-4 border-b border-slate-200">
              <h4 className="font-bold text-slate-700 uppercase tracking-wider text-sm">V. SỰ CỐ DO MÔI TRƯỜNG</h4>
            </div>
            <div className="p-6 space-y-6 text-sm text-slate-700">
              <div className="space-y-2">
                <p><span className="font-bold">20. Người bệnh tử vong hoặc di chứng nghiêm trọng do điện giật:</span></p>
                <p className="pl-4 italic text-slate-500 font-semibold">Ngoại trừ: Những sự cố xảy ra do điều trị bằng điện (sốc điện phá rung hoặc chuyển nhịp bằng điện chọn lọc).</p>
              </div>
              <div className="space-y-2">
                <p><span className="font-bold">21. Tai nạn do thiết kế đường oxy hay những loại khí khác cung cấp cho người bệnh như:</span></p>
                <p className="pl-8">A. Nhầm lẫn chất khí. Hoặc</p>
                <p className="pl-8">B. Chất khí lẫn độc chất</p>
              </div>
              <p><span className="font-bold">22.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng do bỏng phát sinh do bất kỳ nguyên nhân nào khi được chăm sóc tại cơ sở.</p>
              <p><span className="font-bold">23.</span> Người bệnh tử vong hoặc di chứng nghiêm trọng do té ngã trong lúc được chăm sóc y tế tại cơ sở.</p>
            </div>
          </div>

          {/* VI. SỰ CỐ ĐƯỢC CHO LÀ PHẠM TỘI HÌNH SỰ */}
          <div className="glass-card p-0 overflow-hidden bg-white border-l-4 border-l-slate-900 shadow-md">
            <div className="bg-slate-900 p-4 border-b border-slate-800">
              <h4 className="font-bold text-white uppercase tracking-wider text-sm">VI. SỰ CỐ ĐƯỢC CHO LÀ PHẠM TỘI HÌNH SỰ</h4>
            </div>
            <div className="p-6 space-y-4 text-sm text-slate-700">
              <p><span className="font-bold">24.</span> Giả mạo nhân viên y tế để điều trị cho người bệnh</p>
              <p><span className="font-bold">25.</span> Bắt cóc (hay dụ dỗ) người bệnh ở mọi lứa tuổi</p>
              <p><span className="font-bold">26.</span> Tấn công tình dục người bệnh trong khuôn viên bệnh viện</p>
              <p><span className="font-bold">27.</span> Gây tử vong hoặc thương tích nghiêm trọng cho người bệnh hoặc nhân viên y tế trong khuôn viên cơ sở khám bệnh, chữa bệnh</p>
              <p><span className="font-bold">28.</span> Các sự cố y khoa nghiêm trọng khác (NC3 loại G, H, I) không đề cập trong các mục từ 1 đến 27</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specific Notes section */}
      <section className="bg-medical-primary/5 p-8 rounded-3xl border border-medical-primary/20 space-y-6">
        <div className="flex items-center gap-3">
          <Info className="text-medical-primary" />
          <h3 className="text-xl font-bold text-medical-primary">Lưu ý quan trọng về Báo cáo</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold leading-none">1</div>
              <div>
                <p className="font-bold text-slate-800">Hình thức báo cáo tự nguyện (Mức A-F)</p>
                <p className="text-sm text-slate-600 mt-1">Sử dụng Mẫu báo cáo tại Phụ lục III. Có thể báo cáo bằng văn bản hoặc điện tử. Khuyến khích mọi NVYT tham gia nhận diện.</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs font-bold leading-none">2</div>
              <div>
                <p className="font-bold text-slate-800">Hình thức báo cáo bắt buộc (Mức G-I)</p>
                <p className="text-sm text-slate-600 mt-1">Phải báo cáo hỏa tốc bằng văn bản hoặc điện tử cho Sở Y tế/Bộ Y tế trong vòng 24 GIỜ kể từ khi xảy ra sự cố.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reference Footer */}
      <div className="text-center pt-8 border-t border-slate-200">
        <p className="text-xs text-slate-400 mb-2">Thông tin tra cứu trực tuyến chính thức:</p>
        <a 
          href="https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Thong-tu-43-2018-TT-BYT-huong-dan-phong-ngua-su-co-y-khoa-trong-co-so-kham-benh-chua-benh-366845.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-medical-primary hover:underline font-bold text-sm"
        >
          Tham khảo chi tiết tại Thư viện Pháp luật <ExternalLink size={14} />
        </a>
      </div>
    </motion.div>
  );
}
