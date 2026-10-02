import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AnalysisResult } from "../types";
import FishboneDiagram from "./FishboneDiagram";
import { AlertCircle, CheckCircle2, ShieldAlert, Info, TrendingDown, Lightbulb, ClipboardList, Edit3, Save, Heart, Sparkles, BookOpen, Fingerprint, FileText, Loader2 } from "lucide-react";
import { toPng } from "html-to-image";
import { exportToWord } from "../services/reportService";

interface Props {
  result: AnalysisResult;
}

export default function AnalysisResultView({ result }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(result.synthesizedDescription);
  
  const [isEditingRCA, setIsEditingRCA] = useState(false);
  const [editedRCA, setEditedRCA] = useState(result.rootCauseAnalysis);

  const [showFishbone, setShowFishbone] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportWord = async () => {
    setIsExporting(true);
    try {
      // Đợi một chút để đảm bảo DOM đã render phiên bản ẩn nếu nó vừa được nạp
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let fishboneBase64 = "";
      
      // Tìm element fishbone (trong trường hợp này ta giả định người dùng đã mở xem hoặc ta render ẩn)
      // Để đơn giản và chắc chắn, ta sẽ yêu cầu element có id cụ thể trong FishboneDiagram
      const fishboneEl = document.getElementById("fishbone-capture-area");
      if (fishboneEl) {
        fishboneBase64 = await toPng(fishboneEl, { 
          backgroundColor: "#ffffff",
          quality: 1,
          pixelRatio: 2
        });
      }

      await exportToWord(result, fishboneBase64);
    } catch (error) {
      console.error("Export error:", error);
      alert("Có lỗi xảy ra khi xuất báo cáo. Vui lòng thử lại.");
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    setEditedDescription(result.synthesizedDescription);
  }, [result.synthesizedDescription]);

  useEffect(() => {
    setEditedRCA(result.rootCauseAnalysis);
  }, [result.rootCauseAnalysis]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <div className="flex justify-end">
        <button 
          onClick={handleExportWord}
          disabled={isExporting}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50"
        >
          {isExporting ? (
            <Loader2 size={20} className="animate-spin" />
          ) : (
            <FileText size={20} />
          )}
          Xuất báo cáo Word (.docx)
        </button>
      </div>

      {/* 0. Mô tả sự cố đã tổng hợp */}
      <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-medical-primary bg-medical-primary/5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg text-medical-primary shadow-sm">
              <ClipboardList size={20} />
            </div>
            <h3 className="text-lg font-bold text-medical-primary uppercase tracking-tight">Tóm tắt sự cố</h3>
          </div>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border border-medical-primary/20 bg-white text-medical-primary hover:bg-medical-primary hover:text-white transition-all shadow-sm"
          >
            {isEditing ? (
              <>
                <Save size={14} />
                Lưu lại
              </>
            ) : (
              <>
                <Edit3 size={14} />
                Sửa lại
              </>
            )}
          </button>
        </div>
        
        {isEditing ? (
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="w-full min-h-[120px] p-4 rounded-xl border-2 border-medical-primary/30 bg-white text-slate-700 font-medium italic focus:border-medical-primary outline-none transition-all"
            placeholder="Chỉnh sửa mô tả sự cố tại đây..."
          />
        ) : (
          <p className="text-slate-700 leading-relaxed font-medium italic">
            "{editedDescription}"
          </p>
        )}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Đối tượng xảy ra sự cố */}
        <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-teal-500">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
              <Info size={20} />
            </div>
            <h3 className="text-lg font-bold">1. Đối tượng xảy ra sự cố</h3>
          </div>
          <p className="text-teal-700 font-semibold mb-2">{result.objectGroup}</p>
          <p className="text-sm text-slate-600 italic">{result.objectGroupReason}</p>
        </motion.div>

        {/* 2. Nhóm sự cố */}
        <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-amber-500">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <AlertCircle size={20} />
            </div>
            <h3 className="text-lg font-bold">2. Nhóm sự cố (Nhóm chính)</h3>
          </div>
          <p className="text-amber-700 font-semibold mb-1">{result.incidentGroup}</p>
          <p className="text-sm text-slate-700">
            <span className="font-medium">Chi tiết:</span> {result.incidentDetail}
          </p>
        </motion.div>
      </div>

      {/* 3. Nhóm Nguyên nhân gốc rễ */}
      <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-indigo-500">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <ShieldAlert size={20} />
            </div>
            <h3 className="text-lg font-bold uppercase tracking-tight">3. Nhóm Nguyên nhân gốc rễ (Root Cause)</h3>
          </div>
          <button 
            onClick={() => setIsEditingRCA(!isEditingRCA)}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border border-indigo-500/20 bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
          >
            {isEditingRCA ? (
              <>
                <Save size={14} />
                Lưu lại
              </>
            ) : (
              <>
                <Edit3 size={14} />
                Sửa lại
              </>
            )}
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">
              {result.rootCauseType}
            </div>
            {result.rootCauseDetail && (
              <span className="text-sm text-slate-600 font-medium">({result.rootCauseDetail})</span>
            )}
          </div>
          
          <div className="text-slate-700 leading-relaxed">
            <span className="font-bold text-indigo-900 block mb-2 uppercase text-xs tracking-wider">Phân tích RCA:</span>
            {isEditingRCA ? (
              <textarea
                value={editedRCA}
                onChange={(e) => setEditedRCA(e.target.value)}
                className="w-full min-h-[150px] p-4 rounded-xl border-2 border-indigo-500/30 bg-white text-slate-700 font-medium focus:border-indigo-500 outline-none transition-all"
                placeholder="Chỉnh sửa phân tích RCA tại đây..."
              />
            ) : (
              <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/50 whitespace-pre-wrap">
                {editedRCA}
              </div>
            )}
          </div>

          <button 
            onClick={() => setShowFishbone(true)}
            className="w-full mt-4 flex items-center justify-center gap-3 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 group"
          >
            <Sparkles size={20} className="text-amber-400 group-hover:scale-110 transition-transform" />
            Tạo biểu đồ xương cá
          </button>
        </div>
      </motion.div>

      {/* 3.1 Chuyên sâu JCI v8 & Thông tư 19 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-emerald-600 bg-emerald-50/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <BookOpen size={20} />
            </div>
            <h3 className="text-lg font-bold">Đối chiếu JCI (Ấn bản 8)</h3>
          </div>
          <div className="bg-white/50 p-4 rounded-xl border border-emerald-100 text-slate-700 text-sm leading-relaxed italic">
            {result.jciInsights}
          </div>
        </motion.div>

        <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-rose-600 bg-rose-50/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
              <Fingerprint size={20} />
            </div>
            <h3 className="text-lg font-bold">Thông tư 19/2013-BYT</h3>
          </div>
          <div className="bg-white/50 p-4 rounded-xl border border-rose-100 text-slate-700 text-sm leading-relaxed font-medium">
            {result.patientSafetyGoals}
          </div>
        </motion.div>
      </div>

      {/* Biểu đồ Xương cá Overlay */}
      <AnimatePresence>
        {showFishbone && (
          <FishboneDiagram 
            data={result.fishboneData} 
            onClose={() => setShowFishbone(false)} 
          />
        )}
      </AnimatePresence>

      {/* Hidden Fishbone for Export Capture */}
      {result.fishboneData && !showFishbone && (
        <div className="fixed left-[-9999px] top-0 opacity-0 pointer-events-none">
          <FishboneDiagram data={result.fishboneData} />
        </div>
      )}

      {/* 4. Đánh giá mức độ tổn thương */}
      <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-rose-500">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
            <TrendingDown size={20} />
          </div>
          <h3 className="text-lg font-bold">4. Đánh giá mức độ tổn thương</h3>
        </div>
        <div className="flex flex-col gap-4 mb-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-rose-50 p-3 rounded-xl text-center">
              <p className="text-xs text-rose-600 font-bold uppercase mb-1">Mức độ</p>
              <p className="text-2xl font-display font-black text-rose-700">{result.severityLevel}</p>
            </div>
            <div className="bg-rose-50 p-3 rounded-xl text-center">
              <p className="text-xs text-rose-600 font-bold uppercase mb-1">Nguy cơ</p>
              <p className="text-2xl font-display font-black text-rose-700">{result.riskLevel}</p>
            </div>
          </div>
          <div className="bg-white border border-rose-100 p-4 rounded-xl shadow-sm">
            <p className="text-xs text-slate-500 font-bold uppercase mb-1">Tình trạng</p>
            <p className="text-sm text-slate-700 leading-relaxed">{result.injuryDetail}</p>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">
        {/* 5. Ảnh hưởng đối với tổ chức */}
        <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700">
              <TrendingDown size={20} />
            </div>
            <h3 className="text-lg font-bold">5. Ảnh hưởng đối với tổ chức</h3>
          </div>
          <div className="space-y-2">
            <p className="text-slate-900 font-semibold">{result.organizationalImpact}</p>
            {result.organizationalImpactDetail && (
              <p className="text-sm text-slate-600 italic">Chi tiết: {result.organizationalImpactDetail}</p>
            )}
          </div>
        </motion.div>

        {/* 6. Đề xuất giải pháp phòng ngừa */}
        <motion.div variants={item} className="glass-card p-6 border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <Lightbulb size={20} />
            </div>
            <h3 className="text-lg font-bold">6. Đề xuất giải pháp phòng ngừa (Hành động cải tiến)</h3>
          </div>
          <ul className="space-y-3">
            {result.preventiveMeasures.map((measure, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-700 bg-emerald-50/50 p-2 rounded-lg">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                <span className="font-medium">{measure}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div variants={item} className="p-8 bg-gradient-to-r from-medical-primary to-medical-secondary rounded-3xl text-center shadow-xl shadow-medical-primary/20">
        <div className="inline-flex p-3 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 text-rose-500">
          <Heart size={32} className="fill-rose-500" />
        </div>
        <h4 className="text-2xl font-display font-black text-white mb-2 uppercase tracking-wide px-4">
          Cám ơn bạn đã tích cực báo cáo!
        </h4>
        <p className="text-white/80 text-sm font-medium">
          Sự minh bạch và trung thực của bạn là chìa khóa để xây dựng một môi trường y tế an toàn hơn.
        </p>
      </motion.div>

      <motion.div variants={item} className="p-4 bg-slate-100 rounded-xl text-center border border-slate-200">
        <p className="text-xs text-slate-500">
          <span className="font-bold text-slate-700 uppercase">Lưu ý:</span> Phân tích này được thực hiện tự động bởi Trí tuệ nhân tạo (AI) dựa trên mô tả đầu vào và chỉ mang tính chất tham khảo chuyên môn cho nhân viên y tế.
        </p>
      </motion.div>
    </motion.div>
  );
}
