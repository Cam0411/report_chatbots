import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { REPORT_CONTENT } from './data/reportText';
import { Sparkles, Download, FileText } from 'lucide-react';

function Navbar() {
  return (
    <nav className="border-b-2 border-black px-8 py-4 bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-end justify-between">
        <div className="flex-1">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-1">Digital Experience Audit // Issue No. 42</p>
          <h1 className="text-3xl md:text-5xl font-serif italic font-black leading-none flex items-center gap-2">
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-[#FF4F00]" />
            The Automation Report
          </h1>
        </div>
        <div className="hidden md:flex flex-col items-end">
          <div className="text-3xl font-serif italic mb-1">2026<span className="text-sm italic uppercase tracking-tighter"> / Edition</span></div>
          <p className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Review by Independent Auditors</p>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const handleDownload = () => {
    const blob = new Blob([REPORT_CONTENT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Bao_Cao_Tinh_Nang_Chatbot.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const scrollToReport = () => {
    document.getElementById('full-report')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden py-20 px-4 md:px-8 border-b border-black/10">
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 max-w-4xl mx-auto text-center w-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block text-[10px] bg-black text-white px-2 py-0.5 uppercase mb-6 tracking-widest"
        >
          00. Executive Summary
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-8xl font-serif italic font-black mb-6 leading-none"
        >
          Phân Tích Chuyên Sâu <br />
          <span className="text-foreground">
            3 Nền Tảng Chatbot
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 max-w-2xl mx-auto font-serif italic"
        >
          "Tổng hợp toàn bộ tính năng thực tế từ Preny AI, Sale AI & Botcake. 
          Theo tài liệu gốc được kiểm chứng."
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
        >
          <button 
            onClick={scrollToReport} 
            className="w-full sm:w-auto px-8 h-14 bg-black text-white hover:bg-[#FF4F00] transition-colors flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            Đọc Bản Toàn Văn
          </button>
          <button 
            onClick={handleDownload}
            className="w-full sm:w-auto px-8 h-14 bg-white text-black border-2 border-black hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2 uppercase tracking-widest text-xs font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Tải File (.txt)
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

function FullReportInline() {
  const parts = REPORT_CONTENT.split(/(?=^Phần \d+:)/m);

  return (
    <section id="full-report" className="py-20 relative bg-gray-50 border-t border-black/10">
      <div className="max-w-5xl mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center mb-16">
           <h2 className="text-5xl md:text-6xl font-black font-serif italic mb-4">Báo Cáo Đánh Giá</h2>
           <p className="text-gray-500 uppercase tracking-widest text-sm font-bold">Mô tả tính năng chi tiết</p>
        </div>

        {parts.map((partText, partIdx) => {
          const lines = partText.split('\n');
          return (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              key={partIdx} 
              className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:rounded-2xl border border-gray-100 p-6 md:p-12 mb-12"
            >
              {lines.map((line, idx) => {
                const t = line.trim();
                if (!t) return <div key={idx} className="h-3" />;

                if (t === 'MÔ TẢ TÍNH NĂNG CHI TIẾT') {
                  return (
                    <div key={idx} className="mb-10 text-center md:text-left border-b border-gray-200 pb-8">
                      <div className="inline-block px-3 py-1 bg-black text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-4 rounded-full">
                        Tài Liệu Độc Lập
                      </div>
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif italic leading-tight tracking-tight mb-4 text-gray-900">{t}</h1>
                    </div>
                  );
                }
                
                if (t.match(/^Phần \d+:/)) {
                  return (
                    <div key={idx} className="mb-10">
                      <span className="text-[10px] font-bold text-[#FF4F00] uppercase tracking-[0.2em] opacity-80 mb-2 block">Chapter</span>
                      <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 font-black font-serif italic uppercase tracking-tight leading-none">{t}</h2>
                    </div>
                  );
                }

                if (t.includes('Tổng hợp đầy đủ tính năng') || t.includes('Không đánh giá chủ quan')) {
                  return <p key={idx} className="text-lg md:text-xl text-gray-500 font-serif italic mb-3 leading-relaxed max-w-2xl">{t}</p>;
                }

                if (t.includes('Preny AI · Sale AI · Botcake') || t.match(/Preny AI\s+·\s+Sale AI\s+·\s+Botcake/)) {
                  return <div key={idx} className="text-xs md:text-sm text-[#FF4F00] font-bold mt-6 mb-10 uppercase tracking-[0.2em]">{t}</div>;
                }
                
                if (t === 'Mục Lục') {
                  return <h2 key={idx} className="text-sm font-black mt-12 mb-6 border-b border-gray-200 pb-2 uppercase tracking-[0.2em] text-gray-900">{t}</h2>;
                }
                
                if (['Preny AI', 'Sale AI', 'Botcake'].includes(t) && !line.includes('·') && !line.includes('Phần')) {
                  return <h3 key={idx} className="text-4xl md:text-6xl font-serif font-black italic mt-8 mb-8 uppercase tracking-tighter text-gray-100 select-none">{t}</h3>;
                }

                if (t.startsWith('Học từ') || t.startsWith('Dựa trên')) {
                   return <h3 key={idx} className="text-lg md:text-xl font-serif font-bold italic mt-10 mb-6 text-[#FF4F00] bg-[#FF4F00]/5 px-4 py-2 rounded-r-lg border-l-4 border-[#FF4F00]">{t}</h3>;
                }
                
                if (t.match(/^\d+\.\s/) && !t.match(/^\d+\.\d+/)) {
                  return (
                    <div key={idx} className="flex items-center gap-4 mt-12 mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <span className="text-xl md:text-2xl font-black text-[#FF4F00]">{t.split(' ')[0]}</span>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 tracking-wide">{t.substring(t.indexOf(' ') + 1)}</h3>
                    </div>
                  );
                }
                
                if (t.match(/^\d+\.\d+/)) {
                  return <h4 key={idx} className="text-base md:text-lg font-bold mt-8 mb-4 tracking-wide text-gray-800 bg-gray-100/50 inline-block px-3 py-1 rounded-md border-l-2 border-gray-300">{t}</h4>;
                }
                
                if (t.startsWith('•')) {
                  const content = t.substring(1).trim();
                  const parts = content.split(':');
                  return (
                    <div key={idx} className="flex items-start gap-3 mb-3 ml-0 md:ml-2 group bg-white p-3 transition-colors border border-transparent hover:border-gray-100 rounded-xl">
                      <span className="text-[#FF4F00] font-black text-lg leading-none shrink-0 mt-1 opacity-70">•</span>
                      <div className="leading-relaxed text-[15px] md:text-[16px] text-gray-700">
                        {parts.length > 1 && !content.includes('http') && parts[0].split(' ').length < 8 ? (
                          <>
                            <strong className="font-bold text-gray-900 mr-2">{parts[0]}:</strong>
                            <span>{parts.slice(1).join(':')}</span>
                          </>
                        ) : (
                          content
                        )}
                      </div>
                    </div>
                  );
                }
                
                if (t.startsWith('–') || t.startsWith('-')) {
                  return (
                    <div key={idx} className="flex gap-3 mb-2 ml-8 md:ml-10 items-start">
                      <span className="text-gray-300 font-bold mt-0.5">—</span>
                      <span className="text-gray-600 text-[14px] md:text-[15px] italic font-serif leading-relaxed">{t.substring(1).trim()}</span>
                    </div>
                  );
                }

                if (t.match(/^Phần \d+ —/) || t.match(/^Phần \d+ -/)) {
                   return <p key={idx} className="text-sm md:text-base text-gray-600 font-medium uppercase tracking-wider mt-4 pl-4 border-l-2 border-gray-200 cursor-default">{t}</p>;
                }

                return <p key={idx} className="text-[16px] md:text-[17px] text-gray-700 leading-[1.8] mb-5 font-serif">{t}</p>;
              })}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pt-12 pb-16 flex flex-col md:flex-row items-center md:items-start gap-8 max-w-7xl mx-auto px-8">
      <div className="w-48 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
          <div className="w-3 h-3 rounded-full bg-[#FF4F00]"></div>
          <span className="font-black text-sm tracking-tighter uppercase">Platform Auditor</span>
        </div>
        <div className="text-[9px] text-center md:text-left uppercase tracking-tighter leading-none opacity-50 font-bold">Botcake Ecosystem<br/>Review Process</div>
      </div>
      <div className="flex-1 bg-black text-white p-6 md:p-8 flex flex-col md:flex-row items-center justify-between w-full">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h3 className="text-xs uppercase tracking-widest text-[#FF4F00] font-bold mb-2">Total System Audit</h3>
          <p className="text-xl md:text-2xl font-serif italic text-gray-300">"Chi tiết là khởi nguồn của sự hoàn hảo."</p>
        </div>
        <div className="p-4 border border-white/30 text-[10px] uppercase tracking-[0.2em] font-bold shrink-0">
          Issue. 2026
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-[#FF4F00]/30 selection:text-black">
      <Navbar />
      <Hero />
      <FullReportInline />
      <Footer />
    </div>
  );
}
