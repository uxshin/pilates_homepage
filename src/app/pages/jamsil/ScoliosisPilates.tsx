import SEO from '../../components/SEO';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function ScoliosisPilates() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="잠실 척추 측만 필라테스 | 교정보다 사용을 본다"
        description="각도보다 통증과 사용 흐름을 기준으로 측만 접근"
        url="/jamsil/scoliosis"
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
            src="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="척추 측만 필라테스"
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
                척추 측만 필라테스
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="text-lg md:text-xl text-white/90 leading-relaxed"
              >
                교정보다 사용을 본다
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
              각도가 아니라 사용이 중요하다
            </h2>
            <p className="text-black/60 leading-relaxed text-lg">
              척추 측만은 X-ray 각도만으로 판단하지 않습니다. 
              중요한 것은 그 각도가 일상에서 어떤 통증과 불편을 만드는가입니다.
            </p>
            <p className="text-black/60 leading-relaxed text-lg">
              측만이 있어도 통증 없이 잘 사용할 수 있다면 문제가 아닙니다. 
              반대로 각도가 작아도 한쪽으로만 사용하는 패턴이 굳어지면 
              통증과 피로가 누적됩니다. 우리는 각도보다 사용 흐름을 봅니다.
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
              측만 관리 프로그램
            </h2>
            <div className="space-y-4">
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">불균형 확인</h3>
                <p className="text-black/60 leading-relaxed">
                  어느 방향으로 휘었는지, 어느 쪽이 과사용되는지 분석합니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">좌우 균형 회복</h3>
                <p className="text-black/60 leading-relaxed">
                  약한 쪽을 강화하고 긴장된 쪽을 이완시켜 균형을 맞춥니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">일상 패턴 교정</h3>
                <p className="text-black/60 leading-relaxed">
                  앉고 서고 움직일 때 양쪽을 고르게 사용하는 습관을 만듭니다.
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
                <span>척추 측만 진단을 받으신 분 (청소년/성인 모두)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>거울을 보면 어깨와 골반 높이가 다른 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>한쪽 등이나 허리만 유독 결리고 아픈 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>측만으로 인한 통증을 운동으로 관리하고 싶은 분</span>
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
