import { motion } from 'motion/react';

export default function SectionOverview() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 border-b border-zinc-800"
      id="section-1"
    >
      <h2 className="text-3xl font-bold mb-6 text-zinc-100 flex items-center gap-3">
        <span className="text-purple-500 font-mono text-2xl">01.</span> 개요
      </h2>
      <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
        <p>
          현대의 비디오 게임에서 <strong>BGM(Background Music)</strong>은 단순한 배경음을 넘어 게임의 몰입도와 감정선, 
          나아가 플레이 경험 전반을 좌우하는 핵심 요소로 자리 잡았습니다. 초기 게임의 단순한 전자음부터 
          현재의 거대한 오케스트라 연주와 플레이어의 행동에 반응하는 인터랙티브 뮤직에 이르기까지, 
          게임 음악은 눈부신 발전을 이루었습니다.
        </p>
        <p>
          본 보고서는 <span className="text-zinc-200 font-medium">'게임의 BGM은 게임에 영향을 끼칠까?'</span>라는 핵심 질문을 바탕으로, 
          BGM이 유저들의 게임 플레이와 심리에 미치는 영향을 다각도로 분석하고자 합니다. 
          게임 음악의 발전 역사를 되짚어보고, 장르별 특징을 비교 분석하며, 
          실제 학생들을 대상으로 한 설문조사 데이터를 통해 BGM의 중요성을 실증적으로 검증할 것입니다.
        </p>
      </div>
    </motion.section>
  );
}
