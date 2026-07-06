import { motion } from 'motion/react';
import { Gamepad2, Skull, Music } from 'lucide-react';

export default function SectionGenre() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 border-b border-zinc-800"
      id="section-3"
    >
      <h2 className="text-3xl font-bold mb-6 text-zinc-100 flex items-center gap-3">
        <span className="text-purple-500 font-mono text-2xl">03.</span> 게임 장르별 BGM 비교 분석
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800/80 order-2 lg:order-1">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black relative shadow-2xl">
            <iframe 
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/qcJ730sPrmc" 
              title="게임플레이할때 음악이중요한 이유는?-영래기" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen>
            </iframe>
          </div>
          <p className="text-center text-sm text-zinc-500 mt-4">
            참고 영상: 게임 플레이할 때 음악이 중요한 이유는? (영래기)
          </p>
        </div>

        <div className="space-y-6 text-zinc-400 leading-relaxed order-1 lg:order-2">
          <p>
            게임의 장르에 따라 BGM이 수행하는 주된 역할과 작곡 문법은 크게 달라집니다. 
            각 장르별로 플레이어에게 요구하는 경험의 본질이 다르기 때문입니다.
          </p>
          
          <div className="grid gap-4 mt-4">
            <div className="bg-zinc-900/40 p-5 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-3 mb-2">
                <Gamepad2 className="w-5 h-5 text-blue-400" />
                <h3 className="text-zinc-100 font-bold text-lg">RPG / 오픈월드</h3>
              </div>
              <p className="text-sm">
                세계관의 분위기를 전달하고 몰입감을 극대화하는 것이 목표입니다. 지역의 기후, 문화, 역사적 배경을 반영한 악기가 사용되며, 장기간 들어도 피로하지 않도록 앰비언트 성향을 띠는 경우가 많습니다.
              </p>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-3 mb-2">
                <Skull className="w-5 h-5 text-red-400" />
                <h3 className="text-zinc-100 font-bold text-lg">공포 / 서바이벌</h3>
              </div>
              <p className="text-sm">
                적막함 자체를 음악으로 활용하기도 하며, 불협화음, 저주파 사운드, 기괴한 효과음을 통해 플레이어의 심리적 불안감과 긴장감을 의도적으로 끌어올립니다. 시각적 공포보다 청각적 공포가 더 크게 작용하는 장르입니다.
              </p>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-3 mb-2">
                <Music className="w-5 h-5 text-emerald-400" />
                <h3 className="text-zinc-100 font-bold text-lg">리듬 / 액션</h3>
              </div>
              <p className="text-sm">
                음악 자체가 게임플레이의 핵심이거나, 타격감과 액션의 템포를 주도합니다. BPM이 빠르고 강렬한 비트가 사용되며, 플레이어의 아드레날린 분비를 촉진하고 플레이 리듬을 형성하는 가이드 역할을 합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
