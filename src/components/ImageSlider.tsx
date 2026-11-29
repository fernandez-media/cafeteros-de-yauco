import { useRef, useEffect, useCallback, useState } from 'react';

const sliderImages = [
  { src: `${import.meta.env.BASE_URL}assets/slider/axel-grita.webp`, alt: 'Axel Meléndez celebrando intensamente' },
  { src: `${import.meta.env.BASE_URL}assets/slider/comentaristas.webp`, alt: 'Comentaristas Cafeteros' },
  { src: `${import.meta.env.BASE_URL}assets/slider/jugador-servicio.webp`, alt: 'Jugador preparando servicio' },
  { src: `${import.meta.env.BASE_URL}assets/slider/axel-celebra.webp`, alt: 'Axel Meléndez celebrando' },
  { src: `${import.meta.env.BASE_URL}assets/slider/fanaticos.webp`, alt: 'Fanáticos en el coliseo' },
  { src: `${import.meta.env.BASE_URL}assets/slider/coaching-staff.webp`, alt: 'Coaching staff planificando' },
  { src: `${import.meta.env.BASE_URL}assets/slider/equipo-celebra.webp`, alt: 'Equipo celebrando victoria' },
  { src: `${import.meta.env.BASE_URL}assets/slider/fans-courtside.webp`, alt: 'Fanáticos en primera fila' },
  { src: `${import.meta.env.BASE_URL}assets/slider/cheerleader.webp`, alt: 'Cheerleader con pompones' },
  { src: `${import.meta.env.BASE_URL}assets/slider/arnel-celebra.webp`, alt: 'Arnel Cabrera celebrando' },
  { src: `${import.meta.env.BASE_URL}assets/slider/banda.webp`, alt: 'Banda escolar en el coliseo' },
  { src: `${import.meta.env.BASE_URL}assets/slider/diego-celebra.webp`, alt: 'Diego Negrón celebrando' },
];

const allImages = [...sliderImages, ...sliderImages, ...sliderImages];

const ImageSlider = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const ITEM_WIDTH = isDesktop ? 480 : 220;
  const ITEM_HEIGHT = isDesktop ? 340 : 160;
  const ITEM_GAP = isDesktop ? 20 : 12;
  const ITEM_TOTAL = ITEM_WIDTH + ITEM_GAP;
  const SET_WIDTH = sliderImages.length * ITEM_TOTAL;

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const isVisible = useRef(true);
  const scrollAccum = useRef(0);

  const autoScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container || isDragging.current || !isVisible.current) {
      animationRef.current = requestAnimationFrame(autoScroll);
      return;
    }

    scrollAccum.current += 1.1;
    if (scrollAccum.current >= 1) {
      const step = Math.floor(scrollAccum.current);
      container.scrollLeft += step;
      scrollAccum.current -= step;
    }

    if (container.scrollLeft >= SET_WIDTH * 2) {
      container.scrollLeft -= SET_WIDTH;
    }
    if (container.scrollLeft <= 0) {
      container.scrollLeft += SET_WIDTH;
    }

    animationRef.current = requestAnimationFrame(autoScroll);
  }, [SET_WIDTH]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.scrollLeft = SET_WIDTH;
    animationRef.current = requestAnimationFrame(autoScroll);

    const observer = new IntersectionObserver(
      ([entry]) => { isVisible.current = entry.isIntersecting; },
      { threshold: 0.1 }
    );
    observer.observe(container);

    return () => {
      cancelAnimationFrame(animationRef.current);
      observer.disconnect();
    };
  }, [autoScroll, SET_WIDTH]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX;
    scrollStart.current = containerRef.current?.scrollLeft ?? 0;
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    e.preventDefault();
    const dx = e.pageX - startX.current;
    containerRef.current.scrollLeft = scrollStart.current - dx;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grab';
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    startX.current = e.touches[0].pageX;
    scrollStart.current = containerRef.current?.scrollLeft ?? 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    const dx = e.touches[0].pageX - startX.current;
    containerRef.current.scrollLeft = scrollStart.current - dx;
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Galería de fotos de los Cafeteros"
      className="slider-container scrollbar-hidden w-full overflow-x-auto cursor-grab select-none"
      style={{
        display: 'flex',
        gap: `${ITEM_GAP}px`,
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {allImages.map((img, index) => (
        <div
          key={index}
          className="flex-shrink-0 rounded-[10px] overflow-hidden"
          style={{
            width: `${ITEM_WIDTH}px`,
            height: `${ITEM_HEIGHT}px`,
          }}
        >
          <img
            src={img.src}
            alt={img.alt}
            loading={index < sliderImages.length ? 'eager' : 'lazy'}
            draggable={false}
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>
      ))}
    </div>
  );
};

export default ImageSlider;
