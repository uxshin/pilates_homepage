import SEO from '../../components/SEO';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function PelvisPilates() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="잠실 골반 불균형 필라테스 | 허리가 무너지는 시작점"
        description="좌우 차이, 허리 통증, 체형 불균형의 시작을 골반 구조에서 설명"
        url="/jamsil/pelvis"
      />
      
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

      <section className="pt-20">
        <div className="relative h-[50vh] md:h-[60vh]">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="골반 불균형 필라테스"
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
                골반 불균형 필라테스
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="text-lg md:text-xl text-white/90 leading-relaxed"
              >
                허리가 무너지는 시작점
              </motion.p>
            </div>
          </div>
        </div>
      </section>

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
              골반, 모든 불균형의 시작
            </h2>
            <p className="text-black/60 leading-relaxed text-lg">
              좌우 다리 길이가 다르고, 한쪽 어깨가 내려가고, 
              허리가 한쪽으로 휘어 보인다면 그 시작은 골반입니다.
            </p>
            <p className="text-black/60 leading-relaxed text-lg">
              골반은 상체와 하체를 연결하는 중심입니다. 
              이곳이 틀어지면 위로는 척추, 아래로는 다리와 무릎까지 
              연쇄적으로 불균형이 발생합니다.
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
              골반 교정 프로그램
            </h2>
            <div className="space-y-4">
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">골반 위치 평가</h3>
                <p className="text-black/60 leading-relaxed">
                  전후, 좌우 기울기와 회전을 정밀하게 분석합니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">주변 근육 균형</h3>
                <p className="text-black/60 leading-relaxed">
                  골반을 둘러싼 근육들의 강화와 이완을 통해 균형을 맞춥니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">일상 자세 교정</h3>
                <p className="text-black/60 leading-relaxed">
                  앉고, 서고, 걷는 자세에서 골반이 바르게 유지되도록 훈련합니다.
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
                <span>거울을 보면 어깨 높이가 다른 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>한쪽 다리가 더 짧게 느껴지는 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>바지가 한쪽으로 돌아가거나 신발 뒤축이 한쪽만 닳는 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>골반 통증이나 치골 불편감이 있는 분</span>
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

      <footer className="border-t border-black/5 py-12 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto text-center text-sm text-black/40">
          © 2026 pilates illy. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
