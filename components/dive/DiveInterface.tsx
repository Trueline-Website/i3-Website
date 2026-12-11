"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DIVE_PICTURES,
  getChapterForPicture,
  getPictureUrl,
} from "@/data/divePictures";
import type { DiveState } from "@/components/dive/DiveCanvas";

interface DiveInterfaceProps {
  loadProgress: number;
  isReady: boolean;
  diveState: DiveState;
  onNextCardClick: () => void;
}

const TOTAL = DIVE_PICTURES.length;

function wrapIdx(i: number) {
  return ((i % TOTAL) + TOTAL) % TOTAL;
}

export function DiveInterface({
  loadProgress,
  isReady,
  diveState,
  onNextCardClick,
}: DiveInterfaceProps) {
  const { t, hasInteracted } = diveState;

  const k = Math.floor(t);
  const f = t - k;
  const currentIdx = wrapIdx(f > 0.5 ? k + 1 : k);
  const nextIdx = wrapIdx(currentIdx + 1);

  const currentPic = DIVE_PICTURES[currentIdx];
  const nextPic = DIVE_PICTURES[nextIdx];

  // Smoothly eased height between picture k and k+1
  const h0 = DIVE_PICTURES[wrapIdx(k)].height;
  const h1 = DIVE_PICTURES[wrapIdx(k + 1)].height;
  const smoothF = f * f * (3 - 2 * f);
  const currentHeight = Math.round(h0 + (h1 - h0) * smoothF);

  const activeChapter = getChapterForPicture(currentPic.id);
  const [displayedChapter, setDisplayedChapter] = useState(activeChapter);
  const [chapterPhase, setChapterPhase] = useState<"idle" | "out" | "in">(
    "idle"
  );

  useEffect(() => {
    if (activeChapter.id === displayedChapter.id) return;
    setChapterPhase("out");
    const timer = setTimeout(() => {
      setDisplayedChapter(activeChapter);
      setChapterPhase("in");
      const done = setTimeout(() => setChapterPhase("idle"), 800);
      return () => clearTimeout(done);
    }, 820);
    return () => clearTimeout(timer);
  }, [activeChapter, displayedChapter.id]);

  const rulerPercent = Math.max(0, Math.min(100, (currentHeight / 240) * 100));

  return (
    <>
      {/* Top & Bottom Soft Navy Shades (#070D20) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[24vh]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(7,13,32,0.65), rgba(7,13,32,0))",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[44vh]"
        style={{
          background:
            "linear-gradient(to top, rgba(7,13,32,0.82), rgba(7,13,32,0))",
        }}
      />

      {/* Quiet Interface Overlay */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isReady ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {/* Top Wordmark */}
        <header className="flex items-start justify-center px-[6.5vw] pt-[30px]">
          {/* Center Wordmark */}
          <div className="text-center">
            <p className="font-display text-[clamp(30px,3.1vw,46px)] leading-none tracking-[0.2em] text-[#F5F5F2]">
              i3 GROUP
            </p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.36em] text-[#C7B58C]">
              IMPACT · INNOVATION · INVESTMENT
            </p>
          </div>
        </header>

        {/* Bottom Left: Chapter Label & Headline */}
        <div className="absolute bottom-[150px] left-[20px] md:bottom-[clamp(26px,5.4vh,56px)] md:left-[4.2vw]">
          <div
            className={`flex items-center gap-3 transition-opacity duration-500 ${
              chapterPhase === "out" ? "opacity-0" : "opacity-100"
            }`}
          >
            <span className="h-px w-[28px] bg-[#C7B58C]" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#C7B58C]">
              {displayedChapter.label}
            </span>
          </div>

          <h1
            className="mt-[14px] text-[12vw] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5F2] md:text-[clamp(44px,6.1vw,104px)]"
            style={{ textShadow: "0 2px 30px rgba(7,13,32,0.45)" }}
          >
            <span className="block overflow-hidden">
              <span
                className={`block transition-transform duration-[800ms] ease-[cubic-bezier(0.77,0,0.18,1)] ${
                  chapterPhase === "out"
                    ? "-translate-y-full"
                    : "translate-y-0"
                }`}
              >
                {displayedChapter.line1}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className={`block transition-transform delay-[60ms] duration-[800ms] ease-[cubic-bezier(0.77,0,0.18,1)] ${
                  chapterPhase === "out"
                    ? "-translate-y-full"
                    : "translate-y-0"
                }`}
              >
                {displayedChapter.line2}
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Right: Next Picture Card */}
        <div className="pointer-events-auto absolute inset-x-[20px] bottom-[20px] flex items-stretch md:inset-x-auto md:right-[4.2vw] md:bottom-[clamp(26px,5.4vh,56px)]">
          {/* Card 1: Next Picture */}
          <button
            type="button"
            onClick={onNextCardClick}
            className="group relative flex flex-1 items-center gap-3.5 rounded-[20px] border border-[#263148] bg-[#101A30]/92 p-3 text-left text-[#F5F5F2] shadow-[0_20px_50px_-18px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#C7B58C]/70 md:min-w-[270px] md:flex-none md:p-3.5"
          >
            <img
              src={getPictureUrl(nextPic.baseUrl, 512)}
              alt={nextPic.title}
              className="h-[52px] w-[64px] shrink-0 rounded-[13px] object-cover md:h-[74px] md:w-[96px]"
            />
            <div className="min-w-0 flex-1 pr-2 md:pr-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C7B58C]">
                NEXT
              </p>
              <p className="mt-0.5 truncate text-[15px] font-semibold text-[#F5F5F2]">
                {nextPic.title}
              </p>
              <p className="truncate text-[11px] text-[#A0A9B8]">
                {nextPic.cardLine}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 hidden h-6 w-6 items-center justify-center rounded-full bg-[#C7B58C] text-[#070D20] transition-transform duration-300 group-hover:translate-x-[3px] md:inline-flex"
            >
              <ArrowRight className="h-3 w-3" />
            </span>
          </button>
        </div>

        {/* Right Edge: Height Ruler (hidden < 760px) */}
        <div
          aria-hidden="true"
          className="absolute top-[18vh] right-[2.1vw] bottom-[30vh] hidden w-12 md:block"
        >
          <div className="relative ml-auto h-full w-px bg-[#739ACB]/45">
            {Array.from({ length: 25 }).map((_, i) => {
              const meters = i * 10;
              const isMajor = meters % 60 === 0;
              const bottomPct = (meters / 240) * 100;
              return (
                <div
                  key={meters}
                  style={{ bottom: `${bottomPct}%` }}
                  className="absolute right-0 flex items-center"
                >
                  {isMajor && (
                    <span className="mr-3 text-[10px] font-medium tabular-nums text-[#F5F5F2]/80">
                      {meters} m
                    </span>
                  )}
                  <span
                    className={`h-px bg-[#739ACB]/70 ${
                      isMajor ? "w-2.5" : "w-1.5"
                    }`}
                  />
                </div>
              );
            })}
            {/* Current Height Glowing Champagne Dot */}
            <div
              style={{ bottom: `${rulerPercent}%` }}
              className="absolute right-[-5px] h-[11px] w-[11px] translate-y-1/2 rounded-full bg-[#C7B58C] shadow-[0_0_12px_2px_rgba(199,181,140,0.85)]"
            />
          </div>
        </div>

        {/* Bottom Center: Scroll Hint (hidden < 980px or after interaction) */}
        <div
          className={`absolute bottom-[clamp(26px,5.4vh,56px)] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 transition-opacity duration-500 lg:flex ${
            hasInteracted ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex h-7 w-4 justify-center rounded-full border border-[#C7B58C]/70 pt-1.5">
            <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-[#C7B58C]" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#F5F5F2]/90">
            SCROLL TO DIVE IN
          </span>
        </div>
      </div>

      {/* Full-screen Loader (#070D20) */}
      <div
        aria-hidden={isReady}
        className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#070D20] transition-opacity duration-1000 ${
          isReady ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-display text-[40px] tracking-[0.22em] text-[#F5F5F2]">
          i3 GROUP
        </p>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#C7B58C]">
          Impact · Innovation · Investment
        </p>
        <div className="mt-7 h-px w-[160px] overflow-hidden bg-[#263148]">
          <div
            className="h-full bg-[#C7B58C] transition-all duration-150"
            style={{ width: `${Math.round(loadProgress * 100)}%` }}
          />
        </div>
      </div>
    </>
  );
}
