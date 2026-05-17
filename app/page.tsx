"use client";

import { useEffect } from "react";

const IG = "https://www.instagram.com/the_xcast/";
const YT = "https://www.youtube.com/@theXcast_Podcast";
const REGISTER_FORM = "https://forms.gle/ZghX3hfLbm2sfn689";
const SPONSOR_DECK =
  "https://drive.google.com/drive/folders/1LpZHrhINAmlarZhRIw1ZkdU-b2SbGPRi?usp=sharing";

type Color =
  | "red"
  | "blue"
  | "green"
  | "yellow"
  | "purple"
  | "orange"
  | "magenta"
  | "ink";

type Captain = {
  name: string;
  handle: string;
  followers: string;
  url: string;
  color: Color;
  tbc?: boolean;
};

const CAPTAINS: Captain[] = [
  {
    name: "Adonis Vibez",
    handle: "@adonisvibezz",
    followers: "3.4K",
    url: "https://www.instagram.com/adonisvibezz/",
    color: "red",
  },
  {
    name: "TFNB Habibi",
    handle: "@tfnb_habibi",
    followers: "41.1K",
    url: "https://www.instagram.com/tfnb_habibi/",
    color: "green",
  },
  {
    name: "Akhil Football Trolls",
    handle: "@football_trolls44",
    followers: "35.4K",
    url: "https://www.instagram.com/football_trolls44/",
    color: "blue",
  },
  {
    name: "AT Podcast FC",
    handle: "@antappantalkiespodcast",
    followers: "49.4K",
    url: "https://www.instagram.com/antappantalkiespodcast/",
    color: "yellow",
  },
  {
    name: "GoalMates Talk",
    handle: "@goalmates_talk",
    followers: "64.2K",
    url: "https://www.instagram.com/goalmates_talk/",
    color: "orange",
  },
  {
    name: "Mallu Pes Master",
    handle: "@ig.mallupesmaster_yt",
    followers: "89.5K",
    url: "https://www.instagram.com/ig.mallupesmaster_yt/",
    color: "purple",
  },
  {
    name: "The Pitch Report",
    handle: "@_pitch_report_",
    followers: "17.7K",
    url: "https://www.instagram.com/_pitch_report_/",
    color: "magenta",
  },
  {
    name: "TBC",
    handle: "To be announced",
    followers: "8th captain reveal soon",
    url: "#",
    color: "ink",
    tbc: true,
  },
];

const FACTS = [
  {
    label: "Duration",
    value: "1 Full Day of Football",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    label: "Teams",
    value: "8 Country-Themed Squads",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20v-2a4 4 0 0 1 4-4h2" />
        <path d="M14 14h2a4 4 0 0 1 4 4v2" />
        <circle cx="8" cy="7" r="3" />
        <circle cx="16" cy="7" r="3" />
      </svg>
    ),
  },
  {
    label: "Venue",
    value: "Premium Turf in Kochi, TBC",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    label: "Format",
    value: "Group Stage Plus Knockouts",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5h5v5H4z" />
        <path d="M15 5h5v5h-5z" />
        <path d="M9 7h6" />
        <path d="M12 10v4" />
        <path d="M9 17h6v3H9z" />
      </svg>
    ),
  },
  {
    label: "Ending With",
    value: "Live Final + Trophy Ceremony",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
        <path d="M5 5h3M16 5h3M9 14v2H7v2h10v-2h-2v-2" />
      </svg>
    ),
  },
];

