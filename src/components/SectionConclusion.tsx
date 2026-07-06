import { motion } from 'motion/react';
import { Lightbulb, ArrowRightCircle } from 'lucide-react';

export default function SectionConclusion() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12"
      id="section-5"
    >
      <h2 className="text-3xl font-bold mb-6 text-zinc-100 flex items-center gap-3">
        <span className="text-purple-500 font-mono text-2xl">05.</span> 결론 및 향후 과제
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-900/40 p-8 rounded-2xl border border-zinc-800">
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
            <Lightbulb className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-xl font-bold text-zinc-100 mb-4">결론 도출</h3>
          <p className="text-zinc-400 leading-relaxed">
            탐구 및 설문조사 분석 결과, 게임의 BGM은 단순 부차적인 요소가 아닌 <strong className="text-zinc-200">게임 플레이 경험 자체를 완성하는 핵심 기제</strong>임이 증명되었습니다. 
            장르에 최적화된 음악은 플레이어의 몰입도를 극대화하며, 때로는 시각적 한계를 뛰어넘어 유저의 감정과 심리 상태를 직접적으로 통제하는 강력한 도구로 작용합니다.
          </p>
        </div>

        <div className="bg-gradient-to-br from-zinc-900 to-zinc-900/40 p-8 rounded-2xl border border-zinc-800">
          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
            <ArrowRightCircle className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-xl font-bold text-zinc-100 mb-4">향후 과제 (추가 연구)</h3>
          <ul className="text-zinc-400 leading-relaxed space-y-3 list-disc pl-4 marker:text-zinc-600">
            <li>
              <strong className="text-zinc-300">인터랙티브 BGM 기술 연구:</strong> AI 기술의 발전으로 플레이어의 행동 패턴을 학습하여 실시간으로 생성되는 적응형 사운드트랙에 대한 분석 필요.
            </li>
            <li>
              <strong className="text-zinc-300">생체 데이터 연동 실험:</strong> 뇌파 측정기(EEG)나 심박수 변화 데이터를 수집하여, 특정 BGM이 인체에 미치는 영향을 과학적/정량적으로 입증하는 심화 탐구 진행 요망.
            </li>
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
