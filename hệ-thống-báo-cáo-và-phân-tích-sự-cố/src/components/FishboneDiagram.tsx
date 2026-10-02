import { motion } from "motion/react";
import { FishboneData } from "../types";
import { X, Download, Share2 } from "lucide-react";

interface Props {
  data: FishboneData;
  onClose?: () => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Con người": "#D97706",         // Manpower - Orange
  "Manpower": "#D97706",
  "Quy trình": "#E11D48",        // Method - Rose
  "Phương pháp": "#E11D48",
  "Method": "#E11D48",
  "Máy móc": "#991B1B",          // Machine - Dark Red
  "Thiết bị": "#991B1B",
  "Machine": "#991B1B",
  "Vật tư": "#9333EA",           // Material - Purple
  "Material": "#9333EA",
  "Môi trường": "#06B6D4",       // Mother Nature - Cyan
  "Mother Nature": "#06B6D4",
  "Đo lường": "#22C55E",         // Measurement - Green
  "Measurement": "#22C55E",
};

const DEFAULT_COLORS = ["#D97706", "#E11D48", "#991B1B", "#9333EA", "#06B6D4", "#22C55E"];

export default function FishboneDiagram({ data, onClose }: Props) {
  const categories = data.categories.slice(0, 6);
  const topCategories = categories.filter((_, i) => i % 2 === 0);
  const bottomCategories = categories.filter((_, i) => i % 2 !== 0);

  const getCategoryColor = (title: string, index: number) => {
    for (const key in CATEGORY_COLORS) {
      if (title.toLowerCase().includes(key.toLowerCase())) return CATEGORY_COLORS[key];
    }
    return DEFAULT_COLORS[index % DEFAULT_COLORS.length];
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-50 flex flex-col items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
      {/* Header Controls */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Biểu đồ Xương cá AI</h2>
          <p className="text-sm text-slate-500 font-medium">Hệ thống hóa nguyên nhân gốc rễ (Ishikawa Diagram)</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
            <Download size={20} />
          </button>
          <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
            <Share2 size={20} />
          </button>
          <button 
            onClick={onClose}
            className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 shadow-xl transition-all"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div id="fishbone-capture-area" className="w-full max-w-7xl bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-slate-100 overflow-hidden relative">
        {/* Background watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <span className="text-[20rem] font-black italic select-none">ISHIKAWA</span>
        </div>

        <div className="relative min-h-[600px] flex items-center justify-center overflow-x-auto">
          <svg viewBox="0 0 1200 650" className="min-w-[1000px] w-full h-auto font-sans">
            {/* Main Spine */}
            <motion.line 
              x1="100" y1="325" x2="950" y2="325" 
              stroke="#64748b" strokeWidth="5" strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />

            {/* Fish Tail */}
            <motion.path 
              d="M100,325 L20,225 L50,325 L20,425 Z" 
              fill="#94a3b8" 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            />

            {/* Fish Head (The Problem Box) */}
            <motion.g
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <path d="M950,180 Q1180,325 950,470 Z" fill="#475569" />
              <rect x="880" y="275" width="240" height="100" rx="20" fill="#E11D48" className="shadow-lg" />
              <foreignObject x="890" y="285" width="220" height="80">
                <div className="w-full h-full flex items-center justify-center px-2">
                  <span className="text-white font-bold text-[13px] uppercase text-center leading-tight">
                    {data.effect}
                  </span>
                </div>
              </foreignObject>
              <circle cx="1020" cy="245" r="10" fill="white" />
            </motion.g>

            {/* Top Categories */}
            {topCategories.map((cat, i) => {
              const xSpine = 350 + i * 260; 
              const xBox = xSpine - 140;     
              const yBox = 80;
              const color = getCategoryColor(cat.title, i * 2);
              const boxWidth = 200;
              
              return (
                <g key={`top-${i}`}>
                  <motion.line 
                    x1={xSpine} y1="325" x2={xBox} y2={yBox} 
                    stroke="#cbd5e1" strokeWidth="4" 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  />
                  
                  {/* Category Box */}
                  <motion.g initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 + i * 0.1 }}>
                    <path 
                      d={`M${xBox - boxWidth/2 + 20},${yBox-50} L${xBox + boxWidth/2 - 20},${yBox-50} L${xBox + boxWidth/2},${yBox-25} L${xBox + boxWidth/2 - 20},${yBox} L${xBox - boxWidth/2 + 20},${yBox} L${xBox - boxWidth/2},${yBox-25} Z`} 
                      fill={color} 
                    />
                    <foreignObject x={xBox - boxWidth/2} y={yBox - 55} width={boxWidth} height="60">
                      <div className="w-full h-full flex items-center justify-center p-2">
                        <span className="text-white font-black text-[12px] uppercase tracking-wider text-center leading-tight">
                          {cat.title}
                        </span>
                      </div>
                    </foreignObject>
                  </motion.g>

                  {/* Sub-causes */}
                  {cat.causes.map((cause, j) => {
                    const y = 275 - j * 55; // Better spacing
                    if (y < yBox + 20) return null;
                    
                    const t = (325 - y) / (325 - yBox);
                    const xOnBone = xSpine + (xBox - xSpine) * t;
                    
                    return (
                      <motion.g key={j} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 + j * 0.05 }}>
                        <line x1={xOnBone-100} y1={y} x2={xOnBone} y2={y} stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="3 3" />
                        <circle cx={xOnBone} cy={y} r="5" fill={color} />
                        <foreignObject x={xOnBone-310} y={y-30} width="200" height="60">
                          <div className="text-right pr-2 flex items-center justify-end h-full">
                            <p className="text-slate-600 font-bold text-[10px] sm:text-[11px] leading-tight uppercase italic break-words">
                              {cause}
                            </p>
                          </div>
                        </foreignObject>
                      </motion.g>
                    );
                  })}
                </g>
              );
            })}

            {/* Bottom Categories */}
            {bottomCategories.map((cat, i) => {
              const xSpine = 480 + i * 260; 
              const xBox = xSpine - 140;
              const yBox = 570;
              const color = getCategoryColor(cat.title, i * 2 + 1);
              const boxWidth = 200;

              return (
                <g key={`bot-${i}`}>
                  <motion.line 
                    x1={xSpine} y1="325" x2={xBox} y2={yBox} 
                    stroke="#cbd5e1" strokeWidth="4" 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  />

                  {/* Category Box */}
                  <motion.g initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1 + i * 0.1 }}>
                    <path 
                      d={`M${xBox - boxWidth/2 + 20},${yBox} L${xBox + boxWidth/2 - 20},${yBox} L${xBox + boxWidth/2},${yBox+25} L${xBox + boxWidth/2 - 20},${yBox+50} L${xBox - boxWidth/2 + 20},${yBox+50} L${xBox - boxWidth/2},${yBox+25} Z`} 
                      fill={color} 
                    />
                    <foreignObject x={xBox - boxWidth/2} y={yBox - 5} width={boxWidth} height="60">
                      <div className="w-full h-full flex items-center justify-center p-2">
                        <span className="text-white font-black text-[12px] uppercase tracking-wider text-center leading-tight">
                          {cat.title}
                        </span>
                      </div>
                    </foreignObject>
                  </motion.g>

                  {/* Sub-causes */}
                  {cat.causes.map((cause, j) => {
                    const y = 375 + j * 55;
                    if (y > yBox - 20) return null;
                    
                    const t = (y - 325) / (yBox - 325);
                    const xOnBone = xSpine + (xBox - xSpine) * t;
                    
                    return (
                      <motion.g key={j} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 + j * 0.05 }}>
                        <line x1={xOnBone-100} y1={y} x2={xOnBone} y2={y} stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="3 3" />
                        <circle cx={xOnBone} cy={y} r="5" fill={color} />
                        <foreignObject x={xOnBone-310} y={y-30} width="200" height="60">
                          <div className="text-right pr-2 flex items-center justify-end h-full">
                            <p className="text-slate-600 font-bold text-[10px] sm:text-[11px] leading-tight uppercase italic break-words">
                              {cause}
                            </p>
                          </div>
                        </foreignObject>
                      </motion.g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      
      <p className="mt-8 text-slate-400 font-medium animate-pulse text-sm">
        Giao diện chuyên sâu - Phân tích nguyên nhân hệ thống
      </p>
    </div>
  );
}
