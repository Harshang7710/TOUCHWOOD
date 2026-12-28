import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Box,
  ChevronDown,
  Clock,
  Headphones,
  Maximize2,
  MessageCircle,
  Plus,
  ShieldCheck,
  Star,
  Users,
  Wrench,
} from 'lucide-react';
import {
  BRAND,
  COLLECTIONS,
  DESIGN_PROCESS,
  FAQS,
  MATERIALS,
  PROJECTS,
  REVIEWS,
  buildWhatsAppUrl,
  type CollectionItem,
} from './data/touchwoodData';
import { Navbar } from './components/Navbar';
import { BeforeAfterGallery } from './components/BeforeAfterSlider';
import { BookingSection } from './components/BookingSection';
import { CollectionModal, ProjectLightbox } from './components/Modals';
import { InstagramIcon } from './components/Icons';

const PROJECT_FILTERS = ['All', 'Kitchens', 'Bedrooms', 'Living & Study'] as const;
type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export function App() {
  const [selectedCollection, setSelectedCollection] =
    useState<CollectionItem | null>(null);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [preselectedRoom, setPreselectedRoom] = useState('');

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.03, rootMargin: '0px 0px 80px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projectFilter]);

  const handleBookTopic = (topic: string) => {
    setPreselectedRoom(topic);
    const el = document.getElementById('book-visit');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const featuredCollection = COLLECTIONS[0];
  const secondaryCollections = COLLECTIONS.slice(1);

  return (
    <div id="top">
      <Navbar />

      <main>
        {/* 1. FULL-SCREEN LUXURY KITCHEN HERO */}
        <section className="hero" aria-label="Touchwood hero">
          <div className="hero-media" aria-hidden="true">
            {BRAND.heroVideoUrl ? (
              <video
                className="hero-media-video"
                src={BRAND.heroVideoUrl}
                poster="./images/hero-kitchen.jpg"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <img
                src="./images/hero-kitchen.jpg"
                alt=""
                className="hero-media-img"
              />
            )}
          </div>
          <div className="hero-scrim" aria-hidden="true" />

          <div className="container hero-content-wrap">
            <div className="hero-content">
              <div className="hero-brand-kicker">
                <img
                  src="./images/touchwood-mark.png"
                  alt="TW monogram"
                  className="hero-mark"
                />
                <div className="hero-brand-names">
                  <strong>{BRAND.name}</strong>
                  <span>{BRAND.subtitle}</span>
                </div>
              </div>

              <h1 className="hero-title">
                Bespoke Interiors.
                <br />
                <em>Timeless Elegance.</em>
              </h1>

              <p className="hero-description">
                Beautifully designed kitchens, bedrooms and bespoke furniture,
                individually crafted around your home, your lifestyle and your
                vision.
              </p>

              <div className="hero-actions">
                <a href="#collections" className="btn btn-gold">
                  Explore Our Collections <ArrowRight size={15} />
                </a>
                <a href="#book-visit" className="btn btn-outline-light">
                  Book a Free Design Visit
                </a>
              </div>
            </div>
          </div>

          <div className="hero-bottom-bar">
            <div className="container hero-bottom-inner">
              <span className="hero-motto">{BRAND.tagline}</span>
              <div className="hero-location-scroll">
                <span>{BRAND.location}</span>
                <a href="#collections" className="hero-scroll-btn">
                  Scroll <ChevronDown size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST BAR — BRAND PROMISES */}
        <section className="trust-bar" aria-label="Touchwood promises">
          <div className="trust-grid">
            <div className="trust-item">
              <Award size={20} className="trust-icon" />
              <span className="trust-label">9+ Years</span>
              <span className="trust-sub">Experience</span>
            </div>
            <div className="trust-item">
              <Box size={20} className="trust-icon" />
              <span className="trust-label">3D Design</span>
              <span className="trust-sub">To Reality</span>
            </div>
            <div className="trust-item">
              <ShieldCheck size={20} className="trust-icon" />
              <span className="trust-label">12-Year</span>
              <span className="trust-sub">Mechanism Guarantee</span>
            </div>
            <div className="trust-item">
              <Clock size={20} className="trust-icon" />
              <span className="trust-label">24 Hours</span>
              <span className="trust-sub">Free Home Visit</span>
            </div>
            <div className="trust-item">
              <Headphones size={20} className="trust-icon" />
              <span className="trust-label">24×7 Support</span>
              <span className="trust-sub">Customer Care</span>
            </div>
            <div className="trust-item">
              <Users size={20} className="trust-icon" />
              <span className="trust-label">Expert Team</span>
              <span className="trust-sub">Design · Supply · Fit</span>
            </div>
          </div>
        </section>

        {/* 2–7. SIGNATURE COLLECTIONS (KITCHENS, WARDROBES, DRESSING ROOMS, MEDIA WALLS, OFFICES, STORAGE) */}
        <section id="collections" className="section section-ivory">
          <div className="container">
            <div className="section-header-row reveal">
              <div className="section-header-left">
                <span className="eyebrow">Signature Collections</span>
                <h2 className="display-h2">
                  Crafted joinery for <em>every room of the home.</em>
                </h2>
              </div>
              <p className="lead-copy">
                From culinary islands to tranquil wardrobes, media walls, and
                hidden understair joinery—every piece is designed, supplied, and
                installed around your exact architecture.
              </p>
            </div>

            {/* Featured Spread: 01 Bespoke Kitchens */}
            <article className="collections-featured reveal">
              <div
                className="collection-media-frame collection-featured-media"
                onClick={() => setSelectedCollection(featuredCollection)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setSelectedCollection(featuredCollection);
                }}
              >
                <img
                  src={featuredCollection.image}
                  alt={featuredCollection.title}
                />
              </div>

              <div className="collection-featured-body">
                <span className="collection-index">
                  {featuredCollection.index} — {featuredCollection.eyebrow}
                </span>
                <h3>{featuredCollection.title}</h3>
                <p>{featuredCollection.shortDesc}</p>

                <ul className="collection-highlights-mini">
                  {featuredCollection.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => setSelectedCollection(featuredCollection)}
                  id="explore-kitchens-btn"
                >
                  Explore Kitchen Details <ArrowUpRight size={15} />
                </button>
              </div>
            </article>

            {/* Asymmetric Editorial Grid: 02 – 06 */}
            <div className="collections-grid">
              {secondaryCollections.map((item, idx) => {
                const spanClass =
                  idx === 0
                    ? 'span-7'
                    : idx === 1
                      ? 'span-5'
                      : 'span-4';
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`collection-card ${spanClass} reveal`}
                    onClick={() => setSelectedCollection(item)}
                    id={`collection-card-${item.id}`}
                  >
                    <div className="collection-media-frame collection-card-media">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="collection-card-meta">
                      <h3>{item.title}</h3>
                      <span className="collection-index">{item.index}</span>
                    </div>
                    <p>{item.shortDesc}</p>
                    <span className="link-arrow">
                      View Collection <ArrowRight size={14} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* MATERIALS & FINISH PALETTE */}
        <section
          className="section section-ivory-soft materials-section"
          aria-label="Signature materials and finishes"
        >
          <div className="container">
            <div className="reveal">
              <span className="eyebrow">Materials &amp; Finishes</span>
              <h2 className="display-h2" style={{ fontSize: 'clamp(1.9rem, 3.3vw, 2.9rem)' }}>
                Tactile surfaces chosen to <em>age gracefully.</em>
              </h2>
            </div>

            <div className="materials-grid reveal">
              {MATERIALS.map((mat) => (
                <div key={mat.id} className="material-card">
                  <div
                    className="material-swatch"
                    style={{ background: mat.swatchStyle }}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="material-cat">{mat.category}</span>
                    <div className="material-name">{mat.name}</div>
                    <p className="material-note">{mat.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. OUR COMPLETED PROJECTS (REAL BUILD + SHOWCASE PORTFOLIO) */}
        <section id="projects" className="section section-ivory">
          <div className="container">
            <div className="section-header-row reveal">
              <div className="section-header-left">
                <span className="eyebrow">Our Completed Projects</span>
                <h2 className="display-h2">
                  Signature spaces across <em>London &amp; the UK.</em>
                </h2>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Filter projects">
                {PROJECT_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === filter}
                    className={`filter-tab ${
                      projectFilter === filter ? 'active' : ''
                    }`}
                    onClick={() => {
                      setProjectFilter(filter);
                      setLightboxIndex(null);
                    }}
                    id={`filter-${filter.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-card reveal is-visible"
                  onClick={() => setLightboxIndex(idx)}
                >
                  <div className="project-card-media">
                    <img src={project.image} alt={project.title} />
                    {project.realBuild && (
                      <span className="project-real-tag">Completed Build</span>
                    )}
                    <div className="project-overlay-hint" aria-hidden="true">
                      <Maximize2 size={18} />
                    </div>
                  </div>
                  <div className="project-meta-line">
                    <span>{project.category}</span>
                    <span>{project.location}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <span className="project-spec">{project.spec}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 9. BEFORE & AFTER GALLERY */}
        <BeforeAfterGallery />

        {/* 11. OUR DESIGN PROCESS */}
        <section id="process" className="section section-ivory">
          <div className="container">
            <div className="section-header-row reveal">
              <div className="section-header-left">
                <span className="eyebrow">Our Design Process</span>
                <h2 className="display-h2">
                  Design. Supply. <em>Installation.</em>
                </h2>
              </div>
              <p className="lead-copy">
                A calm, guided four-stage journey managed personally from first
                measurement to spotless handover.
              </p>
            </div>

            <div className="process-grid reveal">
              {DESIGN_PROCESS.map((stage) => (
                <article key={stage.step} className="process-step">
                  <span className="process-num">{stage.step}</span>
                  <span className="process-timing">{stage.timing}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 12. 12-YEAR MECHANISM GUARANTEE */}
        <section id="guarantee" className="section section-obsidian">
          <div className="container guarantee-layout">
            <div className="guarantee-visual reveal">
              <div className="guarantee-img-frame">
                <img
                  src="./images/craftsmanship-detail.jpg"
                  alt="Smoked walnut dovetail drawer joinery and brushed brass channel"
                />
              </div>
              <div className="guarantee-seal" aria-label="12-Year Mechanism Guarantee">
                <span className="guarantee-seal-num">12</span>
                <span className="guarantee-seal-label">
                  Year Mechanism
                  <br />
                  Guarantee
                </span>
              </div>
            </div>

            <div className="reveal">
              <span className="eyebrow">Engineered to Last</span>
              <h2 className="display-h2">
                Our 12-Year <em>Mechanism Guarantee.</em>
              </h2>
              <p className="lead-copy" style={{ marginTop: '1.15rem' }}>
                Beauty catches the eye on day one; precision hardware makes a
                room effortless in year twelve. Every hinge, runner, lift
                system, and pull-out frame we install is selected for silent,
                decades-long performance.
              </p>

              <div className="guarantee-pillars">
                <div className="guarantee-pillar">
                  <ShieldCheck size={20} />
                  <div>
                    <h4>Soft-Close Hinges &amp; Runners</h4>
                    <p>
                      Heavy-duty European steel mechanisms rated for thousands
                      of silent daily cycles.
                    </p>
                  </div>
                </div>

                <div className="guarantee-pillar">
                  <Wrench size={20} />
                  <div>
                    <h4>Pull-Outs &amp; Wardrobe Lifts</h4>
                    <p>
                      Larder frames, corner carousels, and hanging lifts backed
                      for 12 years.
                    </p>
                  </div>
                </div>

                <div className="guarantee-pillar">
                  <Box size={20} />
                  <div>
                    <h4>3D Precision Fit</h4>
                    <p>
                      Exact digital tolerances ensure clean shadow gaps and
                      aligned doors everywhere.
                    </p>
                  </div>
                </div>

                <div className="guarantee-pillar">
                  <Headphones size={20} />
                  <div>
                    <h4>24×7 Aftercare Support</h4>
                    <p>
                      Direct contact with {BRAND.contactPerson} and our fitting
                      team long after completion.
                    </p>
                  </div>
                </div>
              </div>

              <a href="#book-visit" className="btn btn-gold">
                Book a Free Design Visit <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* 10. CUSTOMER REVIEWS */}
        <section id="reviews" className="section section-ivory-soft">
          <div className="container">
            <div className="section-header-row reveal">
              <div className="section-header-left">
                <span className="eyebrow">Customer Reviews</span>
                <h2 className="display-h2">
                  Words from the homes <em>we&rsquo;ve transformed.</em>
                </h2>
              </div>
              <p className="lead-copy">
                Most of our commissions arrive through word of mouth—built on
                honest timelines, tidy installations, and lasting finish quality.
              </p>
            </div>

            <div className="reviews-grid reveal">
              {REVIEWS.map((review) => (
                <article key={review.id} className="review-card">
                  <div>
                    <div className="review-stars" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" stroke="none" />
                      ))}
                    </div>
                    <blockquote className="review-quote">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="review-footer">
                    <span className="review-author">{review.author}</span>
                    <span className="review-meta">
                      {review.project} · {review.location}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <p className="reviews-footnote">
              * Representative placeholder testimonials shown for preview — swap
              directly with verified client quotes in{' '}
              <code>src/data/touchwoodData.ts</code>.
            </p>
          </div>
        </section>

        {/* 13. FREE HOME DESIGN VISIT + BOOKING FORM */}
        <BookingSection preselectedRoom={preselectedRoom} />

        {/* FAQ ACCORDION */}
        <section className="section section-ivory" aria-label="Frequently asked questions">
          <div className="container">
            <div
              className="section-header-left reveal"
              style={{ marginInline: 'auto', textAlign: 'center', marginBottom: '2.5rem' }}
            >
              <span className="eyebrow">Questions Answered</span>
              <h2 className="display-h2">
                Planning your <em>bespoke project.</em>
              </h2>
            </div>

            <div className="faq-wrap reveal">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`faq-item ${isOpen ? 'open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <Plus size={20} className="faq-icon" />
                    </button>
                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <img
                src="./images/touchwood-lockup.png"
                alt="Touchwood — Touching Every Corner"
                className="footer-lockup"
              />
              <p className="footer-brand-copy">
                Bespoke kitchens, fitted wardrobes, walk-in dressing rooms,
                media walls, home offices, and custom storage crafted across
                London and the UK.
              </p>
              <span className="footer-perfection">{BRAND.subTagline}</span>
            </div>

            <div className="footer-col">
              <h4>Collections</h4>
              <ul>
                {COLLECTIONS.map((col) => (
                  <li key={col.id}>
                    <a
                      href="#collections"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedCollection(col);
                      }}
                    >
                      {col.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="#projects">Completed Projects</a></li>
                <li><a href="#before-after">Before &amp; After Gallery</a></li>
                <li><a href="#process">Our Design Process</a></li>
                <li><a href="#guarantee">12-Year Guarantee</a></li>
                <li><a href="#reviews">Customer Reviews</a></li>
                <li><a href="#book-visit">Free Home Design Visit</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Direct Contact</h4>
              <ul>
                <li>{BRAND.contactPerson}</li>
                <li>
                  <a href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a>
                </li>
                <li>
                  <a href={BRAND.emailHref}>{BRAND.email}</a>
                </li>
                <li>{BRAND.location}</li>
                <li style={{ marginTop: '0.45rem' }}>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      color: 'var(--gold-bright)',
                    }}
                  >
                    <InstagramIcon size={15} /> {BRAND.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {BRAND.name} {BRAND.subtitle}. All
              rights reserved.
            </span>
            <span>{BRAND.tagline}</span>
          </div>
        </div>
      </footer>

      {/* 14. FLOATING WHATSAPP ENQUIRY BUTTON */}
      <a
        href={buildWhatsAppUrl(
          `Hello ${BRAND.contactPerson}, I would like to enquire about a bespoke project with Touchwood Kitchens & Bedrooms.`
        )}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="WhatsApp Enquiry"
        id="whatsapp-float-btn"
      >
        <MessageCircle size={20} />
        <span className="whatsapp-float-label">WhatsApp Enquiry</span>
      </a>

      {/* Interactive Modals */}
      <CollectionModal
        collection={selectedCollection}
        onClose={() => setSelectedCollection(null)}
        onBookTopic={handleBookTopic}
      />

      <ProjectLightbox
        projects={filteredProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        onBookTopic={handleBookTopic}
      />
    </div>
  );
}

export default App;
