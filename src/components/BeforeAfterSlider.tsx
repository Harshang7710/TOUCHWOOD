import { useState } from 'react';
import { MoveHorizontal, Check, ArrowRight } from 'lucide-react';
import { BEFORE_AFTER_PAIRS } from '../data/touchwoodData';

export function BeforeAfterGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);

  const pair = BEFORE_AFTER_PAIRS[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setPosition(50);
  };

  return (
    <section id="before-after" className="section section-obsidian">
      <div className="container">
        <div className="section-header-row reveal">
          <div className="section-header-left">
            <span className="eyebrow">Before &amp; After Gallery</span>
            <h2 className="display-h2">
              Spaces reimagined, <em>millimetre by millimetre.</em>
            </h2>
          </div>
          <p className="lead-copy">
            Drag the divider across each renovation to see how dated footprints
            become calm, bespoke architecture—without compromise.
          </p>
        </div>

        <div className="ba-switcher reveal" role="tablist" aria-label="Before and after transformations">
          {BEFORE_AFTER_PAIRS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`ba-switch-btn ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => handleSelect(idx)}
              id={`ba-tab-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="ba-layout reveal">
          <div className="ba-slider" aria-label={`Comparison slider for ${pair.title}`}>
            <img
              src={pair.afterImage}
              alt={`After: ${pair.title}`}
              className="ba-img"
              draggable={false}
            />

            <div
              className="ba-before-clip"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={pair.beforeImage}
                alt={`Before: ${pair.title}`}
                className="ba-img"
                draggable={false}
              />
            </div>

            <span className="ba-label ba-label-before">Before</span>
            <span className="ba-label ba-label-after">After</span>

            <div className="ba-divider" style={{ left: `${position}%` }}>
              <span className="ba-handle" aria-hidden="true">
                <MoveHorizontal size={20} />
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              className="ba-range-input"
              aria-label="Drag left or right to compare before and after"
              id="before-after-range"
            />
          </div>

          <div className="ba-details">
            <span className="ba-duration">
              {pair.location} · {pair.duration}
            </span>
            <h3>{pair.title}</h3>
            <p>{pair.summary}</p>

            <ul className="ba-changes">
              {pair.changes.map((c) => (
                <li key={c}>
                  <Check size={16} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            <a href="#book-visit" className="btn btn-gold">
              Plan Your Transformation <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
