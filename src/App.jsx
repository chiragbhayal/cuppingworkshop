import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE, WORKSHOP, WORKSHOP_DATES, FACULTY, GALLERY, TESTIMONIALS, PROBLEMS, CUPS, OUTCOMES, AUDIENCE, SCHEDULE, INCLUDES, COMBOS, FAQS } from './data.js';
import { getUpcomingBatches } from './workshop-dates.js';
import { useReveal, useOffer, seatLine, formatINR, formatDate, waLink, pad, Faq, Logo, Icon, MobileBar, TopBar, bookable } from './shared.jsx';
import RegisterModal from './RegisterModal.jsx';
import SiteFooter from './SiteFooter.jsx';
import CertificateCarousel from './CertificateCarousel.jsx';
import WorkshopGallery from './WorkshopGallery.jsx';

/* CUPPING — "wellness retreat".
   Light, airy and premium, in the same calm family as the Nutrition and Peptide pages but its own look:
   Fraunces (light editorial serif with italic accents) + Manrope, a soft photo collage hero with
   frosted chips, a centred editorial statement, the cup line as product cards, big light-serif
   numbered outcomes, a soft timeline and a ticket price card. Brand colours unchanged. */

const toMin = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const fmt12 = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${pad(m)}`;
};
const ampm = (t) => (Number(t.split(':')[0]) < 12 ? 'AM' : 'PM');
const KIND_LABEL = { theory: 'Theory', practical: 'Hands-on', break: 'Break' };
const hrs = (x) => (toMin(x.end) - toMin(x.start)) / 60;
const HANDS_ON = SCHEDULE.filter((x) => x.kind === 'practical').reduce((a, x) => a + hrs(x), 0);
const AUD_ICONS = ['users', 'spark', 'book', 'shield'];

/** Distinct illustrations for the four techniques in the workshop overview. */
function CupArt({ id }) {
  const glass = 'M78 150 C78 92 96 64 120 64 C144 64 162 92 162 150 Z';
  const bamboo = id === 'bamboo';
  return (
    <svg viewBox="20 6 200 184" className={'cup-art art-' + id} aria-hidden="true">
      <defs>
        <linearGradient id={'skin-' + id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3c9a6" />
          <stop offset="1" stopColor="#e2a982" />
        </linearGradient>
        <linearGradient id={'glass-' + id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".6" stopColor="#eaf3d2" stopOpacity=".55" />
          <stop offset="1" stopColor="#c9df8c" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={'bamboo-' + id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a88844" />
          <stop offset=".5" stopColor="#e1cf91" />
          <stop offset="1" stopColor="#baa15a" />
        </linearGradient>
      </defs>
      <path d="M0 150 Q60 142 120 150 T240 150 V190 H0 Z" fill={`url(#skin-${id})`} />
      <g className="cup-move">
        <path className="cup-bulge" d="M92 150 Q120 112 148 150 Z" fill="#dc9c78" />
        <g className="cup-body">
          <path d={bamboo ? 'M82 150 L88 66 Q120 56 152 66 L158 150 Z' : glass} fill={`url(#${bamboo ? 'bamboo' : 'glass'}-${id})`} stroke={bamboo ? '#9a7e3d' : '#7f9f2b'} strokeWidth="2.5" />
          {!bamboo && <path d="M96 140 C96 104 104 84 116 76" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".9" />}
          {bamboo && <path d="M100 72 L97 141 M119 69 V143 M140 72 L144 141 M86 86 Q120 92 154 86" fill="none" stroke="#9a7e3d" strokeWidth="2" opacity=".55" />}
          {id === 'wet' && <path d="M120 101 C118 108 109 116 109 122 A11 11 0 0 0 131 122 C131 116 122 108 120 101Z" fill="#b97666" opacity=".8" />}
          {id === 'needle' && <g stroke="#68746a" strokeLinecap="round"><path d="M124 143 L120 88" strokeWidth="2" /><path d="M120 88 L117 65" strokeWidth="4" /><path d="M114 68 L120 67 M115 74 L121 73 M116 80 L122 79" strokeWidth="1.5" /></g>}
          <rect x="72" y="146" width="96" height="9" rx="4.5" fill="#cfe39a" stroke="#7f9f2b" strokeWidth="2" />
          {id === 'dry' && <rect x="112" y="46" width="16" height="20" rx="4" fill="#99c229" stroke="#4b6807" strokeWidth="2" />}
        </g>
      </g>
    </svg>
  );
}

