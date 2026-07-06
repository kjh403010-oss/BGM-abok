import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend 
} from 'recharts';
import { Play, X, Headphones } from 'lucide-react';

const q1Data = [
  { name: '도와준다', value: 75 },
  { name: '도와주지 않는다', value: 25 },
];

const COLORS = ['#8b5cf6', '#3f3f46'];

const bgmList = [
  { id: 1, videoId: 'CukdH9oMvFM', start: 19, label: 'BGM 1' },
  { id: 2, videoId: 'ZmC6fYFqiCs', start: 7, label: 'BGM 2' },
  { id: 3, videoId: 'EZHItt4kdDg', start: 0, label: 'BGM 3' },
  { id: 4, videoId: 'ncoRRluX_XY', start: 0, label: 'BGM 4' },
];

export default function SectionSurvey() {
  const [activeVideo, setActiveVideo] = useState<{videoId: string, start: number} | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 border-b border-zinc-800"
      id="section-4"
    >
      <h2 className="text-3xl font-bold mb-6 text-zinc-100 flex items-center gap-3">
        <span className="text-purple-500 font-mono text-2xl">04.</span> 설문조사 결과 및 분석
      </h2>
      <p className="text-zinc-400 mb-10 leading-relaxed text-lg">
        본 교내 학생들을 대상으로 '게임 플레이 중 BGM이 미치는 영향'에 대해 설문조사를 실시한 결과입니다. 
        데이터 시각화 및 실제 청음 설문을 통해 BGM의 실질적인 중요성을 분석했습니다.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1: Q1 */}
        <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <h3 className="text-xl font-bold text-zinc-200 mb-6 text-center">
            Q1. 게임에서 BGM이 몰입을 도와준다고 생각하시나요?
          </h3>
          
          <div className="flex-1 flex flex-col xl:flex-row items-center justify-center gap-8">
            <div className="h-64 w-full xl:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={q1Data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {q1Data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', color: '#f4f4f5', borderRadius: '8px' }}
                    itemStyle={{ color: '#e4e4e7' }}
                    formatter={(value) => [`${value}%`, '응답 비율']}
                  />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '14px', color: '#a1a1aa' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="xl:w-1/2 flex items-center justify-center">
              <div className="text-center bg-zinc-900/60 border border-purple-500/30 p-8 rounded-2xl w-full max-w-xs shadow-lg">
                <p className="text-zinc-400 text-sm mb-3">응답자 체감 비율</p>
                <p className="text-5xl font-black text-purple-400 tracking-tighter">약 3 : 1</p>
                <p className="text-zinc-500 text-sm mt-3">도와준다 vs 도와주지 않는다</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2: Q2 Survey Form */}
        <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <h3 className="text-xl font-bold text-zinc-200 mb-2 text-center">
            Q2. 4개의 BGM의 느낌에선
          </h3>
          <p className="text-zinc-400 text-sm text-center mb-6 flex items-center justify-center gap-2">
            <Headphones className="w-4 h-4" /> 
            아이콘을 눌러 음악을 듣고, 어울리는 느낌을 선택해주세요.
          </p>
          
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {bgmList.map((bgm) => (
              <div key={bgm.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-zinc-800/30 p-4 rounded-xl border border-zinc-800/80 hover:border-zinc-700 transition-colors">
                {/* Icon Button */}
                <button 
                  onClick={() => setActiveVideo({ videoId: bgm.videoId, start: bgm.start })}
                  className="w-14 h-14 shrink-0 bg-purple-500/10 hover:bg-purple-500/30 border border-purple-500/30 text-purple-400 rounded-full flex items-center justify-center transition-all shadow-sm"
                  title={`${bgm.label} 듣기`}
                >
                  <Play className="w-6 h-6 ml-1" />
                </button>
                
                {/* Question Items */}
                <div className="flex-1 w-full">
                  <p className="text-zinc-200 font-medium text-sm mb-3">{bgm.label}의 분위기로 알맞은 것은?</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <label className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer hover:text-purple-300">
                      <input type="radio" name={`q2-${bgm.id}`} className="accent-purple-500 w-4 h-4" /> 평화로움
                    </label>
                    <label className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer hover:text-purple-300">
                      <input type="radio" name={`q2-${bgm.id}`} className="accent-purple-500 w-4 h-4" /> 긴장감
                    </label>
                    <label className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer hover:text-purple-300">
                      <input type="radio" name={`q2-${bgm.id}`} className="accent-purple-500 w-4 h-4" /> 신남
                    </label>
                    <label className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer hover:text-purple-300">
                      <input type="radio" name={`q2-${bgm.id}`} className="accent-purple-500 w-4 h-4" /> 슬픔
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4" 
          onClick={() => setActiveVideo(null)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-zinc-900 p-4 rounded-2xl w-full max-w-3xl border border-zinc-800 shadow-2xl" 
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4 px-2">
              <h4 className="text-zinc-100 font-bold flex items-center gap-2">
                <Headphones className="w-5 h-5 text-purple-400" />
                BGM 재생 중
              </h4>
              <button 
                onClick={() => setActiveVideo(null)} 
                className="text-zinc-400 hover:text-white p-2 bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black rounded-xl overflow-hidden relative shadow-inner">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&start=${activeVideo.start}`} 
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>
        </div>
      )}
    </motion.section>
  );
}
