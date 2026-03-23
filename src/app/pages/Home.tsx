import { useState, useCallback, useEffect } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Menu, X, Instagram, MapPin, Phone, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import BoardSection from '../components/BoardSection';
import { Link } from 'react-router';
import heroImage1 from '../../assets/33e3518b3b1b312977d6b95d9d5e5331d2873575.png';
import heroImage2 from '../../assets/f5481213e3d520abfcbf86d2d6244f16258bb612.png';
import SEO from '../components/SEO';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 30 },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const heroSlides = [
    {
      image: heroImage1,
      title: 'Pilates for Balance and Strength',
      subtitle: '개인의 균형과 건강한 움직임을 위한 맞춤형 필라테스',
    },
    {
      image: heroImage2,
      title: 'Personalized Lessons',
      subtitle: '나에게 맞는 레슨 프로그램',
    },
  ];

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => {
      setCurrentSlide(emblaApi.selectedScrollSnap());
    };
    
    emblaApi.on('select', onSelect);
    onSelect();
    
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  const locations = [
    {
      name: '위례점',
      address: '서울 송파구 위례송파로 77 1008, 1009호',
      hours: '07:00 ~ 23:00',
      phone: '0507-1341-7881',
      mapLink: 'https://naver.me/F1rPvx48',
      image: 'https://images.unsplash.com/photo-1761971975962-9cc397e2ba2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwc3R1ZGlvJTIwaW50ZXJpb3IlMjBtaW5pbWFsfGVufDF8fHx8MTc3NDI0NDQwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: '잠실점',
      address: '서울 송파구 올림픽로35길 112 장미상가 B동 3층 18호',
      hours: '07:00 ~ 23:00',
      phone: '0507-1405-1292',
      mapLink: 'https://naver.me/Gq8lWAFQ',
      image: 'https://images.unsplash.com/photo-1717500252709-05a73fc4f1da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwcmVmb3JtZXIlMjBlcXVpcG1lbnQlMjBtb2Rlcm58ZW58MXx8fHwxNzc0MjQ0NDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: '문정점',
      address: '서울 송파구 중대로 24 1동 3층 310호',
      hours: '09:00 ~ 22:00',
      phone: '0507-1315-2888',
      mapLink: 'https://naver.me/I5yHphuS',
      image: 'https://images.unsplash.com/photo-1761971975047-6426232852ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwc3R1ZGlvJTIwc3BhY2UlMjBicmlnaHR8ZW58MXx8fHwxNzc0MjQ0NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: '부산장전점',
      address: '부산 금정구 장전로 32 4층',
      hours: '10:00 ~ 22:00',
      phone: '0507-1384-4455',
      mapLink: 'https://naver.me/x0UEZfmb',
      image: 'https://images.unsplash.com/photo-1761971975047-6426232852ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwd2VsbG5lc3MlMjBzdHVkaW8lMjBjbGVhbnxlbnwxfHx8fDE3NzQyNDQ0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const lessonPrograms = [
    {
      title: 'Private Pilates (1:1)',
      description: '개인의 체형과 컨디션에 맞춘 맞춤형 수업',
    },
    {
      title: 'Duet Pilates (1:2)',
      description: '균형과 호흡에 집중하는 듀엣 수업',
    },
    {
      title: 'Group Pilates (1:3)',
      description: '[잠실] 3명 그룹 운동으로 집중도를 높이는 수업',
    },
    {
      title: 'Group Pilates (1:4)',
      description: '[위례,부산] 4명 소규모 그룹으로 에너지를 높이는 수업',
    },
  ];

  const painCarePrograms = [
    {
      title: '허리 통증 케어',
      description: '필라테스 움직임을 통한 허리 근력 강화 및 유연성 향상',
    },
    {
      title: '라운드숄더 교정',
      description: '상체 정렬과 어깨 근육 균형을 위한 교정 프로그램',
    },
    {
      title: '거북목 교정',
      description: '목과 척추 정렬을 위한 자세 교정 움직임',
    },
    {
      title: '산전·산후 케어',
      description: '임산부와 출산 후 회복을 위한 안전한 필라테스 프로그램',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="pilates illy | 서울 잠실 송파 부산 필라테스 스튜디오"
        description="자세 교정과 통증 완화, 지속 가능한 운동 습관을 중심으로 한 프리미엄 필라테스 스튜디오. 재활, 허리, 골반, 고관절, 목, 어깨 통증 전문 케어 프로그램 제공."
        url="/"
      />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="/" className="font-['Playfair_Display'] text-xl tracking-wide text-black">
              PILATES ILLY
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#intro" className="text-sm text-black/70 hover:text-black transition-colors">
                필라테스일리 소개
              </a>
              <a href="#lessons" className="text-sm text-black/70 hover:text-black transition-colors">
                레슨 프로그램
              </a>
              <a href="#paincare" className="text-sm text-black/70 hover:text-black transition-colors">
                통증 케어
              </a>
              <a href="#location" className="text-sm text-black/70 hover:text-black transition-colors">
                지점 소개
              </a>
              <a href="#board" className="text-sm text-black/70 hover:text-black transition-colors">
                게시판
              </a>
              <div className="flex items-center gap-4 ml-4">
                <a href="https://blog.naver.com/pilates_illy12" target="_blank" rel="noopener noreferrer" className="text-sm text-black/70 hover:text-black transition-colors">
                  Blog
                </a>
                <a href="https://www.instagram.com/pilatesilly_wirye/" target="_blank" rel="noopener noreferrer" className="text-sm text-black/70 hover:text-black transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-black/5">
            <div className="px-6 py-6 space-y-4">
              <a
                href="#intro"
                className="block text-sm text-black/70 hover:text-black transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                필라테스일리 소개
              </a>
              <a
                href="#lessons"
                className="block text-sm text-black/70 hover:text-black transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                레슨 프로그램
              </a>
              <a
                href="#paincare"
                className="block text-sm text-black/70 hover:text-black transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                통증 케어
              </a>
              <a
                href="#location"
                className="block text-sm text-black/70 hover:text-black transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                지점 소개
              </a>
              <a
                href="#board"
                className="block text-sm text-black/70 hover:text-black transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                게시판
              </a>
              <div className="flex items-center gap-6 pt-2">
                <a href="#" className="text-sm text-black/70 hover:text-black transition-colors">
                  Blog
                </a>
                <a href="#" className="text-sm text-black/70 hover:text-black transition-colors flex items-center gap-2">
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Carousel Section */}
      <section className="pt-20 relative overflow-hidden bg-gradient-to-b from-white via-gray-50/20 to-white">
        <div className="relative" ref={emblaRef}>
          <div className="flex">
            {heroSlides.map((slide, index) => (
              <div key={index} className="flex-[0_0_100%] min-w-0">
                <div className="relative h-[80vh] md:h-[90vh]">
                  <ImageWithFallback
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover grayscale-[40%] brightness-[0.85]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="max-w-4xl mx-auto px-6 text-center text-white">
                      <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="font-['Playfair_Display'] text-4xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-6"
                      >
                        {slide.title}
                      </motion.h1>
                      <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        className="text-lg md:text-xl text-white/90 leading-relaxed"
                      >
                        {slide.subtitle}
                      </motion.p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <button
            onClick={scrollPrev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Carousel Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index ? 'bg-white w-8' : 'bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section id="intro" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-white to-gray-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-[5/4] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1604467731651-3d8b9c702b86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwd2VsbG5lc3N8ZW58MXx8fHwxNzY4MTA1MTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Pilates Wellness"
                  className="w-full h-full object-cover grayscale-[20%]"
                />
              </div>
            </motion.div>
            <div className="space-y-8 order-1 lg:order-2">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="font-['Playfair_Display'] text-4xl md:text-5xl leading-[1.15] tracking-tight text-black"
              >
                pilates illy 소개
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                className="text-black/60 leading-relaxed text-lg"
              >
                자세 교정과 통증 완화, 지속 가능한 운동 습관을 중심으로 한 프로그램을 제공합니다.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                className="text-black/60 leading-relaxed text-lg"
              >
                일상 속 올바른 자세와 움직임을 자연스럽게 이어갈 수 있도록 돕습니다.
              </motion.p>
              <motion.a
                href="https://blog.naver.com/pilates_illy12"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                className="inline-block border-2 border-black text-black px-8 py-4 rounded-full hover:bg-black hover:text-white transition-all duration-300 text-base"
              >
                깜깜교정가의 교정수첩 블로그 바로가기
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* Lesson Programs Section */}
      <section id="lessons" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-gray-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-['Playfair_Display'] text-4xl md:text-5xl leading-[1.15] tracking-tight mb-20 text-center text-black"
          >
            Lesson Programs
          </motion.h2>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Single Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1717500252709-05a73fc4f1da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwc3R1ZGlvJTIwZXF1aXBtZW50JTIwbWluaW1hbHxlbnwxfHx8fDE3NjgxMDg3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Lesson Programs"
                  className="w-full h-full object-cover grayscale-[30%]"
                />
              </div>
            </motion.div>

            {/* Programs List */}
            <div className="space-y-10">
              {lessonPrograms.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                  className="space-y-3 pb-10 border-b border-black/5 last:border-b-0 last:pb-0"
                >
                  <h3 className="font-['Playfair_Display'] text-2xl lg:text-3xl text-black">
                    {program.title}
                  </h3>
                  <p className="text-base lg:text-lg text-black/60 leading-relaxed">
                    {program.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pain Care Programs Section */}
      <section id="paincare" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-white to-gray-50/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-['Playfair_Display'] text-4xl md:text-5xl leading-[1.15] tracking-tight mb-20 text-center text-black"
          >
            Pain Care Programs
          </motion.h2>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Single Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1667256898484-1bbcf03e026f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwcGFpbiUyMGNhcmUlMjB0aGVyYXB5fGVufDF8fHx8MTc2ODEwNzc3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Pain Care Programs"
                  className="w-full h-full object-cover grayscale-[30%]"
                />
              </div>
            </motion.div>

            {/* Programs List */}
            <div className="space-y-10">
              {painCarePrograms.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                  className="space-y-3 pb-10 border-b border-black/5 last:border-b-0 last:pb-0"
                >
                  <h3 className="font-['Playfair_Display'] text-2xl lg:text-3xl text-black">
                    {program.title}
                  </h3>
                  <p className="text-base lg:text-lg text-black/60 leading-relaxed">
                    {program.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-gray-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-['Playfair_Display'] text-4xl md:text-5xl leading-[1.15] tracking-tight mb-20 text-center text-black"
          >
            지점 소개
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <motion.a
                key={index}
                href={location.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                className="group bg-white border border-black/5 rounded-[2rem] p-8 hover:bg-gray-50/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="flex gap-6">
                  {/* Thumbnail */}
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-2xl overflow-hidden">
                      <ImageWithFallback
                        src={location.image}
                        alt={location.name}
                        className="w-full h-full object-cover grayscale-[20%]"
                      />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-['Playfair_Display'] text-2xl mb-4 text-black group-hover:text-black/80 transition-colors">
                      {location.name}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-black/40 mt-0.5 flex-shrink-0" />
                        <p className="text-black/60 text-sm leading-relaxed">{location.address}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-black/40 flex-shrink-0" />
                        <p className="text-black/60 text-sm">{location.hours}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-black/40 flex-shrink-0" />
                        <p className="text-black/60 text-sm">{location.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Board Section */}
      <BoardSection />

      {/* CTA Section */}
      <section id="contact" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-gray-50/30 to-white">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-['Playfair_Display'] text-5xl md:text-6xl leading-[1.1] tracking-tight text-black"
          >
            Feel strong in your body.
          </motion.h2>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="bg-black text-white px-12 py-5 rounded-full hover:bg-black/80 transition-colors text-lg w-full md:w-auto"
          >
            Contact pilates illy
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/5 py-12 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-['Playfair_Display'] text-xl tracking-wide text-black">
              PILATES ILLY
            </div>
            <div className="flex items-center gap-8">
              <a href="https://blog.naver.com/pilates_illy12" target="_blank" rel="noopener noreferrer" className="text-sm text-black/60 hover:text-black transition-colors">
                Blog
              </a>
              <a href="https://www.instagram.com/pilatesilly_wirye/" target="_blank" rel="noopener noreferrer" className="text-sm text-black/60 hover:text-black transition-colors flex items-center gap-2">
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-black/40">
            © 2026 pilates illy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}