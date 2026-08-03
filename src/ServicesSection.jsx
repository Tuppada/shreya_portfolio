import React, { useEffect, useRef } from 'react';

const services = [
  {
    number: '01',
    title: ['Frontend Architecture', '& Interfaces'],
    description:
      'Building responsive, accessible interfaces with modern component patterns and clean, product-first design systems.',
    tags: ['React', 'JavaScript', 'HTML & CSS'],
    modifier: 'service-card--one',
    icon: '🎨',
    glyphs: ['🖥️', '✨', '📱'],
    scene: 'ui',
  },
  {
    number: '02',
    title: ['AI/ML Product', 'Experiences'],
    description:
      'Prototyping AI-assisted product experiences, from natural language pipelines to interfaces people actually enjoy using.',
    tags: ['Gemini API', 'Python', 'Product Thinking'],
    modifier: 'service-card--two',
    icon: '🤖',
    glyphs: ['🧠', '⚡', '🔮'],
    scene: 'ai',
  },
  {
    number: '03',
    title: ['Systems &', 'Algorithms'],
    description:
      'Solving problems with strong data structures and algorithms fundamentals, backed by hands-on Java systems work.',
    tags: ['Java', 'SQL', 'DSA'],
    modifier: 'service-card--three',
    icon: '🧩',
    glyphs: ['⚙️', '📊', '🔗'],
    scene: 'sys',
  },
  {
    number: '04',
    title: ['Tools &', 'Collaboration'],
    description:
      'Shipping fast with a modern toolchain, disciplined version control, and cloud-backed data workflows.',
    tags: ['Git & GitHub', 'Supabase', 'MySQL'],
    modifier: 'service-card--four',
    icon: '🚀',
    glyphs: ['🛠️', '☁️', '🤝'],
    scene: 'tools',
  },
];

export default function ServicesSection() {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const bgRef = useRef(null);
  const currentNumRef = useRef(null);
  const progressFillRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const totalCards = services.length;

    function updateCards() {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollHeight = container.offsetHeight - window.innerHeight;
      let progress = scrollHeight > 0 ? -rect.top / scrollHeight : 0;
      progress = Math.max(0, Math.min(1, progress));

      if (bgRef.current) {
        const bgTranslateY = progress * -120;
        bgRef.current.style.transform = `translate(-50%, calc(-50% + ${bgTranslateY}px))`;
      }

      let activeIndex = Math.floor(progress * totalCards);
      if (activeIndex >= totalCards) activeIndex = totalCards - 1;
      if (currentNumRef.current) {
        currentNumRef.current.textContent = `0${activeIndex + 1}`;
      }
      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${progress * 100}%`;
      }

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const cardStart = index / totalCards;
        const cardEnd = (index + 1) / totalCards;
        let cardProgress = (progress - cardStart) / (cardEnd - cardStart);
        cardProgress = Math.max(0, Math.min(1, cardProgress));

        let translateY = 0;
        let rotateZ = 0;
        let scale = 1;
        let opacity = 1;

        if (index === 0) {
          if (progress > cardEnd) {
            translateY = -120;
            rotateZ = -6;
            scale = 0.9;
            opacity = 0;
          } else {
            translateY = cardProgress * -30;
            rotateZ = cardProgress * -2;
            scale = 1 - cardProgress * 0.05;
            opacity = 1 - cardProgress * 0.2;
          }
        } else if (progress < cardStart) {
          translateY = 140 + index * 20;
          rotateZ = 8;
          scale = 0.85;
          opacity = 0;
        } else if (progress >= cardStart && progress <= cardEnd) {
          const localP = (progress - cardStart) / (cardEnd - cardStart);
          translateY = (1 - localP) * 100;
          rotateZ = (1 - localP) * 8;
          scale = 0.85 + localP * 0.15;
          opacity = localP;
        } else {
          translateY = -100 * (progress - cardEnd) * totalCards;
          rotateZ = -5 * (progress - cardEnd) * totalCards;
          scale = 1 - 0.08 * (progress - cardEnd) * totalCards;
          opacity = Math.max(0, 1 - (progress - cardEnd) * totalCards * 1.5);
        }

        card.style.transform = `perspective(1200px) translate3d(0, ${translateY}px, ${(1 - scale) * 180}px) rotateX(${rotateZ * 0.4}deg) rotateY(${rotateZ * 0.6}deg) rotate(${rotateZ}deg) scale(${scale})`;
        card.style.opacity = opacity;
        card.style.zIndex = index + 1;
      });
    }

    const onScroll = () => requestAnimationFrame(updateCards);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateCards();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="services-scroll-container" id="services" ref={containerRef}>
      <div className="services-sticky-stage">
        <div className="services-bg-typography" ref={bgRef} aria-hidden="true">
          <div className="services-bg-line">BUILD / SHIP</div>
          <div className="services-bg-line">THINK &amp; CODE</div>
          <div className="services-bg-line">SHREYA T</div>
        </div>

        <div className="services-edge-label">What I Do</div>

        <div className="services-cards-viewport">
          {services.map((service, index) => (
            <div
              key={service.number}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`service-card ${service.modifier}`}
            >
              <div className="service-card-badges" aria-hidden="true">
                {service.glyphs.map((g, i) => (
                  <span key={i} className={`service-card-badge badge-${i + 1}`}>{g}</span>
                ))}
              </div>

              <div className="service-card-header">
                <div className="service-card-icon" aria-hidden="true">{service.icon}</div>
                {service.title.map((line) => (
                  <h3 key={line} className="service-card-title">
                    {line}
                  </h3>
                ))}
                <p className="service-card-desc">{service.description}</p>
              </div>
              <div className="service-card-footer">
                <div className="service-tag-list">
                  {service.tags.map((tag) => (
                    <span key={tag} className="service-tag-item">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="service-card-number">{service.number}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="services-progress-indicator">
          <div className="services-progress-numbers">
            <span className="services-progress-current" ref={currentNumRef}>
              01
            </span>
            <span className="services-progress-total">/0{services.length}</span>
          </div>
          <div className="services-progress-track">
            <div className="services-progress-fill" ref={progressFillRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
