import { motion } from "motion/react";
import { ShieldCheck, Zap, Heart, BarChart3, Users, ClipboardCheck, ArrowRight } from "lucide-react";

interface Props {
  onStart: () => void;
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function About({ onStart }: Props) {
  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={container}
      className="space-y-16 py-8"
    >
      {/* Hero Section */}
      <motion.section variants={item} className="text-center space-y-6 max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-medical-primary/10 text-medical-primary rounded-full text-xs font-black uppercase tracking-widest mb-4">
          <Sparkles />
          Giải pháp công nghệ y tế hiện đại
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 leading-[1.1] tracking-tight">
          Kiến tạo văn hóa <br />
          <span className="text-medical-primary block py-1">An toàn</span>
          thông qua Trí tuệ nhân tạo
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
          Hệ thống hỗ trợ nhân viên y tế báo cáo sự cố nhanh chóng, phân tích nguyên nhân gốc rễ (RCA) chuyên sâu và đề xuất giải pháp cải tiến hiệu quả.
        </p>
        <div className="flex justify-center pt-4">
          <button 
            onClick={onStart}
            className="flex items-center gap-3 px-10 py-5 bg-medical-primary text-white font-black rounded-2xl shadow-xl shadow-medical-primary/30 hover:scale-105 transition-transform active:scale-95 group uppercase tracking-wider"
          >
            Bắt đầu phân tích ngay
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.section>

      {/* Main Benefits Grid */}
      <motion.section variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-medical-primary/20 rounded-full -mr-40 -mt-40 blur-3xl group-hover:bg-medical-primary/30 transition-colors"></div>
          <div className="relative z-10 space-y-6">
            <div className="p-4 bg-amber-400 rounded-2xl w-fit shadow-lg shadow-amber-400/20">
              <Zap className="text-slate-900 fill-slate-900" size={32} />
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight">Khai báo siêu tốc & khoa học</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              Ứng dụng cấu trúc <span className="text-white font-bold italic">5W1H (Who - What - Where - When - Why - How)</span> giúp chuẩn hóa dữ liệu đầu vào. Nhân viên y tế chỉ mất 2-3 phút để hoàn thành một báo cáo đầy đủ thông tin mà không cần suy nghĩ về cách trình bày văn bản.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {['Chuẩn 5W1H', 'Tiết kiệm thời gian', 'Giao diện thân thiện'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-medical-primary rounded-[2.5rem] p-10 text-white relative overflow-hidden flex flex-col justify-end">
          <div className="absolute top-4 right-4 md:top-8 md:right-8 opacity-20 transform rotate-12 scale-110 md:scale-150">
            <ClipboardCheck size={80} />
          </div>
          <div className="relative z-10 space-y-4">
            <h3 className="text-2xl font-black uppercase tracking-tight">Phân tích RCA chính xác</h3>
            <p className="text-white/80 leading-relaxed font-medium">
              Sử dụng mô hình AI được huấn luyện theo Thông tư 43/2018/BYT, hệ thống tự động xác định nguyên nhân gốc rễ và mức độ tổn thương, giúp chuyên gia QLCL có cái nhìn khách quan nhất.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Advantages Cards */}
      <motion.section variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
            <ShieldCheck size={24} />
          </div>
          <h4 className="text-lg font-bold text-slate-900">Văn hóa không đổ lỗi</h4>
          <p className="text-sm text-slate-500 leading-relaxed">
            Hệ thống tập trung vào việc tìm ra các lỗ hổng của quy trình và hệ thống thay vì quy trách nhiệm cá nhân, tạo tâm lý tin tưởng cho nhân viên y tế.
          </p>
        </div>

        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
            <BarChart3 size={24} />
          </div>
          <h4 className="text-lg font-bold text-slate-900">Tổng hợp xu hướng</h4>
          <p className="text-sm text-slate-500 leading-relaxed">
            Dữ liệu báo cáo được chuẩn hóa giúp lãnh đạo và phòng QLCL dễ dàng nhận diện các rủi ro hệ thống tiềm ẩn để đưa ra các cải tiến kịp thời.
          </p>
        </div>

        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl w-fit">
            <Heart size={24} />
          </div>
          <h4 className="text-lg font-bold text-slate-900">An toàn người bệnh</h4>
          <p className="text-sm text-slate-500 leading-relaxed">
            Mục tiêu cao nhất là giảm thiểu tối đa các sự cố y khoa không mong muốn, bảo vệ sức khỏe và tính mạng cho mọi tổ chức, cá nhân.
          </p>
        </div>
      </motion.section>

      {/* Footer Quote */}
      <motion.section variants={item} className="text-center py-10">
        <div className="max-w-2xl mx-auto space-y-4">
          <Users className="mx-auto text-slate-300" size={40} />
          <p className="text-xl font-display font-medium text-slate-600 italic">
            "Sự an toàn của người bệnh bắt đầu từ sự trung thực và minh bạch của mỗi cá nhân trong hệ thống y tế."
          </p>
          <div className="w-12 h-1 bg-medical-primary/30 mx-auto rounded-full"></div>
        </div>
      </motion.section>
    </motion.div>
  );
}

function Sparkles() {
  return (
    <svg 
      width="16" 
      height="16" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}
