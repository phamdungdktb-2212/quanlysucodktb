import React, { useState } from "react";
import { Send, ClipboardList, Sparkles, User, HelpCircle, MapPin, Clock, Search, Workflow } from "lucide-react";
import { IncidentData } from "../types";

interface Props {
  onAnalyze: (data: IncidentData) => void;
  isLoading: boolean;
}

export default function IncidentForm({ onAnalyze, isLoading }: Props) {
  const [formData, setFormData] = useState<IncidentData>({
    who: "",
    what: "",
    where: "",
    when: "",
    why: "",
    how: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isComplete = (Object.values(formData) as string[]).every(val => val.trim() !== "");
    if (isComplete) {
      onAnalyze(formData);
    }
  };

  const inputFields = [
    { name: "who", label: "WHO (Ai liên quan?)", icon: <User size={18} />, placeholder: "Bệnh nhân Nguyễn Văn A, Điều dưỡng B...", helper: "Đối tượng trực tiếp hoặc gián tiếp liên quan" },
    { name: "what", label: "WHAT (Việc gì xảy ra?)", icon: <HelpCircle size={18} />, placeholder: "Bị ngã, nhầm thuốc, hỏng máy...", helper: "Tên sự cố hoặc tình huống suýt xảy ra" },
    { name: "where", label: "WHERE (Ở đâu?)", icon: <MapPin size={18} />, placeholder: "Khoa Nội tổng hợp, Phòng 302...", helper: "Vị trí cụ thể nơi xảy ra sự cố" },
    { name: "when", label: "WHEN (Khi nào?)", icon: <Clock size={18} />, placeholder: "10:30 sáng ngày 18/04/2026...", helper: "Thời gian chính xác xảy ra sự việc" },
    { name: "why", label: "WHY (Tại sao xảy ra?)", icon: <Search size={18} />, placeholder: "Do sàn ướt, do thiếu nhân lực...", helper: "Nhận định ban đầu về nguyên nhân" },
    { name: "how", label: "HOW (Diễn biến như thế nào?)", icon: <Workflow size={18} />, placeholder: "Mô tả chi tiết quá trình diễn biến...", helper: "Cách thức sự việc bắt đầu và kết thúc", isLong: true },
  ];

  const isFormValid = (Object.values(formData) as string[]).every(val => val.trim() !== "");

  return (
    <div className="glass-card p-6 md:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-medical-primary/10 rounded-2xl text-medical-primary">
          <ClipboardList size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tight">KHAI BÁO SỰ CỐ</h2>
          <p className="text-sm text-slate-500">Cung cấp thông tin chi tiết theo các khía cạnh cơ bản</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {inputFields.map((field) => (
            <div key={field.name} className={`${field.isLong ? 'md:col-span-2' : ''} space-y-2`}>
              <label className="flex items-center gap-2 text-xs font-black text-slate-700 uppercase tracking-wider">
                <span className="text-medical-primary">{field.icon}</span>
                {field.label}
              </label>
              {field.isLong ? (
                <textarea
                  name={field.name}
                  value={(formData as any)[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="input-field min-h-[120px] resize-none text-sm"
                  required
                />
              ) : (
                <input
                  type="text"
                  name={field.name}
                  value={(formData as any)[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="input-field text-sm"
                  required
                />
              )}
              <p className="text-[10px] text-slate-400 italic font-medium">{field.helper}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 flex items-center justify-end">
          <button
            type="submit"
            disabled={isLoading || !isFormValid}
            className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center py-4 px-8 text-lg"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Đang xử lý dữ liệu...</span>
              </>
            ) : (
              <>
                <Sparkles size={20} />
                <span>PHÂN TÍCH HỆ THỐNG</span>
                <Send size={18} className="ml-1 opacity-70" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
