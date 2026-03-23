import SEO from '../../components/SEO';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function ShoulderPilates() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="잠실 어깨 통증 필라테스 | 어깨는 혼자 아프지 않는다"
        description="한쪽 어깨 통증과 결림이 반복되는 구조를 허리·골반 흐름으로 설명"
        url="/jamsil/shoulder"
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
            src="https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="어깨 통증 필라테스"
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
                어깨 통증 필라테스
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="text-lg md:text-xl text-white/90 leading-relaxed"
              >
                어깨는 혼자 아프지 않는다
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
              한쪽 어깨만 아픈 이유
            </h2>
            <p className="text-black/60 leading-relaxed text-lg">
              유독 한쪽 어깨만 결리고, 팔을 들기 불편하고, 
              밤에 자다가 어깨 통증으로 잠을 깬다면 
              어깨만의 문제가 아닙니다.
            </p>
            <p className="text-black/60 leading-relaxed text-lg">
              어깨는 척추와 골반의 비대칭에서 오는 보상 작용입니다. 
              골반이 틀어지면 척추가 휘고, 그 위의 어깨는 균형을 잡으려 긴장합니다. 
              어깨를 풀기 전에 아래 흐름을 먼저 봐야 합니다.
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
              구조적 접근 방식
            </h2>
            <div className="space-y-4">
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">골반 흐름 확인</h3>
                <p className="text-black/60 leading-relaxed">
                  한쪽으로 기울어진 골반이 척추를 따라 어깨까지 영향을 줍니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">흉추 정렬</h3>
                <p className="text-black/60 leading-relaxed">
                  등이 굽으면 어깨가 앞으로 말리고 회전근개에 부담이 갑니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">견갑골 안정화</h3>
                <p className="text-black/60 leading-relaxed">
                  날개뼈의 위치와 움직임을 바로잡아 어깨 부담을 줄입니다.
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
                <span>오십견, 회전근개 파열 등 어깨 질환이 있으신 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>한쪽 어깨만 결리거나 통증이 반복되는 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>팔을 올리거나 뒤로 돌리는 동작이 불편한 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>어깨를 풀어도 금방 다시 뭉치는 분</span>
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
