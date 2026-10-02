import { motion } from "motion/react";
import { ExternalLink, CheckCircle2, AlertCircle, FileText, User, Calendar, MapPin, Activity, Heart, Copy, Share2, MonitorCheck } from "lucide-react";

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function ReportGuide() {
  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={container}
      className="space-y-8"
    >
      {/* Header section */}
      <motion.div variants={item} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-medical-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-display font-black text-slate-900 mb-4 uppercase tracking-tight">Hệ Thống Báo Cáo Sự Cố</h2>
          <p className="text-slate-600 leading-relaxed max-w-3xl">
            Báo cáo sự cố y khoa kịp thời và chính xác là bước đầu tiên quan trọng nhất trong việc cải thiện an toàn người bệnh. 
            Sử dụng hệ thống chính thức của bệnh viện để ghi nhận và theo dõi các sự cố.
          </p>
        </div>
      </motion.div>

      {/* NEW Instruction Section */}
      <motion.div variants={item} className="bg-indigo-50 p-8 rounded-3xl border-2 border-indigo-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-black flex items-center gap-3 text-indigo-900 uppercase tracking-tight">
              <MonitorCheck size={28} className="text-medical-primary" />
              Hướng dẫn báo cáo trên phần mềm Quản lý sự cố
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-indigo-100 shadow-sm">
                <p className="text-sm font-bold text-medical-primary mb-2 flex items-center gap-2">
                  <Copy size={16} /> Bước 1: Copy dữ liệu
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Tại tab <span className="text-indigo-700 font-bold font-mono uppercase">Phân tích</span>, hãy copy phần <span className="font-bold underline text-indigo-900">Tóm tắt sự cố</span> và <span className="font-bold underline text-indigo-900">Phân tích chi tiết</span> đã được AI chuẩn hóa.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-indigo-100 shadow-sm">
                <p className="text-sm font-bold text-medical-primary mb-2 flex items-center gap-2">
                  <Share2 size={16} /> Bước 2: Dán vào phần mềm
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Dán nội dung vào đầy đủ các trường tương ứng trong phần mềm Quản lý sự cố để giúp phòng QLCL dễ dàng tổng hợp và phân tích xu hướng.
                </p>
              </div>
            </div>
          </div>
          <div className="shrink-0 flex items-center">
            <a 
              href="https://qlsc.maysoft.io/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-10 py-5 bg-medical-primary text-white font-black rounded-2xl shadow-lg shadow-medical-primary/25 hover:scale-105 transition-transform active:scale-95 group uppercase tracking-wider text-sm"
            >
              ĐẾN TRANG BÁO CÁO
              <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main Guide Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={item} className="lg:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3 uppercase tracking-tight">
              <CheckCircle2 className="text-emerald-500" />
              Nguyên tắc "5W1H" trong báo cáo sự cố
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: <User className="text-blue-500" />, title: "Who (Ai?)", text: "Ghi rõ những người liên quan (người bệnh, nhân viên, nhân chứng). Không nhằm mục đích đổ lỗi." },
                { icon: <Activity className="text-rose-500" />, title: "What (Cái gì?)", text: "Mô tả chính xác chuyện gì đã xảy ra. Sự việc diễn biến như thế nào?" },
                { icon: <Calendar className="text-amber-500" />, title: "When (Khi nào?)", text: "Thời điểm chính xác xảy ra sự cố (ngày, giờ)." },
                { icon: <MapPin className="text-indigo-500" />, title: "Where (Ở đâu?)", text: "Địa điểm cụ thể xảy ra sự cố (khoa, phòng, hành lang...)." },
                { icon: <AlertCircle className="text-purple-500" />, title: "Why (Tại sao?)", text: "Các yếu tố góp phần hoặc nguyên nhân trực tiếp nhận thấy ngay lúc đó." },
                { icon: <FileText className="text-slate-500" />, title: "How (Như thế nào?)", text: "Mô tả chi tiết trình tự các bước dẫn đến sự cố." },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 mb-2">
                    {item.icon}
                    <span className="font-bold text-slate-700">{item.title}</span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-tight">Cách viết mô tả hiệu quả</h3>
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <p className="text-sm font-bold text-emerald-800 mb-2">✅ Nên thực hiện:</p>
                <ul className="text-sm text-emerald-700 space-y-2 list-disc ml-5 font-medium">
                  <li>Sử dụng ngôn ngữ khách quan, chỉ nêu sự việc (Fact-based).</li>
                  <li>Mô tả trình tự thời gian rõ ràng.</li>
                  <li>Ghi rõ các biện pháp xử lý tức thì đã thực hiện.</li>
                  <li>Nêu rõ tình trạng của người bệnh ngay sau sự cố.</li>
                </ul>
              </div>
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl">
                <p className="text-sm font-bold text-rose-800 mb-2">❌ Tránh thực hiện:</p>
                <ul className="text-sm text-rose-700 space-y-2 list-disc ml-5 font-medium">
                  <li>Tránh dùng các từ ngữ mang tính phán xét, đổ lỗi.</li>
                  <li>Không đưa các ý kiến chủ quan hoặc suy diễn chưa có bằng chứng.</li>
                  <li>Không viết quá sơ sài hoặc bỏ qua các chi tiết quan trọng.</li>
                </ul>
              </div>
            </div>
          </section>
        </motion.div>

        {/* Sidebar info */}
        <motion.div variants={item} className="space-y-6">
          <div className="p-8 bg-gradient-to-br from-indigo-50 to-white rounded-3xl border border-indigo-100 shadow-sm text-center">
            <Heart size={48} className="text-rose-500 mx-auto mb-4 fill-rose-100" />
            <h4 className="text-xl font-bold text-indigo-900 mb-2 uppercase tracking-tight">Cám ơn bạn đã tích cực báo cáo!</h4>
            <p className="text-sm text-indigo-700 italic leading-relaxed">
              "Sự minh bạch của bạn giúp chúng tôi xây dựng một môi trường y tế an toàn hơn."
            </p>
          </div>

          <div className="glass-card p-6 border-l-4 border-l-medical-primary">
            <h4 className="font-bold text-slate-800 mb-2">Tầm quan trọng</h4>
            <p className="text-sm text-slate-600 leading-relaxed italic">
              "Mỗi báo cáo của bạn là một cơ hội để hệ thống học hỏi và ngăn chặn những sự cố tương tự xảy ra trong tương lai. An toàn của người bệnh nằm trong tay chúng ta."
            </p>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
            <h4 className="font-bold mb-4 flex items-center gap-2 uppercase tracking-tight">
              <Activity size={18} className="text-medical-secondary" />
              Lợi ích hệ thống
            </h4>
            <ul className="space-y-3 text-sm text-slate-300 font-medium">
              <li className="flex gap-2">
                <span className="text-medical-secondary font-black">•</span>
                Giúp phòng QLCL dễ dàng tổng hợp dữ liệu.
              </li>
              <li className="flex gap-2">
                <span className="text-medical-secondary font-black">•</span>
                Rút ngắn thời gian xử lý sự cố.
              </li>
              <li className="flex gap-2">
                <span className="text-medical-secondary font-black">•</span>
                Xác định đúng lỗi hệ thống để cải tiến.
              </li>
              <li className="flex gap-2">
                <span className="text-medical-secondary font-black">•</span>
                Phân tích xu hướng sự cố chính xác.
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
