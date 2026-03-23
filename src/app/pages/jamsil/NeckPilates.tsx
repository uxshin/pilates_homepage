import SEO from '../../components/SEO';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function NeckPilates() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="잠실 목 통증 필라테스 | 목은 결과다"
        description="목을 풀어도 반복되는 통증, 아래 구조에서 원인을 찾음"
        url="/jamsil/neck"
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
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="목 통증 필라테스"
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
                목 통증 필라테스
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="text-lg md:text-xl text-white/90 leading-relaxed"
              >
                목은 결과다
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
              목만 보면 해결되지 않는다
            </h2>
            <p className="text-black/60 leading-relaxed text-lg">
              목을 풀어도 금방 다시 뻣뻣해지고, 
              베개를 바꿔도 아침에 일어나면 목이 뻐근하다면 
              목 자체가 문제가 아닙니다.
            </p>
            <p className="text-black/60 leading-relaxed text-lg">
              목은 상체 구조의 결과입니다. 
              어깨가 말리고, 등이 굽고, 골반이 앞으로 기울어지면 
              머리는 앞으로 나가고 목은 그 무게를 견디느라 긴장합니다.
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
              아래부터 바로잡는 목 통증 케어
            </h2>
            <div className="space-y-4">
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">흉추 가동성</h3>
                <p className="text-black/60 leading-relaxed">
                  굳은 등을 먼저 펴서 머리가 제자리로 돌아올 공간을 만듭니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">어깨 위치 교정</h3>
                <p className="text-black/60 leading-relaxed">
                  말린 어깨를 펴고 날개뼈를 안정화시킵니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">목 정렬 유지</h3>
                <p className="text-black/60 leading-relaxed">
                  상체가 바로 서면 목의 긴장은 자연스럽게 풀립니다.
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
                <span>거북목이나 일자목 진단을 받은 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>컴퓨터 작업이 많아 목과 어깨가 자주 뭉치는 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>두통이나 목 디스크로 고생하시는 분</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black mt-1">•</span>
                <span>목을 풀어도 금방 다시 뻣뻣해지는 분</span>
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
