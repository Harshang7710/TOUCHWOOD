import { useEffect } from 'react';
import {
  X,
  Check,
  MessageCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  type CollectionItem,
  type ProjectItem,
  buildWhatsAppUrl,
} from '../data/touchwoodData';

interface CollectionModalProps {
  collection: CollectionItem | null;
  onClose: () => void;
  onBookTopic: (topic: string) => void;
}

export function CollectionModal({
  collection,
  onClose,
  onBookTopic,
}: CollectionModalProps) {
  useEffect(() => {
    if (!collection) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [collection, onClose]);

  if (!collection) return null;

  const waUrl = buildWhatsAppUrl(
    `Hello Miheer, I would like to enquire about ${collection.title} from Touchwood Kitchens & Bedrooms.`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={collection.title}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="modal-media">
          <img src={collection.image} alt={collection.title} />
        </div>

        <div className="modal-body">
          <div>
            <span className="eyebrow">
              {collection.index} · {collection.eyebrow}
            </span>
            <h3>{collection.title}</h3>
            <p>{collection.fullDesc}</p>

            <ul className="modal-list">
              {collection.highlights.map((item) => (
                <li key={item}>
                  <Check size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="modal-timeline">
              Typical timeline: {collection.timeline}
            </p>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => {
                onBookTopic(collection.title);
                onClose();
              }}
            >
              Book a Free Design Visit <ArrowRight size={15} />
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-dark"
            >
              <MessageCircle size={15} /> Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectLightboxProps {
  projects: ProjectItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onBookTopic: (topic: string) => void;
}

export function ProjectLightbox({
  projects,
  activeIndex,
  onClose,
  onNavigate,
  onBookTopic,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % projects.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, onClose, onNavigate, projects.length]);

  if (activeIndex === null) return null;
  const project = projects[activeIndex];

  const waUrl = buildWhatsAppUrl(
    `Hello Miheer, I saw "${project.title}" (${project.category}) on your website and would love to discuss a similar project.`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          <X size={18} />
        </button>

        <div className="modal-media">
          <img src={project.image} alt={project.title} />
          {projects.length > 1 && (
            <>
              <button
                type="button"
                className="modal-nav-btn modal-nav-prev"
                onClick={() =>
                  onNavigate((activeIndex - 1 + projects.length) % projects.length)
                }
                aria-label="Previous project"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="modal-nav-btn modal-nav-next"
                onClick={() => onNavigate((activeIndex + 1) % projects.length)}
                aria-label="Next project"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        <div className="modal-body">
          <div>
            <span className="eyebrow">
              {project.category} · {project.location}
            </span>
            <h3>{project.title}</h3>
            {project.realBuild && (
              <p
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-dark)',
                  fontWeight: 600,
                  marginBottom: '0.8rem',
                }}
              >
                Completed Touchwood Build
              </p>
            )}
            <p>{project.description}</p>
            <p
              style={{
                marginTop: '1.2rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--line-light)',
                fontSize: '0.82rem',
                color: 'var(--ink-dark)',
                fontWeight: 500,
              }}
            >
              Specification: {project.spec}
            </p>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => {
                onBookTopic(project.category);
                onClose();
              }}
            >
              Commission a Similar Space <ArrowRight size={15} />
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-dark"
            >
              <MessageCircle size={15} /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
