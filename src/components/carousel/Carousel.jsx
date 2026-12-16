import './Carousel.css';
import useCarousel from './useCarousel';

export default function Carousel({ slides = [], autoPlayInterval = 0 }) {
  const {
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
  } = useCarousel(slides, autoPlayInterval);

  if (count === 0) return null;

  return (
    <div
      className="carousel"
      role="region"
      aria-label="Hero Carousel"
      onMouseEnter={handlePause}
      onMouseLeave={handlePlay}
      onFocus={handlePause}
      onBlur={handlePlay}
    >
      {/* Scrollable Track */}
      <div className="carousel__track" ref={sliderRef} onScroll={handleScroll}>
        {extendedSlides.map((slide, domIndex) => {
          const isClone = hasLoop && (domIndex === 0 || domIndex === count + 1);
          const realIndex = hasLoop ? (domIndex - 1 + count) % count : domIndex;

          return (
            <div
              key={isClone ? `clone-${domIndex}` : slide.key || domIndex}
              className="carousel__slide"
              aria-hidden={isClone || activeIndex !== realIndex}
            >
              {slide}
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows & Dots */}
      {hasLoop && (
        <>
          <button
            type="button"
            className="carousel__btn carousel__btn--prev"
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            ❮
          </button>
          <button
            type="button"
            className="carousel__btn carousel__btn--next"
            onClick={handleNext}
            aria-label="Next slide"
          >
            ❯
          </button>

          <div className="carousel__dots">
            {slides.map((_, index) => (
              <button
                type="button"
                key={index}
                tabIndex={-1}
                className={`carousel__dot ${
                  activeIndex === index ? 'carousel__dot--active' : ''
                }`}
                onClick={() => scrollToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
