const CategoryShowcase = () => {
  return (
    <section className="section section-soft animate-on-scroll">
      <div className="container">

        {/* Header */}
        <div style={{ marginBottom: '44px' }}>
          <div className="section-accent">
            <div className="section-accent-line"></div>
            <span className="section-accent-label">Featured Picks</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(1.9rem, 4vw, 2.7rem)',
            color: 'var(--text-main)',
            marginBottom: '12px',
            letterSpacing: '0.01em',
          }}>
            Start with these collections
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Bestsellers, new arrivals, and recommended picks — browse each category below.
          </p>
        </div>

        {/* Grid */}
        <div className="collections-grid">

          {/* Left large — Bestsellers */}
          <div className="img-wrap card-bestsellers" style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden', cursor: 'pointer' }}>
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=900&fit=crop&crop=top"
              alt="Bestsellers"
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '55%',
              background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)',
              borderRadius: '0 0 18px 18px', pointerEvents: 'none',
            }} />
            <div style={{ position: 'absolute', bottom: '28px', left: '28px', color: '#fff' }}>
              <h3 style={{ fontSize: '2.2rem', marginBottom: '8px', fontFamily: '"Playfair Display", serif' }}>Bestsellers</h3>
              <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 600 }}>
                Shop The Edit →
              </span>
            </div>
          </div>

          {/* Top right — New Arrivals */}
          <div className="img-wrap card-new-arrivals" style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden', cursor: 'pointer' }}>
            <img
              src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=700&h=500&fit=crop&crop=top"
              alt="New Arrivals"
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%',
              background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
              borderRadius: '0 0 18px 18px', pointerEvents: 'none',
            }} />
            <div style={{ position: 'absolute', bottom: '22px', left: '22px', color: '#fff' }}>
              <h3 style={{ fontSize: '1.7rem', marginBottom: '6px', fontFamily: '"Playfair Display", serif' }}>New Arrivals</h3>
              <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 600 }}>
                View Collection →
              </span>
            </div>
          </div>

          {/* Bottom right — Recommended */}
          <div className="img-wrap card-recommended" style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden', cursor: 'pointer' }}>
            <img
              src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=700&h=500&fit=crop&crop=top"
              alt="Recommended"
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%',
              background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
              borderRadius: '0 0 18px 18px', pointerEvents: 'none',
            }} />
            <div style={{ position: 'absolute', bottom: '22px', left: '22px', color: '#fff' }}>
              <h3 style={{ fontSize: '1.7rem', marginBottom: '6px', fontFamily: '"Playfair Display", serif' }}>Recommended</h3>
              <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 600 }}>
                Shop Now →
              </span>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .collections-grid {
          display: grid;
          gap: 18px;
          height: 580px;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
        }
        .card-bestsellers  { grid-column: 1 / 2; grid-row: 1 / 3; }
        .card-new-arrivals { grid-column: 2 / 3; grid-row: 1 / 2; }
        .card-recommended  { grid-column: 2 / 3; grid-row: 2 / 3; }

        @media (max-width: 768px) {
          .collections-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
            height: auto;
          }
          .card-bestsellers,
          .card-new-arrivals,
          .card-recommended {
            grid-column: 1 / 2;
            grid-row: auto;
            min-height: 280px;
          }
        }
      `}</style>
    </section>
  );
};

export default CategoryShowcase;
