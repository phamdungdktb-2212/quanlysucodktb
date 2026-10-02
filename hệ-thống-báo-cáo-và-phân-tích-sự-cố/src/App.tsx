import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, History, Info, AlertTriangle, ClipboardList, BookOpen, Layout, FileText } from "lucide-react";
import IncidentForm from "./components/IncidentForm";
import AnalysisResultView from "./components/AnalysisResult";
import Regulations from "./components/Regulations";
import ReportGuide from "./components/ReportGuide";
import About from "./components/About";
import { analyzeIncident } from "./services/geminiService";
import { AnalysisResult, IncidentData } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<"about" | "analysis" | "regulations" | "report">("about");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  const [streamLength, setStreamLength] = useState<number>(0);

  const handleAnalyze = async (data: IncidentData) => {
    setIsLoading(true);
    setError(null);
    setStreamLength(0);
    try {
      const analysis = await analyzeIncident(data, (accumulatedText) => {
        setStreamLength(accumulatedText.length);
      });
      setResult(analysis);
    } catch (err: any) {
      setError(err?.message || "Có lỗi xảy ra trong quá trình phân tích. Vui lòng thử lại sau.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const [logoError, setLogoError] = React.useState(false);

  return (
    <div className="min-h-screen pb-32 lg:pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-transparent flex items-center justify-center overflow-hidden">
              {!logoError ? (
                <img 
                  src="/logo.png" 
                  alt="Logo Bệnh viện Đa khoa Thái Bình" 
                  className="w-14 h-14 object-contain"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <svg viewBox="0 0 100 100" className="w-10 h-10 fill-medical-primary">
                  <path d="M40 10h20v30h30v20H60v30H40V60H10V40h30V10z" />
                  <path d="M50 45c-2-5-8-10-8-10s2 8 2 12c0 4 6 10 6 10s4-6 6-10c0-4 2-12 2-12s-6 5-8 10z" className="text-white opacity-80" />
                </svg>
              )}
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg md:text-xl font-display font-bold text-slate-900 leading-tight truncate">
                Hệ thống Báo cáo và Phân tích sự cố
              </h1>
              <p className="text-[8px] sm:text-[10px] font-bold text-medical-primary uppercase tracking-wider sm:tracking-[0.2em] truncate">
                Phòng Quản lý chất lượng - Bệnh viện Đa khoa Thái Bình
              </p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => setActiveTab("about")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "about" 
                  ? "bg-medical-primary text-white shadow-md shadow-medical-primary/20 scale-105" 
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <Info size={18} />
              Giới thiệu
            </button>
            <button
              onClick={() => setActiveTab("regulations")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "regulations" 
                  ? "bg-medical-primary text-white shadow-md shadow-medical-primary/20 scale-105" 
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <BookOpen size={18} />
              Quy định
            </button>
            <button
              onClick={() => setActiveTab("analysis")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "analysis" 
                  ? "bg-medical-primary text-white shadow-md shadow-medical-primary/20 scale-105" 
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <Layout size={18} />
              Phân tích
            </button>
            <button
              onClick={() => setActiveTab("report")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === "report" 
                  ? "bg-medical-primary text-white shadow-md shadow-medical-primary/20 scale-105" 
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <FileText size={18} />
              Báo cáo
            </button>
            <div className="ml-4 flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-wider">
              <ShieldCheck size={14} />
              An toàn người bệnh
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-10 pb-20">
        <AnimatePresence mode="wait">
          {activeTab === "about" ? (
            <motion.div
              key="about-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <About onStart={() => setActiveTab("analysis")} />
            </motion.div>
          ) : activeTab === "analysis" ? (
            <motion.div
              key="analysis-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
            >
              {/* Left Column: Input Form */}
              <div className="space-y-6 lg:sticky lg:top-24">
                <section className="bg-white rounded-2xl shadow-sm border border-slate-200">
                  <IncidentForm onAnalyze={handleAnalyze} isLoading={isLoading} />
                </section>
              </div>

              {/* Right Column: Analysis Results */}
              <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center h-full min-h-[400px] glass-card p-10 space-y-4"
                    >
                      <div className="relative w-16 h-16">
                        <div className="absolute inset-0 border-4 border-medical-primary/20 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-medical-primary border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <div className="text-center">
                        <h3 className="text-lg font-bold text-slate-800">Đang phân tích sự cố...</h3>
                        <p className="text-sm text-slate-500">Chuyên gia AI đang phân tích và đối chiếu quy định</p>

                      </div>
                    </motion.div>
                  ) : error ? (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-4 text-rose-700"
                    >
                      <div className="p-3 bg-rose-100 rounded-full">
                        <AlertTriangle size={24} />
                      </div>
                      <div>
                        <p className="font-bold">Đã có lỗi xảy ra</p>
                        <p className="text-sm">{error}</p>
                      </div>
                    </motion.div>
                  ) : result ? (
                    <motion.section
                      key="result"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center justify-between sticky top-0 bg-medical-bg/95 backdrop-blur-sm z-10 py-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-medical-primary rounded-lg flex items-center justify-center text-white">
                            <History size={18} />
                          </div>
                          <h2 className="text-xl font-display font-bold text-slate-900">Kết quả phân tích</h2>
                        </div>
                      </div>
                      
                      <AnalysisResultView result={result} />
                    </motion.section>
                  ) : (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center h-full min-h-[400px] glass-card p-10 border-dashed border-2 border-slate-300 bg-transparent"
                    >
                      <div className="p-4 bg-slate-100 rounded-full text-slate-300 mb-4">
                        <ClipboardList size={48} />
                      </div>
                      <h3 className="text-slate-400 font-medium">Chưa có dữ liệu phân tích</h3>
                      <p className="text-slate-400 text-sm text-center mt-2 max-w-xs">
                        Vui lòng nhập mô tả sự cố ở bảng bên trái để bắt đầu quá trình phân tích chuyên sâu.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : activeTab === "report" ? (
            <motion.div
              key="report-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ReportGuide />
            </motion.div>
          ) : (
            <motion.div
              key="regulations-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Regulations />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-400 font-medium">
            © 2026 Hệ thống Báo cáo và Phân tích sự cố
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Bệnh viện Đa khoa Thái Bình - 530 Lý Bôn, Phường Trần Hưng Đạo, Tỉnh Hưng Yên
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-6 left-4 right-4 bg-white/90 backdrop-blur-xl border border-slate-200 rounded-3xl shadow-2xl z-[60] py-3 px-6 flex items-center justify-between ring-1 ring-slate-900/5">
        <button
          onClick={() => setActiveTab("about")}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === "about" ? "text-medical-primary scale-110" : "text-slate-400"
          }`}
        >
          <Info size={20} />
          <span className="text-[10px] font-bold">Giới thiệu</span>
        </button>

        <button
          onClick={() => setActiveTab("regulations")}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === "regulations" ? "text-medical-primary scale-110" : "text-slate-400"
          }`}
        >
          <BookOpen size={20} />
          <span className="text-[10px] font-bold">Quy định</span>
        </button>
        
        <button
          onClick={() => setActiveTab("analysis")}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === "analysis" ? "text-medical-primary scale-110" : "text-slate-400"
          }`}
        >
          <Layout size={20} />
          <span className="text-[10px] font-bold">Phân tích</span>
        </button>

        <button
          onClick={() => setActiveTab("report")}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === "report" ? "text-medical-primary scale-110" : "text-slate-400"
          }`}
        >
          <FileText size={20} />
          <span className="text-[10px] font-bold">Báo cáo</span>
        </button>
      </nav>
    </div>
  );
}

function Sparkles({ size }: { size: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}