export default function Home() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = document.querySelectorAll<HTMLElement>("[data-fade]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* ============== HERO ============== */}
      <header className="hero">
        <div className="container hero-top">
          <div className="hero-wordmark">
            XCAST
            <span className="hero-tagline">Mini World Cup 2026</span>
          </div>
        </div>

        <div className="container hero-center">
          <h1 className="hero-stack" data-fade>
            <span className="row">Mini</span>
            <span className="row">World</span>
            <span className="row accent">
              Cup<span className="tm">™</span>
            </span>
            <span className="row">2026</span>
          </h1>

          <div className="hero-bottom" data-fade>
            <div className="hero-meta">
              <span className="hero-chip fill-red">1 Day</span>
              <span className="hero-chip fill-blue">8 Teams</span>
              <span className="hero-chip fill-green">Kochi, Kerala</span>
            </div>

            <div className="hero-cta">
              <a
                href={REGISTER_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Register Your Team
              </a>
              <a
                href={IG}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-secondary t-link"
              >
                Follow @the_xcast →
              </a>
            </div>
          </div>
        </div>

        <div className="hero-stripe" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span />
        </div>
      </header>

      <main>
        {/* ============== MISSION ============== */}
        <section className="section">
          <div className="container">
            <span className="eyebrow" data-fade>
              Why this is different
            </span>
            <h2 className="section-headline" data-fade>
              Not a tournament. A movement.
            </h2>

            <div className="two-col">
              <div className="prose" data-fade>
                <p>
                  8 country-themed teams. Creator captains. Strangers as
                  squad mates. Supporter culture of European football,
                  transplanted to Kerala turf.
                </p>
                <span className="punch">
                  More than football. <em>A culture.</em>
                </span>
              </div>

              <article className="block green" data-fade>
                <span className="b-eyebrow">The Format</span>
                <h3>8 teams. Creator captains.</h3>
                <span className="b-coda">
                  Opening ceremony. Jersey reveals. Live final. Trophy moment.
                </span>
              </article>
            </div>
          </div>
        </section>

        {/* ============== ABOUT ============== */}
        <section className="section">
          <div className="container">
            <span className="eyebrow blue" data-fade>
              About XCast
            </span>
            <h2 className="section-headline" data-fade>
              Kerala&apos;s home for football and cricket fans.
            </h2>
            <p className="section-sub" data-fade>
              Kerala&apos;s only Malayalam podcast for football and cricket.
            </p>

            <div className="pillars">
              <div className="pillar red" data-fade>
                <h4>Content</h4>
                <p>Daily reels. Weekly podcast.</p>
              </div>
              <div className="pillar yellow" data-fade>
                <h4>Community</h4>
                <p>Turf meet-ups for fans and players.</p>
              </div>
              <div className="pillar green" data-fade>
                <h4>Events</h4>
                <p>Live screenings. Tournaments.</p>
              </div>
            </div>

            <div className="stat-strip" data-fade>
              <div className="stat-cell c-red">
                <div className="num">2.07M</div>
                <span className="lbl">Monthly views</span>
              </div>
              <div className="stat-cell c-blue">
                <div className="num">20K+</div>
                <span className="lbl">Instagram followers</span>
              </div>
              <div className="stat-cell c-green">
                <div className="num">5K+</div>
                <span className="lbl">YouTube subs</span>
              </div>
              <div className="stat-cell c-yellow">
                <div className="num">100%</div>
                <span className="lbl">Malayalam, football-first</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============== CREATORS ============== */}
        <section className="section">
          <div className="container">
            <span className="eyebrow purple" data-fade>
              The Creator Network
            </span>
            <h2 className="section-headline" data-fade>
              Captained by Kerala&apos;s football creators.
            </h2>
            <p className="section-sub" data-fade>
              8 country squads. 8 creator captains. Tap to follow.
            </p>

            <div className="creators">
              {CAPTAINS.map((c) => (
                <a
                  key={c.name + c.handle}
                  href={c.url}
                  target={c.tbc ? undefined : "_blank"}
                  rel={c.tbc ? undefined : "noopener noreferrer"}
                  className={`captain ${c.tbc ? "tbc" : ""}`}
                  data-color={c.color}
                  data-fade
                  aria-disabled={c.tbc || undefined}
                  onClick={(e) => {
                    if (c.tbc) e.preventDefault();
                  }}
                >
                  <span className="cap-label">Captain</span>
                  <span className="cap-name">{c.name}</span>
                  <span className="cap-handle">{c.handle}</span>
                  <span className="cap-followers">{c.followers}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============== EVENT ============== */}
        <section className="section">
          <div className="container">
            <span className="eyebrow orange" data-fade>
              The Event
            </span>
            <h2 className="section-headline" data-fade>
              Mini World Cup, the XCast way.
            </h2>

            <div className="two-col">
              <div className="fact-list" data-fade>
                {FACTS.map((f) => (
                  <div className="fact" key={f.label}>
                    <span className="icon">{f.icon}</span>
                    <div>
                      <div className="label">{f.label}</div>
                      <div className="value">{f.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <article className="block" data-fade>
                <span className="b-eyebrow">Event Highlights</span>
                <h3>Built like a real tournament.</h3>
                <span className="b-coda" style={{ color: "var(--yellow)" }}>
                  Fans become players. Players become content. Content
                  becomes culture.
                </span>
              </article>
            </div>
          </div>
        </section>

        {/* ============== RECEIPTS ============== */}
        <section className="section">
          <div className="container">
            <span className="eyebrow magenta" data-fade>
              We&apos;ve done this before
            </span>
            <h2 className="section-headline" data-fade>
              This isn&apos;t our first event.
            </h2>
            <p className="section-sub" data-fade>
              Last screening: 120+ at Innerspace Co-working. Sold out.
            </p>

            <div className="stat-strip" data-fade>
              <div className="stat-cell c-magenta">
                <div className="num">120+</div>
                <span className="lbl">Attended</span>
              </div>
              <div className="stat-cell c-orange">
                <div className="num">200+</div>
                <span className="lbl">Signed up</span>
              </div>
              <div className="stat-cell c-purple">
                <div className="num">100%</div>
                <span className="lbl">Sold out</span>
              </div>
              <div className="stat-cell c-green">
                <div className="num">0</div>
                <span className="lbl">Empty seats</span>
              </div>
            </div>

            <div className="photo-row" data-fade>
              <div className="event-photo">
                <img
                  src="/events/1.png"
                  alt="XCast screening event in Kochi, full house"
                  loading="lazy"
                />
              </div>
              <div className="event-photo">
                <img
                  src="/events/2.png"
                  alt="Fans at the XCast screening event"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============== REGISTER ============== */}
        <section className="section" id="register">
          <div className="container">
            <span className="eyebrow yellow" data-fade>
              Get involved
            </span>
            <h2 className="section-headline" data-fade>
              Want to play? Want to be there?
            </h2>

            <div className="register-pair">
              <article className="block green" data-fade>
                <span className="b-eyebrow">Play</span>
                <h3>Get drafted by a captain.</h3>
                <p className="b-body">Registration is open.</p>
                <a
                  href={REGISTER_FORM}
                  className="btn btn-solid"
                  style={{ marginTop: 28 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register Now
                </a>
              </article>

              <article className="block yellow" data-fade>
                <span className="b-eyebrow">Watch</span>
                <h3>Be in the stand.</h3>
                <p className="b-body">
                  Tickets and fan zones drop closer to the event.
                </p>
                <a
                  href={IG}
                  className="btn btn-ghost"
                  style={{ marginTop: 28 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow on Instagram
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ============== FOR BRANDS ============== */}
        <section className="section">
          <div className="container">
            <span className="eyebrow teal" data-fade>
              For Brands
            </span>
            <h2 className="section-headline" data-fade>
              Partner with us.
            </h2>
            <p className="section-sub" data-fade>
              Title, jersey, beverage, food, activation, and venue
              partnerships. Full deck on request.
            </p>
            <div className="brand-ctas" data-fade>
              <a
                href={SPONSOR_DECK}
                className="btn btn-yellow"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download the Sponsor Deck
              </a>
              <a
                href={IG}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                DM @the_xcast
              </a>
            </div>
          </div>
        </section>

        {/* ============== FINAL CTA ============== */}
        <section className="final">
          <span className="final-bg-mark" aria-hidden="true">
            26
          </span>
          <div className="container" data-fade>
            <span className="final-eyebrow">
              XCast is not just hosting football events
            </span>
            <h2>
              We&apos;re building
              <br />
              football culture
              <br />
              in Kerala.
            </h2>
            <p className="sub">Be part of the moment fans will remember.</p>
            <a
              href={IG}
              className="btn btn-solid"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow @the_xcast
            </a>
          </div>
        </section>
      </main>

      {/* ============== FOOTER ============== */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand-mark">XCAST</div>
            <span className="brand-sub">Mini World Cup 2026 · Kerala</span>
          </div>
          <div>
            <h5>Connect</h5>
            <ul>
              <li>
                <a
                  href={IG}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-link"
                >
                  Instagram, @the_xcast
                </a>
              </li>
              <li>
                <a
                  href={YT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-link"
                >
                  YouTube, @theXcast_Podcast
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li>Musthaq</li>
              <li>
                <a href="tel:+918592917650" className="t-link">
                  +91 85929 17650
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container bottom">© 2026 XCast. Built in Kochi.</div>
      </footer>
    </>
  );
}
