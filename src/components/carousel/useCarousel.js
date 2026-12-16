import { useCallback, useEffect, useRef, useState } from 'react';

const SETTLE_THRESHOLD_PX = 2;

export default function useCarousel(slides = [], autoPlayInterval = 0) {
  const sliderRef = useRef(null);
  const isJumpingRef = useRef(false);
  const lastSettledIndexRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const count = slides.length;
  const hasLoop = count > 1;

  // Bump this to restart the autoplay countdown from zero.
  const resetTimer = useCallback(() => {
    setTimerResetKey((key) => key + 1);
  }, []);

  // Clones of the last and first slides sit at either end to fake an infinite loop.
  const extendedSlides = hasLoop
    ? [slides[count - 1], ...slides, slides[0]]
    : slides;

  // Real slide index -> index in the DOM (offset by the leading clone).
  const toDomIndex = useCallback(
    (realIndex) => (hasLoop ? realIndex + 1 : realIndex),
    [hasLoop]
  );

  const scrollToDomIndex = useCallback((domIndex, behavior) => {
    const track = sliderRef.current;
    if (!track) return;
    track.scrollTo({ left: domIndex * track.clientWidth, behavior });
  }, []);

  const scrollByPage = useCallback((direction) => {
    const track = sliderRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  }, []);

  // Teleport from a clone to its real counterpart without triggering a re-jump.
  const jumpFromClone = useCallback(
    (domIndex, realIndex) => {
      isJumpingRef.current = true;
      scrollToDomIndex(domIndex, 'instant');
      setActiveIndex(realIndex);
      lastSettledIndexRef.current = realIndex;
      resetTimer();
      requestAnimationFrame(() => {
        isJumpingRef.current = false;
      });
    },
    [resetTimer, scrollToDomIndex]
  );

  // Start on the first real slide, past the leading clone.
  useEffect(() => {
    if (hasLoop) scrollToDomIndex(1, 'instant');
  }, [hasLoop, scrollToDomIndex]);

  const handleScroll = useCallback(() => {
    const track = sliderRef.current;
    if (!track || !hasLoop || isJumpingRef.current) return;

    const { scrollLeft, clientWidth } = track;
    if (clientWidth === 0) return;

    const domIndex = Math.round(scrollLeft / clientWidth);
    const isSettled =
      Math.abs(scrollLeft - domIndex * clientWidth) < SETTLE_THRESHOLD_PX;

    if (isSettled && domIndex === 0) {
      jumpFromClone(count, count - 1);
      return;
    }

    if (isSettled && domIndex === count + 1) {
      jumpFromClone(1, 0);
      return;
    }

    const nextIndex = (domIndex - 1 + count) % count;
    setActiveIndex(nextIndex);

    // Restart the autoplay countdown whenever a slide settles, so a manual
    // swipe gets the full interval instead of the leftover time.
    if (isSettled && lastSettledIndexRef.current !== nextIndex) {
      lastSettledIndexRef.current = nextIndex;
      resetTimer();
    }
  }, [count, hasLoop, jumpFromClone, resetTimer]);

  const scrollToSlide = useCallback(
    (realIndex) => {
      scrollToDomIndex(toDomIndex(realIndex), 'smooth');
      resetTimer();
    },
    [resetTimer, scrollToDomIndex, toDomIndex]
  );

  const handlePrev = useCallback(() => {
    scrollByPage(-1);
    resetTimer();
  }, [resetTimer, scrollByPage]);

  const handleNext = useCallback(() => {
    scrollByPage(1);
    resetTimer();
  }, [resetTimer, scrollByPage]);
  const handlePause = useCallback(() => setIsPaused(true), []);
  const handlePlay = useCallback(() => setIsPaused(false), []);

  const isAutoPlaying = autoPlayInterval > 0 && hasLoop && !isPaused;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(handleNext, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isAutoPlaying, autoPlayInterval, handleNext, timerResetKey]);

  // Keep the current slide aligned when the viewport width changes.
  useEffect(() => {
    const handleResize = () => {
      scrollToDomIndex(toDomIndex(activeIndex), 'instant');
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex, scrollToDomIndex, toDomIndex]);

  return {
    activeIndex,
    count,
    extendedSlides,
    handleNext,
    handlePause,
    handlePlay,
    handlePrev,
    handleScroll,
    hasLoop,
    scrollToSlide,
    sliderRef,
  };
}
