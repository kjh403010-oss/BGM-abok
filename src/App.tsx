import React from 'react';
import SectionOverview from './components/SectionOverview';
import SectionHistory from './components/SectionHistory';
import SectionGenre from './components/SectionGenre';
import SectionSurvey from './components/SectionSurvey';
import SectionConclusion from './components/SectionConclusion';
import { FileText, ChevronRight } from 'lucide-react';

export default function App() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-purple-500/30 selection:text-purple-200">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-purple-500 p-1.5 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">탐구 보고서</span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-zinc-400">모둠명: <span className="text-zinc-200">겜창부</span></span>
            <div className="w-1 h-1 bg-zinc-700 rounded-full"></div>
            <span className="text-zinc-400">조장: <span className="text-purple-400">10706 박수혁</span></span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-20 max-w-5xl mx-auto px-6">
        {/* Title Section */}
        <div className="py-16 text-center space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-semibold tracking-wide uppercase mb-4">
            고등학교 주제 탐구 프로젝트
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
            게임의 BGM은 <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">게임에 영향을 끼칠까?</span>
          </h1>
        </div>

        {/* Table of Contents Navigation */}
        <div className="bg-zinc-900/50 rounded-2xl p-2 border border-zinc-800/80 flex flex-wrap gap-2 justify-center mb-16 shadow-xl sticky top-20 z-40 backdrop-blur-xl">
          {[
            { id: 'section-1', title: '개요' },
            { id: 'section-2', title: '역사 및 유형' },
            { id: 'section-3', title: '장르별 비교' },
            { id: 'section-4', title: '설문조사 분석' },
            { id: 'section-5', title: '결론 및 향후과제' },
          ].map((item, idx) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <span className="text-purple-500/70">{idx + 1}.</span>
              {item.title}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        <div className="space-y-4">
          <SectionOverview />
          <SectionHistory />
          <SectionGenre />
          <SectionSurvey />
          <SectionConclusion />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="py-8 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        <p>고등학교 주제 탐구 보고서 - 겜창부 (박수혁)</p>
      </footer>
    </div>
  );
}
