import { useCallback, useState } from 'react';
import { SITE, WORKSHOP, FOUNDER, TESTIMONIALS, PROBLEMS, CUPS, OUTCOMES, AUDIENCE, SCHEDULE, INCLUDES, COMBOS, FAQS } from './data.js';
import { useReveal, useOffer, seatLine, formatINR, formatDate, waLink, pad, Faq, Logo, Icon, MobileBar, TopBar, bookable } from './shared.jsx';
import RegisterModal from './RegisterModal.jsx';

/* ───────── Day dial helpers ───────── */
const toMin = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const DAY_START = toMin(SCHEDULE[0].start);
const DAY_LEN = toMin(SCHEDULE[SCHEDULE.length - 1].end) - DAY_START;
const ang = (t) => -Math.PI / 2 + (2 * Math.PI * (toMin(t) - DAY_START)) / DAY_LEN;
function arcPath(cx, cy, r, a0, a1) {
  const p = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}
const fmt12 = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${pad(m)}`;
};
const ampm = (t) => (Number(t.split(':')[0]) < 12 ? 'AM' : 'PM');
const KIND_LABEL = { theory: 'Theory', practical: 'Hands-on', break: 'Break' };

function DayDial() {
  const [active, setActive] = useState(1);
  const s = SCHEDULE[active];
  return (
    <div className="day">
      <div className="dial card" data-reveal>
        <svg viewBox="0 0 400 400" role="img" aria-label="The workshop day from 9:30 AM to 5:30 PM">
          <circle cx="200" cy="200" r="150" className="dial-track" />
          {Array.from({ length: 9 }).map((_, i) => {
            const a = -Math.PI / 2 + (2 * Math.PI * i * 60) / DAY_LEN;
            return <circle key={i} cx={200 + 184 * Math.cos(a)} cy={200 + 184 * Math.sin(a)} r="2.4" className="dial-tick" />;
          })}
          {SCHEDULE.map((x, i) => (
            <path
              key={i}
              d={arcPath(200, 200, 150, ang(x.start) + 0.03, ang(x.end) - 0.03)}
              className={`dial-seg k-${x.kind}${i === active ? ' on' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            />
          ))}
        </svg>
        <div className="dial-center" aria-live="polite">
          <span className="dial-time">
            {fmt12(s.start)} <small>{ampm(s.start)}</small>
          </span>
          <span className="dial-title">{s.title}</span>
          <span className={'dial-len k-' + s.kind}>
            {KIND_LABEL[s.kind]} · {(toMin(s.end) - toMin(s.start)) / 60} hr
          </span>
        </div>
      </div>
      <ol className="day-list">
        {SCHEDULE.map((x, i) => (
          <li key={i} data-reveal style={{ '--d': i }}>
            <button className={`day-item k-${x.kind}${i === active ? ' on' : ''}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span className="di-time">
                {fmt12(x.start)} <small>{ampm(x.start)}</small>
              </span>
              <span className="di-body">
                <strong>{x.title}</strong>
                <span>{x.note}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Side view of a cup on skin. Each cup type gets its own small animation. */
function CupArt({ id }) {
  const glass = 'M78 150 C78 92 96 64 120 64 C144 64 162 92 162 150 Z';
  const soft = 'M82 150 C82 108 98 86 120 86 C142 86 158 108 158 150 Z';
  return (
    <svg viewBox="20 6 200 184" className={'cup-art art-' + id} aria-hidden="true">
      <defs>
        <linearGradient id="skinG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3c9a6" />
          <stop offset="1" stopColor="#e2a982" />
        </linearGradient>
        <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".6" stopColor="#eaf3d2" stopOpacity=".55" />
          <stop offset="1" stopColor="#c9df8c" stopOpacity=".45" />
        </linearGradient>
      </defs>
      <path d="M0 150 Q60 142 120 150 T240 150 V190 H0 Z" fill="url(#skinG)" />
      <g className="cup-move">
        {id === 'sliding' && (
          <g className="glide-lines">
            <path d="M24 128 H58" />
            <path d="M14 112 H48" />
            <path d="M30 96 H56" />
          </g>
        )}
        <path className="cup-bulge" d="M92 150 Q120 112 148 150 Z" fill="#dc9c78" />
        <g className="cup-body">
          <path d={id === 'silicone' ? soft : glass} fill={id === 'silicone' ? 'rgba(153,194,41,.55)' : 'url(#glassG)'} stroke="#7f9f2b" strokeWidth="2.5" />
          {id !== 'silicone' && <path d="M96 140 C96 104 104 84 116 76" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".9" />}
          <rect x={id === 'silicone' ? 76 : 72} y="146" width={id === 'silicone' ? 88 : 96} height="9" rx="4.5" fill={id === 'silicone' ? '#8fb526' : '#cfe39a'} stroke="#7f9f2b" strokeWidth="2" />
          {(id === 'dry' || id === 'pump' || id === 'sliding') && <rect x="112" y="46" width="16" height="20" rx="4" fill="#99c229" stroke="#4b6807" strokeWidth="2" />}
        </g>
        {id === 'pump' && (
          <g className="pump">
            <rect x="104" y="18" width="32" height="30" rx="8" fill="#56602f" />
            <path className="pump-handle" d="M132 26 L178 10 L182 20 L136 38 Z" fill="#56602f" />
          </g>
        )}
      </g>
    </svg>
  );
}

function CupPicker() {
  const [sel, setSel] = useState(0);
  const c = CUPS[sel];
  return (
    <div className="cups">
      <div className="cup-tabs" role="tablist" aria-label="Cup types" data-reveal>
        {CUPS.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={i === sel} className={i === sel ? 'on' : ''} onClick={() => setSel(i)}>
            <span className="ct-num">{pad(i + 1)}</span>
            <span className="ct-body">
              <strong>{x.name}</strong>
              <small>{x.line}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="cup-stage card" role="tabpanel" key={c.id}>
        <div className="cup-visual">
          <span className="cv-ring" aria-hidden="true" />
          <CupArt id={c.id} />
        </div>
        <div className="cup-copy">
          <span className="cup-index">
            Cup {sel + 1} of {CUPS.length}
          </span>
          <h3>{c.name}</h3>
          <p className="cup-line">{c.line}</p>
          <p className="cup-text">{c.text}</p>
          <div className="cup-zones">
            <span>Practised on</span>
            <ul>
              {c.zones.map((z) => (
                <li key={z}>{z}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const PROBLEM_ICONS = ['rupee', 'shield', 'check'];
const OUTCOME_ICONS = ['cert', 'shield', 'spark', 'clock', 'rupee', 'book'];
const AUDIENCE_ICONS = ['users', 'spark', 'book', 'cert'];

export default function App() {
  useReveal();
  const offer = useOffer();
  const [open, setOpen] = useState(false);
  const [pkg, setPkg] = useState('single');
  // register() from a button opens the workshop; register('all-4' | 'cupping-peptide' | 'group') preselects a package.
  const register = useCallback((p) => {
    setPkg(typeof p === 'string' ? p : 'single');
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const cta = offer.soldOut ? 'Join the waitlist' : 'Reserve my seat';

  const facts = [
    ['calendar', 'Date', formatDate(offer.batch.date, { weekday: 'short', day: 'numeric', month: 'short' })],
    ['clock', 'Time', WORKSHOP.timeLabel],
    ['spark', 'Duration', `${WORKSHOP.hours} hours`],
    ['pin', 'Venue', SITE.address],
    ['rupee', 'Fee', formatINR(WORKSHOP.price)],
  ];

  return (
    <>
      <TopBar offer={offer} onReserve={register} />
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="brand" aria-label="FGIIT Fitness Academy home">
            <Logo size={38} />
            <span>
              <b>FGIIT</b>
              <small>Fitness Academy</small>
            </span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#cups">Cups</a>
            <a href="#learn">What you learn</a>
            <a href="#day">The day</a>
            <a href="#price">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <button className="btn btn-sm" onClick={register}>
            Reserve · {formatINR(offer.price)}
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="pill" data-reveal>
                <i aria-hidden="true" /> Cupping Therapy &amp; Recovery Stretching
              </p>
              <h1 data-reveal style={{ '--d': 1 }}>
                Recover
                <br />
                <span className="soft">like a pro.</span>
              </h1>
              <p className="lead" data-reveal style={{ '--d': 2 }}>
                Learn cupping therapy and recovery stretching hands-on, in one full day. Walk out with a recovery session you can run for clients the very next morning.
              </p>
              <div className="cta-row" data-reveal style={{ '--d': 3 }}>
                <button className="btn" onClick={register}>
                  {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                </button>
                <a className="btn btn-ghost" href={waLink()} target="_blank" rel="noreferrer">
                  <Icon name="chat" /> Ask on WhatsApp
                </a>
              </div>
              <ul className="hero-points" data-reveal style={{ '--d': 4 }}>
                <li>
                  <b>{WORKSHOP.hours} hrs</b>
                  <span>hands-on</span>
                </li>
                <li>
                  <b>4</b>
                  <span>cup types</span>
                </li>
                <li>
                  <b>{WORKSHOP.seatsTotal}</b>
                  <span>seats only</span>
                </li>
              </ul>
            </div>

            <div className="hero-art" data-reveal style={{ '--d': 2 }}>
              <div className="arch">
                <img src="./poster.jpeg" alt="Cupping therapy on an athlete's back, trainer adjusting a cup" width="1034" height="1280" fetchPriority="high" />
              </div>
            </div>
          </div>

          <div className="wrap">
            <dl className="facts" data-reveal style={{ '--d': 3 }}>
              {facts.map(([ico, k, v]) => (
                <div key={k}>
                  <span className="facts-ico">
                    <Icon name={ico} size={18} />
                  </span>
                  <span>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="section wrap problem">
          <div className="problem-head" data-reveal>
            <span className="kicker">Why this day</span>
            <h2>
              Clients rarely quit because training is hard. They quit because they're <span className="hl">sore, stiff and stuck.</span>
            </h2>
          </div>
          <div className="problem-list">
            {PROBLEMS.map((p, i) => (
              <div className="card p-item" key={i} data-reveal style={{ '--d': i }}>
                <span className="ico-badge">
                  <Icon name={PROBLEM_ICONS[i]} size={22} />
                </span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CUPS */}
        <section className="section tint" id="cups">
          <div className="wrap">
            <div className="sec-head center" data-reveal>
              <span className="kicker">Four cups. One method.</span>
              <h2>Every cup you'll actually use.</h2>
              <p>Tap a cup to see what it does and where you'll practise it.</p>
            </div>
            <CupPicker />
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="section wrap" id="learn">
          <div className="sec-head center" data-reveal>
            <span className="kicker">What you walk out with</span>
            <h2>
              By 5:30 PM, <span className="soft">you'll be able to</span>
            </h2>
          </div>
          <div className="outcomes">
            {OUTCOMES.map((o, i) =>
              i === 0 ? (
                <article className="o-photo" key={o.t} data-reveal>
                  <img src="./poster.jpeg" alt="" loading="lazy" />
                  <div>
                    <span className="o-num">{pad(i + 1)}</span>
                    <h3>{o.t}</h3>
                    <p>{o.d}</p>
                  </div>
                </article>
              ) : (
                <article className={'card o-card' + (i === OUTCOMES.length - 1 ? ' o-wide' : '')} key={o.t} data-reveal style={{ '--d': i % 3 }}>
                  <span className="ico-badge">
                    <Icon name={OUTCOME_ICONS[i]} size={22} />
                  </span>
                  <span>
                    <h3>{o.t}</h3>
                    <p>{o.d}</p>
                  </span>
                </article>
              )
            )}
          </div>
        </section>

        {/* AUDIENCE */}
        <section className="section tint">
          <div className="wrap">
            <div className="sec-head center" data-reveal>
              <span className="kicker">Built for</span>
              <h2>People whose clients need recovery.</h2>
            </div>
            <div className="audience">
              {AUDIENCE.map((a, i) => (
                <div className="card aud" key={a.t} data-reveal style={{ '--d': i }}>
                  <span className="aud-ico" aria-hidden="true">
                    <Icon name={AUDIENCE_ICONS[i]} size={26} />
                  </span>
                  <h3>{a.t}</h3>
                  <p>{a.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SCHEDULE */}
        <section className="section wrap" id="day">
          <div className="sec-head center" data-reveal>
            <span className="kicker">The day</span>
            <h2>
              Theory in the morning.
              <br />
              <span className="soft">Hands-on all afternoon.</span>
            </h2>
            <p>Small batch of {WORKSHOP.seatsTotal}, so every participant gets coached, not just watched.</p>
          </div>
          <DayDial />
        </section>

        {/* FOUNDER */}
        <section className="section wrap">
          <div className="founder card" data-reveal>
            <div className="founder-photo">
              {FOUNDER.photo ? (
                <img src={FOUNDER.photo} alt={FOUNDER.photoAlt || FOUNDER.name} style={{ objectPosition: FOUNDER.photoPos }} loading="lazy" />
              ) : (
                <span className="monogram" aria-hidden="true">
                  GJ
                </span>
              )}
            </div>
            <div className="founder-copy">
              <span className="kicker">Learn from FGIIT</span>
              {FOUNDER.quote ? (
                <blockquote>“{FOUNDER.quote}”</blockquote>
              ) : (
                <h2>
                  Taught the FGIIT way: <span className="soft">science first, hands on always.</span>
                </h2>
              )}
              <p className="founder-name">
                <b>{FOUNDER.name}</b>
                <span>{FOUNDER.role}</span>
              </p>
              {FOUNDER.leadTrainer && <p className="founder-lead">Lead trainer: {FOUNDER.leadTrainer}</p>}
              {FOUNDER.stats.length > 0 && (
                <div className="founder-stats">
                  {FOUNDER.stats.map((s) => (
                    <div key={s.label}>
                      <b>{s.value}</b>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {TESTIMONIALS.length > 0 && (
          <section className="section wrap">
            <div className="sec-head center" data-reveal>
              <span className="kicker">What past students say</span>
            </div>
            <div className="quotes">
              {TESTIMONIALS.map((t, i) => (
                <figure className="card quote" key={i} data-reveal style={{ '--d': i }}>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <b>{t.name}</b> · {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* PRICE */}
        <section className="section wrap price" id="price">
          <div className="price-copy" data-reveal>
            <span className="kicker">Reserve your seat</span>
            <h2>
              One day. One fee.
              <br />
              <span className="soft">Everything included.</span>
            </h2>
            <ul className="includes">
              {INCLUDES.map((x) => (
                <li key={x}>
                  <span>
                    <Icon name="check" size={16} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="deals">
              {COMBOS.map((c) => (
                <div className="deal" key={c.name} {...bookable(() => register(c.id))}>
                  <small>Combo</small>
                  <b>{c.name}</b>
                  <span>
                    {formatINR(c.price)} <s>{formatINR(c.was)}</s>
                  </span>
                </div>
              ))}
              <div className="deal" {...bookable(() => register('group'))}>
                <small>Group</small>
                <b>Coming as 3 or more?</b>
                <span>10% off each</span>
              </div>
            </div>
          </div>

          <div className="price-card" data-reveal style={{ '--d': 1 }}>
            <div className="pc-head">
              <span>{WORKSHOP.short}</span>
              <span>{formatDate(offer.batch.date)} · Surat</span>
            </div>
            <div className="pc-body">
              <div className="pc-price">
                <b>{formatINR(offer.price)}</b>
                {offer.early && <s>{formatINR(offer.full)}</s>}
              </div>
              {offer.early ? (
                <div className="clock">
                  <small>Early bird ends in</small>
                  <div>
                    {[
                      ['d', 'Days'],
                      ['h', 'Hrs'],
                      ['m', 'Min'],
                      ['s', 'Sec'],
                    ].map(([k, l]) => (
                      <span key={k}>
                        <b>{pad(offer.cd[k])}</b>
                        <i>{l}</i>
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="pc-note">Early bird has closed for this batch.</p>
              )}
              <div className="seats">
                <div className="seat-bar">
                  <span style={{ width: `${Math.max(4, (offer.seatsTaken / WORKSHOP.seatsTotal) * 100)}%` }} />
                </div>
                <small>{seatLine(offer)}</small>
              </div>
              <button className="btn btn-block" onClick={register}>
                {cta} <Icon name="arrow" />
              </button>
              <p className="pc-fine">UPI, cards and net banking · Non-refundable</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section wrap faq-sec" id="faq">
          <div className="sec-head" data-reveal>
            <span className="kicker">FAQ</span>
            <h2>
              Questions, <span className="soft">answered.</span>
            </h2>
            <p>
              Still unsure?{' '}
              <a href={waLink()} target="_blank" rel="noreferrer">
                Ask us on WhatsApp
              </a>
              .
            </p>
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
              <span className="bubble f1" aria-hidden="true" />
              <span className="bubble f2" aria-hidden="true" />
              <h2>
                Your clients need recovery.
                <br />
                <span className="soft">Be the one who gives it.</span>
              </h2>
              <div className="cta-row">
                <button className="btn" onClick={register}>
                  {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                </button>
                <a className="btn btn-ghost" href={waLink()} target="_blank" rel="noreferrer">
                  <Icon name="chat" /> Ask on WhatsApp
                </a>
              </div>
              <p className="final-note">{seatLine(offer)}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>
          © {new Date().getFullYear()} {SITE.brand} · <a href={SITE.mapsUrl}>{SITE.address}</a>
          {SITE.phone && <> · {SITE.phone}</>}
        </span>
        <nav aria-label="Legal">
          <a href={SITE.links.terms}>Terms</a>
          <a href={SITE.links.privacy}>Privacy</a>
          <a href={SITE.links.refund}>Refund policy</a>
        </nav>
      </footer>

      <MobileBar offer={offer} onRegister={register} />
      <RegisterModal open={open} onClose={close} offer={offer} initialPackage={pkg} />
    </>
  );
}
