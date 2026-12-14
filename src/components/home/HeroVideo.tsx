'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

/** 메인 첫 화면 - 청안메디칼 브랜드 영상(13초)을 소리 없이 자동 반복 재생 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  // 움직임 줄이기 설정을 켠 사용자에게는 첫 장면만 보여준다
  useEffect(() => {
    const v = ref.current;
    if (v && window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
  }, []);

  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#0d1726] pt-16 md:h-screen md:bg-white md:pt-0">
      <video
        ref={ref}
        // 모바일: 메뉴 아래에 16:9 영상 전체(끝 로고 장면이 잘리지 않게) / PC: 첫 화면을 꽉 채운다
        className="block aspect-video w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full"
        src="/videos/brand.mp4"
        poster="/videos/brand-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="청안메디칼코퍼레이션 브랜드 영상"
      />
      {/* 위쪽: 흰 메뉴 글씨가 밝은 장면에서도 보이도록 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-36 bg-gradient-to-b from-black/45 to-transparent md:block" />
      {/* 아래쪽 스크롤 버튼이 잘 보이도록 옅은 그라데이션 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-black/20 to-transparent md:block" />

      <div className="absolute bottom-8 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center md:flex">
        <Link
          href="/#about"
          aria-label="Scroll down"
          className="inline-flex justify-center items-center w-12 h-12 border border-slate-300 rounded-full hover:bg-slate-100 hover:text-black transition duration-300 animate-bounce group shadow-2xl bg-white/50 backdrop-blur-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-slate-700 group-hover:text-black transition"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
