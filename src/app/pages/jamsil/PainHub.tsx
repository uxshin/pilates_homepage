import SEO from '../../components/SEO';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function PainHub() {
  const painTypes = [
    {
      title: '재활 필라테스',
      link: '/jamsil/rehab',
      description: '통증을 운동으로 덮지 않는 기준',
    },
    {
      title: '허리 통증',
      link: '/jamsil/low-back',
      description: '허리를 움직이기 전 봐야 할 것',
    },
    {
      title: '골반 불균형',
      link: '/jamsil/pelvis',
      description: '허리가 무너지는 시작점',
    },
    {
      title: '고관절 통증',
      link: '/jamsil/hip',
      description: '허리가 대신 아픈 이유',
    },
    {
      title: '목 통증',
      link: '/jamsil/neck',
      description: '목은 결과다',
    },
    {
      title: '어깨 통증',
      link: '/jamsil/shoulder',
      description: '어깨는 혼자 아프지 않는다',
    },
    {
      title: '척추 측만',
      link: '/jamsil/scoliosis',
      description: '교정보다 사용을 본다',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="잠실 통증 필라테스 | 통증을 하나의 흐름으로 보다"
        description="허리·목·어깨·골반 통증이 이어지는 이유를 하나의 구조로 설명"
        url="/jamsil/pain"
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
            src="https://images.unsplash.com/photo-1593810450967-f9c42742e326?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="통증 필라테스"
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
                통증 필라테스
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="text-lg md:text-xl text-white/90 leading-relaxed"
              >
                통증을 하나의 흐름으로 보다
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
              통증은 따로 오지 않는다
            </h2>
            <p className="text-black/60 leading-relaxed text-lg">
              허리가 아프다가 목이 뻐근해지고, 
              어깨가 결리다가 골반이 불편해지는 경험을 해보셨나요? 
              통증은 따로 발생하는 것이 아니라 하나의 구조에서 연결되어 있습니다.
            </p>
            <p className="text-black/60 leading-relaxed text-lg">
              골반이 틀어지면 허리가 보상하고, 허리가 긴장하면 목과 어깨가 긴장합니다. 
              우리는 부위별로 통증을 나누지 않고, 
              전체 흐름 속에서 원인을 찾아 근본적으로 개선합니다.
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
              통증 부위별 프로그램
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {painTypes.map((pain, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <Link
                    to={pain.link}
                    className="block group bg-white border border-black/5 rounded-[2rem] p-8 hover:bg-gray-50/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <h3 className="font-['Playfair_Display'] text-2xl mb-3 text-black group-hover:text-black/80 transition-colors">
                      {pain.title}
                    </h3>
                    <p className="text-black/60 text-sm leading-relaxed">
                      {pain.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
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
              pilates illy의 접근 방식
            </h2>
            <div className="space-y-4">
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">전체 구조 분석</h3>
                <p className="text-black/60 leading-relaxed">
                  통증 부위만 보지 않고 골반부터 머리까지 전체 정렬을 확인합니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">근본 원인 찾기</h3>
                <p className="text-black/60 leading-relaxed">
                  증상이 나타나는 곳이 아니라 문제가 시작되는 곳을 찾습니다.
                </p>
              </div>
              <div className="border-l-2 border-black/10 pl-6 py-2">
                <h3 className="font-semibold text-xl text-black mb-2">개인 맞춤 프로그램</h3>
                <p className="text-black/60 leading-relaxed">
                  같은 통증이라도 원인이 다르기에 개인별 맞춤 운동을 처방합니다.
                </p>
              </div>
            </div>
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