/* ── Premium layer helpers (styles in luxe.css) ───────────── */

/** Cards marked [data-spot] get a soft lime spotlight + glowing edge that follows the pointer. */
function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest && e.target.closest('[data-spot]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}

/** Counts a number up from 0 the first time it scrolls into view. */
function CountUp({ to, ms = 1300 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / ms);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, ms]);
  return <span ref={ref}>{n}</span>;
}

/** Gentle 3D tilt for the hero photo, following the pointer. */
const tilt = {
  onPointerMove: (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
    el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 7}deg`);
  },
  onPointerLeave: (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  },
};

const MARQUEE = [...CUPS.map((c) => c.name), 'PNF stretching', 'Foam rolling', 'Recovery protocol', 'Client safety'];

export default function App() {
  useReveal();
  useSpotlight();
  const offer = useOffer();
  const [open, setOpen] = useState(false);
  const [pkg, setPkg] = useState('single');
  const [initialBatch, setInitialBatch] = useState(null);
  // register() opens the single workshop; register('all-4' | 'cupping-peptide' | 'group') preselects a package.
  const register = useCallback((p, batchDate) => {
    setPkg(typeof p === 'string' ? p : 'single');
    setInitialBatch(batchDate || null);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const cta = !offer.batch ? 'Check workshop dates' : offer.soldOut ? 'Join the waitlist' : 'Reserve my seat';

  const facts = [
    ['calendar', 'Date', offer.batch ? formatDate(offer.batch.date, { weekday: 'short', day: 'numeric', month: 'short' }) : offer.dateLabel],
    ['clock', 'Time', WORKSHOP.timeLabel],
    ['spark', 'Duration', `${WORKSHOP.hours} hrs · hands-on`],
    ['pin', 'Venue', SITE.address],
  ];

  return (
    <>
      <TopBar offer={offer} onReserve={register} />
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="brand" aria-label="FGIIT Fitness Academy home">
            <Logo size={36} />
            <span>
              <b>FGIIT</b>
              <small>Recovery Workshop</small>
            </span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#cups">The cups</a>
            <a href="#learn">What you learn</a>
            <a href="#day">The day</a>
            <a href="#workshops">Workshops</a>
            <a href="#certificate">Certificate</a>
            <a href="#price">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <button className="btn btn-sm" onClick={register}>
            {offer.batch ? `Reserve · ${formatINR(offer.price)}` : 'Check dates'}
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO — light retreat with a photo collage */}
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-glow hg-2" aria-hidden="true" />
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-reveal>
                <i aria-hidden="true" /> Cupping Therapy &amp; Recovery Stretching
              </p>
              <h1 data-reveal style={{ '--d': 1 }}>
                MASTER THE ART
                <em>OF RECOVERY.</em>
              </h1>
              <p className="lead" data-reveal style={{ '--d': 2 }}>
                One full day of hands-on cupping and recovery stretching. Walk out with a calm, confident recovery session you can run for clients the very next morning.
              </p>
              <div className="cta-row" data-reveal style={{ '--d': 3 }}>
                <button className="btn" onClick={register}>
                  {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                </button>
                <a className="btn btn-soft" href={waLink()} target="_blank" rel="noreferrer">
                  <Icon name="chat" /> Ask on WhatsApp
                </a>
              </div>
              <ul className="hero-stats" data-reveal style={{ '--d': 4 }}>
                <li>
                  <b>
                    <CountUp to={WORKSHOP.hours} />
                  </b>
                  <span>hours, hands-on</span>
                </li>
                <li>
                  <b>
                    <CountUp to={CUPS.length} />
                  </b>
                  <span>cup techniques</span>
                </li>
                <li>
                  <b>
                    <CountUp to={WORKSHOP.seatsTotal} />
                  </b>
                  <span>seats only</span>
                </li>
              </ul>
            </div>

            <div className="collage" data-reveal style={{ '--d': 2 }} {...tilt}>
              <div className="col-main">
                <img src="./poster.jpeg" alt="Trainer placing cupping cups on an athlete's back" width="1034" height="1280" fetchPriority="high" />
              </div>
              {offer.early && (
                <div className="glass-chip gc-1">
                  <small>Early bird</small>
                  <b>{formatINR(offer.price)}</b>
                  <s>{formatINR(offer.full)}</s>
                </div>
              )}
            </div>
          </div>

          <div className="wrap">
            <ul className="facts" data-reveal style={{ '--d': 3 }} aria-label="Key facts">
              {facts.map(([ico, label, value]) => (
                <li key={ico} className={ico === 'pin' ? 'fact-venue' : undefined}>
                  <span className="fact-icon"><Icon name={ico} size={20} /></span>
                  <div className="fact-copy">
                    <span className="fact-label">{label}</span>
                    <strong className="fact-value">{value}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="mq-track">
            {[0, 1].map((n) => (
              <span key={n}>
                {MARQUEE.map((t) => (
                  <em key={t}>
                    {t}
                    <i />
                  </em>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* STATEMENT */}
        <section className="section wrap statement">
          <span className="label" data-reveal>
            Why this day
          </span>
          <h2 data-reveal style={{ '--d': 1 }}>
            Clients rarely quit because training is hard. They quit because they're <em>sore, stiff and stuck.</em>
          </h2>
          <div className="notes">
            {PROBLEMS.map((p, i) => (
              <div className="note" key={i} data-reveal data-spot style={{ '--d': i }}>
                <span className="note-no">{pad(i + 1)}</span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CUPS */}
        <section className="section cups-sec" id="cups">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <span className="label">The cupping techniques</span>
                <h2>
                  Four techniques. <em>Explore the differences.</em>
                </h2>
              </div>
              <p>Learn how dry, wet, bamboo and needle cupping differ, with faculty-led demonstrations and guided dry-cupping practice.</p>
            </div>
            <div className="cups">
              {CUPS.map((c, i) => (
                <article className="cup" key={c.id} data-reveal data-spot style={{ '--d': i }}>
                  <div className="cup-stage">
                    <span className="cup-no">{pad(i + 1)}</span>
                    <CupArt id={c.id} />
                  </div>
                  <div className="cup-copy">
                    <h3>{c.name}</h3>
                    <p className="cup-line">{c.line}</p>
                    <p className="cup-text">{c.text}</p>
                    <ul className="zones" aria-label="Topics covered">
                      {c.zones.map((z) => (
                        <li key={z}>{z}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="section wrap" id="learn">
          <div className="sec-head" data-reveal>
            <div>
              <span className="label">What you walk out with</span>
              <h2>
                Six skills, <em>one calm day.</em>
              </h2>
            </div>
            <p>
              By <b>5:30 PM</b> you'll run a full recovery session on your own.
            </p>
          </div>
          <ol className="skills">
            {OUTCOMES.map((o, i) => (
              <li key={o.t} data-reveal style={{ '--d': i % 2 }}>
                <span className="skill-no">{pad(i + 1)}</span>
                <div>
                  <h3>{o.t}</h3>
                  <p>{o.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* AUDIENCE */}
        <section className="section aud-sec">
          <div className="wrap">
            <div className="sec-head center" data-reveal>
              <span className="label">Built for</span>
              <h2>
                People whose clients <em>need recovery.</em>
              </h2>
            </div>
            <ul className="audience">
              {AUDIENCE.map((a, i) => (
                <li key={a.t} data-reveal data-spot style={{ '--d': i }}>
                  <span className="aud-ico" aria-hidden="true">
                    <Icon name={AUD_ICONS[i % AUD_ICONS.length]} size={22} />
                  </span>
                  <h3>{a.t}</h3>
                  <p>{a.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* THE DAY */}
        <section className="section wrap day" id="day">
          <aside className="day-side" data-reveal>
            <span className="label">The day</span>
            <h2>
              Theory in the morning. <em>Hands-on all afternoon.</em>
            </h2>
            <p>Small batch of {WORKSHOP.seatsTotal}, so every participant gets coached, not just watched.</p>
            <dl className="day-stats">
              <div>
                <dt>Total</dt>
                <dd>{WORKSHOP.hours} hrs</dd>
              </div>
              <div>
                <dt>Hands-on</dt>
                <dd>{HANDS_ON} hrs</dd>
              </div>
              <div>
                <dt>Batch</dt>
                <dd>{WORKSHOP.seatsTotal}</dd>
              </div>
            </dl>
          </aside>
          <ol className="timeline">
            {SCHEDULE.map((x, i) => (
              <li className={'tl k-' + x.kind} key={i} data-reveal style={{ '--d': i % 3 }}>
                <span className="tl-time">
                  {fmt12(x.start)}
                  <small>{ampm(x.start)}</small>
                </span>
                <div className="tl-card" data-spot>
                  <span className="tl-kind">
                    {KIND_LABEL[x.kind]} · {hrs(x)} hr
                  </span>
                  <h3>{x.title}</h3>
                  <p>{x.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* FACULTY */}
        <section className="section wrap faculty-sec" id="faculty">
          <div className={'faculty' + (!FACULTY.photo ? ' faculty-team' : '')} data-reveal data-spot>
            <div className="faculty-photo">
              {FACULTY.photo ? (
                <img src={FACULTY.photo} alt={FACULTY.photoAlt || FACULTY.name} style={{ objectPosition: FACULTY.photoPos }} loading="lazy" />
              ) : (
                <Icon name="users" size={64} />
              )}
            </div>
            <div className="faculty-copy">
              <span className="label">Learn with our faculty</span>
              <h2>
                Guided by faculty. <em>Practised together.</em>
              </h2>
              <p className="faculty-name">
                <b>{FACULTY.name}</b> · {FACULTY.role}
              </p>
              <p className="faculty-bio">{FACULTY.bio}</p>
            </div>
          </div>
          {TESTIMONIALS.length > 0 && (
            <div className="quotes">
              {TESTIMONIALS.map((t, i) => (
                <figure className="quote" key={i} data-reveal style={{ '--d': i }}>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <b>{t.name}</b> · {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {GALLERY.length > 0 && (
          <section className="section gallery-sec" id="gallery">
            <div className="wrap">
              <div className="sec-head" data-reveal>
                <div>
                  <span className="label">Inside FGIIT</span>
                  <h2>Real people. <em>Shared learning.</em></h2>
                </div>
                <p>A closer look at cupping and recovery demonstrations at FGIIT.</p>
              </div>
              <WorkshopGallery photos={GALLERY} />
            </div>
          </section>
        )}

        <section className="section wrap workshops-sec" id="workshops">
          <div className="sec-head" data-reveal>
            <div>
              <span className="label">The FGIIT workshop series</span>
              <h2>Four workshops. <em>Keep learning.</em></h2>
            </div>
            <p>Explore each workshop, or choose the all-four package and pick a date for every session.</p>
          </div>
          <ol className="workshop-list">
            {Object.entries(WORKSHOP_DATES).map(([slug, workshop], i) => {
              const next = getUpcomingBatches(offer.catalog?.workshops?.[slug])[0];
              return (
                <li key={slug} className="workshop-card" data-reveal data-spot style={{ '--d': i % 2 }}>
                  <span className="workshop-number">{pad(i + 1)}</span>
                  <div>
                    <h3>{workshop.name}</h3>
                    <p>{workshop.description}</p>
                    <span className="workshop-meta"><Icon name="clock" size={15} /> {workshop.duration}<span>·</span><Icon name="calendar" size={15} /> {next ? formatDate(next.date) : offer.loading ? 'Loading dates…' : 'Dates coming soon'}</span>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="workshop-combo" data-reveal>
            <p><b>Make it a complete learning series.</b> All four workshops for {formatINR(COMBOS.find((c) => c.id === 'all-4').price)}.</p>
            <button className="btn btn-sm" onClick={() => register('all-4')}>Choose all 4 workshops <Icon name="arrow" size={16} /></button>
          </div>
        </section>

        {/* CERTIFICATE */}
        <section className="section wrap certificate-section" id="certificate" aria-labelledby="certificate-title">
          <div className="certificate-copy" data-reveal>
            <span className="label">FGIIT certification</span>
            <h2 id="certificate-title">A closer look at <em>our certificates.</em></h2>
            <p>A glimpse of FGIIT graduates and the certificates they have earned.</p>
            <p className="certificate-note">Your 1-day Cupping &amp; Recovery workshop includes an FGIIT Certificate of Participation.</p>
          </div>
          <CertificateCarousel photos={[
            { src: './certificate-graduate-1-original.jpg', alt: 'An FGIIT graduate holding two framed certificates in a gym', width: 1500, height: 1500 },
            { src: './certificate-graduate-2.png', alt: 'An FGIIT graduate holding Group Instructor Masterclass certificates', width: 1261, height: 1247 },
          ]} />
        </section>

        {/* PRICE */}
        <section className="section price-sec" id="price">
          <div className="wrap price">
            <div className="price-copy" data-reveal>
              <span className="label">Reserve your seat</span>
              <h2>
                One day. One fee. <em>Everything included.</em>
              </h2>
              <ul className="includes">
                {INCLUDES.map((x) => (
                  <li key={x}>
                    <span className="tick" aria-hidden="true">
                      <Icon name="check" size={13} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="upcoming-batches">
                <h3>Choose your workshop date</h3>
                <p>{WORKSHOP.timeLabel} · {SITE.address}</p>
                {offer.error && <p role="alert">{offer.error} <button className="dates-retry" onClick={offer.refreshCatalog}>Try again</button></p>}
                {!offer.upcoming.length && <p role="status">{offer.loading ? 'Loading available dates…' : offer.error ? 'Workshop dates are temporarily unavailable.' : 'New workshop dates will be announced soon.'}</p>}
                <div className="batch-options" aria-label="Upcoming cupping workshop dates">
                  {offer.upcoming.slice(0, 5).map((batch, i) => (
                    <button key={batch.id} className="batch-option" onClick={() => register('single', batch.date)}>
                      <small>{i === 0 ? 'Next batch' : formatDate(batch.date, { weekday: 'long' })}</small>
                      <b>{formatDate(batch.date, { day: 'numeric', month: 'short' })}</b>
                      <span>{batch.date.slice(0, 4)} <Icon name="arrow" size={14} /></span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="deals">
                {COMBOS.map((c) => (
                  <div className="deal" key={c.name} data-spot {...bookable(() => register(c.id))}>
                    <span>
                      <b>{c.name}</b>
                      <small>{c.includes}</small>
                    </span>
                    <span className="deal-price">
                      {formatINR(c.price)} <s>{formatINR(c.was)}</s>
                    </span>
                  </div>
                ))}
                <div className="deal" data-spot {...bookable(() => register('group'))}>
                  <span>
                    <b>Coming as 3 or more?</b>
                    <small>One payment covers everyone</small>
                  </span>
                  <span className="deal-price">10% off each</span>
                </div>
              </div>
            </div>

            <div className="ticket" data-reveal style={{ '--d': 1 }}>
              <div className="t-top">
                <div className="t-head">
                  <Logo size={30} />
                  <span>
                    <b>{WORKSHOP.short}</b>
                    <small>{offer.dateLabel} · Surat</small>
                  </span>
                </div>
                <div className="t-price">
                  <b>{formatINR(offer.price)}</b>
                  {offer.early && <s>{formatINR(offer.full)}</s>}
                </div>
                {offer.early ? (
                  <div className="t-clock">
                    <small>Early bird ends in</small>
                    <div>
                      {[
                        ['d', 'days'],
                        ['h', 'hrs'],
                        ['m', 'min'],
                        ['s', 'sec'],
                      ].map(([k, l]) => (
                        <span key={k}>
                          <b>{pad(offer.cd[k])}</b>
                          <i>{l}</i>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="t-note">{offer.batch ? 'Early bird has closed for this batch.' : offer.dateLabel}</p>
                )}
              </div>
              <div className="t-bottom">
                <div className="seats">
                  <div className="seat-bar">
                    <span style={{ width: `${Math.max(4, (offer.seatsTaken / WORKSHOP.seatsTotal) * 100)}%` }} />
                  </div>
                  <small>{seatLine(offer)}</small>
                </div>
                <button className="btn btn-block" onClick={register}>
                  {cta} <Icon name="arrow" />
                </button>
                <p className="t-fine">UPI, cards and net banking · Non-refundable</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section wrap faq-sec" id="faq">
          <div className="sec-head center" data-reveal>
            <span className="label">FAQ</span>
            <h2>
              Questions, <em>answered.</em>
            </h2>
          </div>
          <div className="faqs" data-reveal style={{ '--d': 1 }}>
            {FAQS.map((f, i) => (
              <Faq key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </section>

        {/* FINAL */}
        <section className="final-sec">
          <div className="wrap">
            <div className="final" data-reveal>
              <span className="final-glow" aria-hidden="true" />
              <div className="final-photo" aria-hidden="true">
                <img src="./workshop/cupping-practical.png" alt="" width="1089" height="1444" loading="lazy" />
              </div>
              <div className="final-copy">
                <h2>
                  Your clients need recovery. <em>Be the one who gives it.</em>
                </h2>
                <div className="cta-row">
                  <button className="btn" onClick={register}>
                    {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                  </button>
                  <a className="btn btn-soft" href={waLink()} target="_blank" rel="noreferrer">
                    <Icon name="chat" /> Ask on WhatsApp
                  </a>
                </div>
                <p className="final-note">{seatLine(offer)}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <MobileBar offer={offer} onRegister={register} />
      <RegisterModal open={open} onClose={close} offer={offer} initialPackage={pkg} initialBatch={initialBatch} />
    </>
  );
}
