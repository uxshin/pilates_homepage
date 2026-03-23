import SEO from '../../components/SEO';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function RehabPilates() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="잠실 재활 필라테스 | 통증을 운동으로 덮지 않는 기준"
        description="허리·골반·목 통증이 반복되는 이유를 구조로 설명하고 운동 전 판단 기준 제시"
        url="/jamsil/rehab"
      />
      
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="font-['Playfair_Display'] text-xl tracking-wide text-black">
              PILATES ILLY
            </Link>
            <Link to="/" className="flex items-center gap-2 text-sm text-black/70 hover:text-black transition-colors">
              <ArrowLeft className="w-4 h-4" />
              홈으로
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20">
        <div className="relative h-[50vh] md:h-[60vh]">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="재활 필라테스"
            className="w-full h-full object-cover grayscale-[40%] brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-6 text-center text-white">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="font-['Playfair_Display'] text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6"
              >
                재활 필라테스
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="text-lg md:text-xl text-white/90 leading-relaxed"
              >
                통증을 운동으로 덮지 않는 기준
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-black">
              왜 통증이 반복되는가
            </h2>
            <p className="text-black/60 leading-relaxed text-lg">
              허리·골반·목 통증이 반복되는 이유는 단순히 해당 부위의 문제가 아닙니다. 
              몸 전체의 구조적 불균형에서 시작됩니다.
            </p>
            <p className="text-black/60 leading-relaxed text-lg">
              재활 필라테스는 통증 부위만 풀어주는 것이 아니라, 
              통증이 발생하게 된 구조적 원인을 찾아 근본적으로 개선합니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-black">
              운동 전 판단 기준
            </h2>
            <div className="space-y-4">
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">체형 분석</h3>
                <p className="text-black/60 leading-relaxed">
                  개인의 체형과 자세 패턴을 정밀하게 분석하여 통증의 구조적 원인을 파악합니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">움직임 평가</h3>
                <p className="text-black/60 leading-relaxed">
                  일상적인 움직임 패턴에서 어떤 부위가 과하게 사용되고 어떤 부위가 부족한지 평가합니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">맞춤형 프로그램</h3>
                <p className="text-black/60 leading-relaxed">
                  분석 결과를 바탕으로 개인에게 필요한 움직임과 강화 운동을 처방합니다.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-black">
              이런 분들께 추천합니다
            </h2>
            <ul className="space-y-3 text-black/60 leading-relaxed text-lg">
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>만성적인 허리, 목, 어깨 통증으로 고민하시는 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>스트레칭과 운동을 해도 통증이 반복되는 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>체형 불균형으로 인한 통증을 근본적으로 개선하고 싶은 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>수술 후 또는 부상 후 안전한 재활이 필요한 분</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="pt-8 text-center"
          >
            <Link
              to="/"
              className="inline-block bg-black text-white px-12 py-5 rounded-full hover:bg-black/80 transition-colors text-lg"
            >
              상담 문의하기
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/5 py-12 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto text-center text-sm text-black/40">
          © 2026 pilates illy. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
