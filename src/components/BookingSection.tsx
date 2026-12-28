import { useEffect, useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Check,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { InstagramIcon } from './Icons';
import { BRAND, buildWhatsAppUrl } from '../data/touchwoodData';

const ROOM_OPTIONS = [
  'Bespoke Kitchen',
  'Fitted Wardrobes',
  'Walk-in Dressing Room',
  'Media Wall',
  'Home Office',
  'Bespoke Storage',
];

interface BookingSectionProps {
  preselectedRoom: string;
}

export function BookingSection({ preselectedRoom }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [rooms, setRooms] = useState<string[]>(['Bespoke Kitchen']);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preselectedRoom) return;
    const match = ROOM_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedRoom.toLowerCase().slice(0, 6))
    );
    if (match) {
      setRooms((prev) => (prev.includes(match) ? prev : [...prev, match]));
    }
  }, [preselectedRoom]);

  const toggleRoom = (room: string) => {
    setRooms((prev) =>
      prev.includes(room) ? prev.filter((r) => r !== room) : [...prev, room]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number so we can reach you.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const summaryMessage = [
    `Hello ${BRAND.contactPerson}, I would like to book a Free Home Design Visit with Touchwood Kitchens & Bedrooms.`,
    name ? `Name: ${name}` : '',
    phone ? `Phone: ${phone}` : '',
    email ? `Email: ${email}` : '',
    postcode ? `Postcode / Area: ${postcode}` : '',
    rooms.length ? `Interested in: ${rooms.join(', ')}` : '',
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Free Home Design Visit Request — ${name || 'Website Enquiry'}`
  )}&body=${encodeURIComponent(summaryMessage)}`;

  return (
    <section id="book-visit" className="section section-plum">
      <div className="container booking-layout">
        <div className="reveal">
          <span className="eyebrow">Free Home Design Visit</span>
          <h2 className="display-h2">
            Let&rsquo;s craft something <em>extraordinary together.</em>
          </h2>
          <p className="lead-copy" style={{ marginTop: '1.15rem' }}>
            Book a complimentary, no-obligation home visit anywhere in London or
            across the UK. We measure your space, explore materials in your own
            light, and follow up with bespoke 3D designs and a fast, transparent
            quote—often within 24 hours.
          </p>

          <div className="contact-cards">
            <a href={BRAND.phoneHref} className="contact-row">
              <Phone size={18} className="contact-icon" />
              <span>
                <span className="contact-row-label">
                  Call or WhatsApp · {BRAND.contactPerson}
                </span>
                <span className="contact-row-value">{BRAND.phoneDisplay}</span>
              </span>
            </a>

            <a href={BRAND.emailHref} className="contact-row">
              <Mail size={18} className="contact-icon" />
              <span>
                <span className="contact-row-label">Direct Email</span>
                <span className="contact-row-value">{BRAND.email}</span>
              </span>
            </a>

            <div className="contact-row">
              <MapPin size={18} className="contact-icon" />
              <span>
                <span className="contact-row-label">Coverage Area</span>
                <span className="contact-row-value">{BRAND.location}</span>
              </span>
            </div>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <InstagramIcon size={18} className="contact-icon" />
              <span>
                <span className="contact-row-label">Follow Our Craft</span>
                <span className="contact-row-value">{BRAND.instagramHandle}</span>
              </span>
            </a>
          </div>
        </div>

        <div className="booking-form-panel reveal">
          {submitted ? (
            <div className="booking-success">
              <span className="booking-success-icon">
                <Check size={26} />
              </span>
              <h3>Thank you, {name}.</h3>
              <p>
                Your Free Home Design Visit summary is ready. For the fastest
                24-hour response, send it directly to {BRAND.contactPerson} on
                WhatsApp or via email below.
              </p>
              <div
                className="booking-actions"
                style={{ justifyContent: 'center' }}
              >
                <a
                  href={buildWhatsAppUrl(summaryMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold"
                >
                  <MessageCircle size={16} /> Send via WhatsApp Now
                </a>
                <a href={mailtoUrl} className="btn btn-outline-dark">
                  <Mail size={15} /> Open in Email
                </a>
              </div>
              <button
                type="button"
                className="link-arrow"
                style={{ marginTop: '1.75rem' }}
                onClick={() => setSubmitted(false)}
              >
                Edit Request Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3>Request Your Free Visit</h3>
              <p className="booking-form-sub">
                Free design &amp; quote · Zero obligation · 24×7 support
              </p>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="visit-name">Full Name *</label>
                  <input
                    id="visit-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visit-phone">Phone / WhatsApp *</label>
                  <input
                    id="visit-phone"
                    type="tel"
                    placeholder="07xxx xxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visit-email">Email Address</label>
                  <input
                    id="visit-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visit-postcode">Town / Postcode</label>
                  <input
                    id="visit-postcode"
                    type="text"
                    placeholder="e.g. Harrow, HA1"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                  />
                </div>

                <div className="form-field full">
                  <label>Spaces You&rsquo;re Planning</label>
                  <div className="room-chips">
                    {ROOM_OPTIONS.map((room) => (
                      <button
                        key={room}
                        type="button"
                        className={`room-chip ${
                          rooms.includes(room) ? 'selected' : ''
                        }`}
                        onClick={() => toggleRoom(room)}
                      >
                        {room}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-field full">
                  <label htmlFor="visit-notes">Tell Us About Your Vision</label>
                  <textarea
                    id="visit-notes"
                    placeholder="Style preferences, rough room size, or ideal timescale..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              {error && <p className="form-error">{error}</p>}

              <div className="booking-actions">
                <button
                  type="submit"
                  className="btn btn-gold"
                  id="submit-design-visit"
                >
                  Prepare My Booking <ArrowRight size={15} />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BRAND.contactPerson}, I would like to arrange a Free Home Design Visit with Touchwood Kitchens & Bedrooms.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-dark"
                >
                  <MessageCircle size={15} /> Quick WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
