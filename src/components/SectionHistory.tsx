import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function SectionHistory() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 border-b border-zinc-800"
      id="section-2"
    >
      <h2 className="text-3xl font-bold mb-6 text-zinc-100 flex items-center gap-3">
        <span className="text-purple-500 font-mono text-2xl">02.</span> 게임의 BGM의 역사 및 유형 탐사
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6 text-zinc-400 leading-relaxed">
          <p>
            게임 BGM의 역사는 기술의 발전과 그 궤를 함께합니다. 1970년대 후반 아케이드 게임의 
            단순한 비프음(Beep)에서 시작된 게임 음악은, 1980년대 8비트 콘솔 시대에 이르러 
            독자적인 멜로디를 갖춘 <strong>'칩튠(Chiptune)'</strong>으로 발전했습니다.
          </p>
          <ul className="space-y-4 mt-4">
            <li className="flex gap-3">
              <div className="mt-1 bg-zinc-800 p-1.5 rounded-md text-purple-400 h-fit">
                <Play className="w-4 h-4" />
              </div>
              <div>
                <strong className="text-zinc-200 block">초창기 (8Bit / 16Bit)</strong>
                제한된 채널과 용량 속에서 각인되기 쉬운 직관적이고 반복적인 멜로디가 주를 이루었습니다. (예: 슈퍼 마리오브라더스, 테트리스)
              </div>
            </li>
            <li className="flex gap-3">
              <div className="mt-1 bg-zinc-800 p-1.5 rounded-md text-purple-400 h-fit">
                <Play className="w-4 h-4" />
              </div>
              <div>
                <strong className="text-zinc-200 block">과도기 (CD-ROM 시대)</strong>
                저장 매체의 발전으로 실제 악기 녹음(Redbook Audio)과 고품질의 미디(MIDI) 사운드 사용이 가능해지며 음악적 표현의 폭이 급격히 넓어졌습니다.
              </div>
            </li>
            <li className="flex gap-3">
              <div className="mt-1 bg-zinc-800 p-1.5 rounded-md text-purple-400 h-fit">
                <Play className="w-4 h-4" />
              </div>
              <div>
                <strong className="text-zinc-200 block">현대 (인터랙티브 & 오케스트라)</strong>
                할리우드 영화 규모의 풀 오케스트라가 동원되며, 플레이어의 상황(전투, 탐험 등)에 따라 음악이 자연스럽게 전환되는 '동적 음악(Dynamic Music)' 시스템이 표준으로 자리잡았습니다.
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800/80">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black relative shadow-2xl">
            <iframe 
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/_G_Cq6NqwSA" 
              title="게임음악은 어떻게 발전했을까?-SOUNDCAT" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen>
            </iframe>
          </div>
          <p className="text-center text-sm text-zinc-500 mt-4">
            참고 영상: 게임음악은 어떻게 발전했을까? (SOUNDCAT)
          </p>
        </div>
      </div>
    </motion.section>
  );
}
