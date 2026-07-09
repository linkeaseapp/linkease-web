import type { Metadata } from "next";
import Script from "next/script";
import { PageShell } from "@/components/PageShell";
import { LEMON_CHECKOUT } from "@/lib/constants";
import "@/styles/atlas.css";

export const metadata: Metadata = {
  title: "Worldschooling Atlas & Calendar 2026/2027",
  description:
    "Plan your worldschooling year around real hubs, camps, gatherings and family-friendly places — without digging through endless Facebook posts, old lists and random Google searches.",
};

export default function WorldschoolingAtlasPage() {
  return (
    <PageShell toggleId="le-atlas-nav-toggle">
      <Script
        src="https://app.lemonsqueezy.com/js/lemon.js"
        strategy="afterInteractive"
      />

      {/* HERO */}
      <section className="wsb wsb-hero" id="atlas-top">
        <div className="wsb-wrap">
          <div className="wsb-hero-grid">
            <div className="wsb-hero-intro">
              <div className="wsb-eyebrow">LinkEase Worldschooling Guides</div>

              <h2 className="wsb-hero-title">
                <span>The Atlas shows you where.</span>
                <span className="wsb-title-teal">
                  The Calendar shows you when.
                </span>
              </h2>
            </div>

            <div className="wsb-hero-media">
              <div className="wsb-hero-img">
                <img
                  className="wsb-main-img"
                  src="/images/atlas/bundle_hero.jpg"
                  alt="Worldschooling Atlas and Calendar bundle mockup"
                />

                <div className="wsb-price-badge wsb-badge-soft">
                  <span>Planning set</span>
                  <strong>
                    Atlas
                    <br />+ Calendar
                  </strong>
                  <span>2 PDF guides</span>
                </div>
              </div>

              <div className="wsb-clean-benefits">
                <div className="wsb-clean-benefit">
                  <span>✓</span>
                  <div>
                    <strong>333+ curated places</strong> for worldschooling
                    families.
                  </div>
                </div>
                <div className="wsb-clean-benefit">
                  <span>✓</span>
                  <div>
                    <strong>100+ dated events</strong>, hubs, camps and
                    gatherings.
                  </div>
                </div>
                <div className="wsb-clean-benefit">
                  <span>✓</span>
                  <div>
                    <strong>2 premium PDF guides</strong> you can use on phone,
                    tablet or laptop.
                  </div>
                </div>
              </div>
            </div>

            <div className="wsb-hero-bottom">
              <p className="wsb-lead">
                Plan your worldschooling year around real hubs, camps,
                gatherings and family-friendly places — without digging through
                endless Facebook posts, old lists and random Google searches.
              </p>

              <div className="wsb-hero-actions">
                <a
                  className="wsb-btn wsb-btn-primary lemonsqueezy-button"
                  href={LEMON_CHECKOUT.bundle}
                  data-ls-product="bundle"
                >
                  Download the Bundle
                </a>
                <a
                  className="wsb-btn wsb-btn-secondary wsb-hero-anchor"
                  href="#inside"
                >
                  See what&apos;s inside ↓
                </a>
              </div>

              <div className="wsb-hero-micro wsb-price-strip">
                <span className="wsb-micro-item">Atlas $14</span>
                <span className="wsb-micro-dot" />
                <span className="wsb-micro-item">Calendar $9</span>
                <span className="wsb-micro-dot" />
                <span className="wsb-micro-item wsb-mini-price">Bundle $19</span>
              </div>
            </div>
          </div>

          <div className="wsb-hero-metrics">
            <div className="wsb-metric">
              <strong>333+</strong>
              <span>Atlas places</span>
              <small>Hubs, schools, camps, stays and more.</small>
            </div>
            <div className="wsb-metric">
              <strong>70+</strong>
              <span>Atlas countries</span>
              <small>Browse the world by destination.</small>
            </div>
            <div className="wsb-metric">
              <strong>12</strong>
              <span>Categories</span>
              <small>Designed for real family travel.</small>
            </div>
            <div className="wsb-metric">
              <strong>100+</strong>
              <span>Dated events</span>
              <small>Hubs, camps, retreats and pop-ups.</small>
            </div>
            <div className="wsb-metric">
              <strong>51</strong>
              <span>Calendar countries</span>
              <small>Plan around places and timing.</small>
            </div>
            <div className="wsb-metric">
              <strong>21</strong>
              <span>Year-round hubs</span>
              <small>Useful options beyond fixed dates.</small>
            </div>
            <div className="wsb-metric">
              <strong>2</strong>
              <span>PDF guides</span>
              <small>Instant download after checkout.</small>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="wsb wsb-section wsb-section-tight" id="problem">
        <div className="wsb-wrap">
          <div className="wsb-center wsb-problem-header">
            <div className="wsb-eyebrow">The planning problem</div>
            <h2>Worldschooling planning, finally made fun.</h2>
            <p>
              You don&rsquo;t just plan by country. You plan around seasons,
              weather, school terms, hubs, camps, pop-ups and places where other
              families actually are — without getting lost in unorganized
              Facebook groups, random spreadsheets or saved-link rabbit holes.
            </p>
          </div>

          <div className="wsb-feature-grid">
            <div className="wsb-feature wsb-problem-card">
              <div className="wsb-feature-head">
                <span className="wsb-feature-icon">≡</span>
                <strong>Too many unreliable sources</strong>
              </div>
              <p>
                Facebook posts, old spreadsheets, saved links, random Google
                searches — it quickly becomes more research than route planning.
              </p>
            </div>

            <div className="wsb-feature wsb-problem-card">
              <div className="wsb-feature-head">
                <span className="wsb-feature-icon">⌖</span>
                <strong>Now you get all places in one PDF</strong>
              </div>
              <p>
                Most of the best hubs, camps, schools and learning spaces are all
                in the Atlas. Over 300.
              </p>
            </div>

            <div className="wsb-feature wsb-problem-card">
              <div className="wsb-feature-head">
                <span className="wsb-feature-icon">◷</span>
                <strong>Plan your year ahead</strong>
              </div>
              <p>
                Sorted by months, over 100 hubs and events are listed in the
                Calendar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIMPLE IDEA */}
      <section className="wsb wsb-section alt" id="idea">
        <div className="wsb-wrap">
          <div className="wsb-split">
            <div>
              <span className="wsb-kicker">The simple idea</span>
              <h2>
                The Atlas shows where to go - the Calendar when to be there.
              </h2>
              <p>
                Worldschooling families rarely plan by country alone. You plan
                around seasons, communities, school terms, pop-ups, camps and the
                places where other families might actually be.
              </p>
              <p style={{ marginTop: 18 }}>
                That&rsquo;s why the bundle is more useful than either guide
                alone: the Atlas helps you find meaningful places, while the
                Calendar helps you see what is happening before your route is
                fixed.
              </p>
            </div>

            <div className="wsb-img-stack">
              <img
                src="/images/atlas/worldschooling_bundle_1.jpg"
                alt="Worldschooling Atlas and Calendar bundle by the sea"
              />
            </div>
          </div>

          <div className="wsb-feature-grid">
            <div className="wsb-feature">
              <strong>Find places that fit your family</strong>
              <p>
                Browse curated hubs, schools, camps, accommodations, retreats and
                learning spaces without starting from zero.
              </p>
            </div>

            <div className="wsb-feature">
              <strong>Plan around real dates</strong>
              <p>
                See what is happening month by month, so you don&rsquo;t miss a
                hub or camp by just a few weeks.
              </p>
            </div>

            <div className="wsb-feature">
              <strong>Build a more intentional route</strong>
              <p>
                Use both guides together to shape your year around community,
                learning and meaningful travel moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INSIDE THE GUIDES */}
      <section className="wsb wsb-section wsb-anchor-target" id="inside">
        <div className="wsb-wrap">
          <div className="wsb-center">
            <div className="wsb-eyebrow">Inside the guides</div>
            <h2>
              Better than any unorganized Facebook group or spreadsheet list.
            </h2>
            <p>
              Both guides are designed to help you see options quickly, compare
              them calmly and make better route decisions before you book the
              next leg.
            </p>
          </div>

          <div className="wsb-comparison">
            <div className="wsb-mini-card">
              <img
                src="/images/atlas/mockup17.jpg"
                alt="Inside the Worldschooling Atlas"
              />
              <div>
                <span className="wsb-kicker">Inside the Atlas</span>
                <h3>333+ curated places for worldschooling families.</h3>
                <p>
                  The Atlas is built like a premium field guide: country
                  sections, place cards, category labels, useful links, contact
                  details and family-relevant filters.
                </p>
                <ul className="wsb-list">
                  <li>Browse by country and category</li>
                  <li>Find year-round places and seasonal opportunities</li>
                  <li>See ages, languages, websites, emails and notes</li>
                </ul>
              </div>
            </div>

            <div className="wsb-mini-card">
              <img
                src="/images/atlas/calendar-open.jpg"
                alt="Inside the Worldschooling Calendar"
              />
              <div>
                <span className="wsb-kicker">Inside the Calendar</span>
                <h3>Month-by-month worldschooling dates.</h3>
                <p>
                  The Calendar turns scattered worldschooling dates into a clear
                  planning tool: months, events, countries, hubs and year-round
                  options in one place.
                </p>
                <ul className="wsb-list">
                  <li>June 2026 through June 2027</li>
                  <li>101 dated events + 21 year-round hubs</li>
                  <li>Designed for route planning before you arrive</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="wsb wsb-section alt">
        <div className="wsb-wrap">
          <div className="wsb-center">
            <div className="wsb-eyebrow">What you get</div>
            <h2>Two beautiful PDF guides for real family travel planning.</h2>
            <p>
              Not a random list. Not a forum thread. Not hours of scattered
              research. A clean, curated starting point for families who learn
              while traveling.
            </p>
          </div>

          <div className="wsb-feature-grid">
            <div className="wsb-feature wsb-result-card">
              <strong>Start with curated places instead of zero</strong>
              <p>
                Use the Atlas to quickly discover hubs, schools, camps,
                educational places, stays, retreats and communities around the
                world.
              </p>
            </div>

            <div className="wsb-feature wsb-result-card">
              <strong>See dates before your route is fixed</strong>
              <p>
                Use the Calendar to spot gatherings, camps and pop-ups early
                enough to plan your route around them.
              </p>
            </div>

            <div className="wsb-feature wsb-result-card">
              <strong>Plan for community, not just sightseeing</strong>
              <p>
                Shape your year around people, learning spaces and family-friendly
                opportunities — not just dots on a map.
              </p>
            </div>
          </div>

          <div className="wsb-showcase">
            <div className="wsb-showcase-main">
              <img
                src="/images/atlas/bundle_hero.jpg"
                alt="Worldschooling Atlas and Calendar bundle overview"
              />
            </div>

            <div className="wsb-showcase-side">
              <img
                src="/images/atlas/calendar-open.jpg"
                alt="Open Worldschooling Calendar pages"
              />
              <img
                src="/images/atlas/mockup14.jpg"
                alt="Open Worldschooling Atlas pages"
              />
              <img
                src="/images/atlas/WS_calendar_2.jpg"
                alt="Worldschooling Calendar travel mockup"
              />
              <img
                src="/images/atlas/mockup17.jpg"
                alt="Worldschooling Atlas country overview mockup"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <section className="wsb wsb-section">
        <div className="wsb-wrap">
          <div className="wsb-center">
            <div className="wsb-eyebrow">Who it is for</div>
            <h2>Made for families who actually travel this way.</h2>
            <p>
              If your trip is about learning, community, nature, culture and
              giving your children real-world experiences, these guides give you a
              much better starting point.
            </p>
          </div>

          <div className="wsb-feature-grid">
            <div className="wsb-feature">
              <strong>For slow travelers</strong>
              <p>
                Families who don&rsquo;t just want to see places, but stay long
                enough to connect, learn and settle into a rhythm.
              </p>
            </div>

            <div className="wsb-feature">
              <strong>For homeschoolers</strong>
              <p>
                Find places where learning happens through people, projects,
                nature, culture, language and community.
              </p>
            </div>

            <div className="wsb-feature">
              <strong>For worldschoolers</strong>
              <p>
                Plan your year around hubs, camps, pop-ups, retreats and other
                family-friendly worldschooling opportunities.
              </p>
            </div>
          </div>

          <div className="wsb-soft-note">
            <p>
              <strong>Built from the road:</strong> The guides are made for the
              kind of planning traveling families really do — balancing route,
              weather, community, learning opportunities and the question:
              &ldquo;Where will other families actually be?&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="wsb wsb-section alt wsb-price-anchor" id="pricing">
        <div className="wsb-wrap">
          <div className="wsb-center">
            <div className="wsb-eyebrow">Choose your planning set</div>
            <h2>Get the bundle — or start with one guide.</h2>
            <p>
              The bundle is the easiest starting point if you are planning a real
              route: the Atlas gives you places, the Calendar gives you timing.
            </p>
          </div>

          <div className="wsb-card-grid">
            <div className="wsb-product-card">
              <img
                className="wsb-product-img"
                src="/images/atlas/mockup18.jpg"
                alt="Worldschooling Atlas 2026 mockup"
              />
              <span className="wsb-label">Where to go</span>
              <h3>Worldschooling Atlas 2026</h3>
              <div className="wsb-price">
                <strong>$14</strong>
              </div>
              <p className="wsb-small">
                A curated field guide to worldschooling places around the world.
              </p>
              <ul className="wsb-list">
                <li>333+ worldschooling places</li>
                <li>70+ countries</li>
                <li>12 useful categories</li>
                <li>Schools, hubs, camps, retreats, accommodations and more</li>
              </ul>
              <a
                className="wsb-btn wsb-btn-secondary lemonsqueezy-button"
                href={LEMON_CHECKOUT.atlas}
                data-ls-product="atlas"
              >
                Buy Atlas only
              </a>
            </div>

            <div className="wsb-product-card featured">
              <span className="wsb-label">Recommended bundle</span>
              <img
                className="wsb-product-img"
                src="/images/atlas/worldschooling_bundle_1.jpg"
                alt="Worldschooling Atlas and Calendar bundle"
              />
              <h3>Atlas + Calendar Bundle</h3>
              <div className="wsb-price">
                <s>$23</s>
                <strong>$19</strong>
              </div>
              <p className="wsb-small">
                The complete planning set: find the right places and plan around
                the right dates.
              </p>
              <ul className="wsb-list">
                <li>Worldschooling Atlas 2026 included</li>
                <li>Worldschooling Calendar 2026/2027 included</li>
                <li>Save $4 compared to buying separately</li>
                <li>Perfect starting point for planning your year</li>
              </ul>
              <a
                className="wsb-btn wsb-btn-primary lemonsqueezy-button"
                href={LEMON_CHECKOUT.bundle}
                data-ls-product="bundle"
              >
                Get Atlas + Calendar
              </a>
            </div>

            <div className="wsb-product-card">
              <img
                className="wsb-product-img"
                src="/images/atlas/worldschooling-calendar_1.jpg"
                alt="Worldschooling Calendar 2026 2027 mockup"
              />
              <span className="wsb-label">When to be there</span>
              <h3>Worldschooling Calendar 2026/2027</h3>
              <div className="wsb-price">
                <strong>$9</strong>
              </div>
              <p className="wsb-small">
                A date-based guide to hubs, camps, retreats, gatherings and
                pop-ups.
              </p>
              <ul className="wsb-list">
                <li>12 months from June 2026 to June 2027</li>
                <li>100+ dated events</li>
                <li>51 countries</li>
                <li>Plus year-round hubs at the end</li>
              </ul>
              <a
                className="wsb-btn wsb-btn-secondary lemonsqueezy-button"
                href={LEMON_CHECKOUT.calendar}
                data-ls-product="calendar"
              >
                Buy Calendar only
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ATLAS DETAIL */}
      <section className="wsb wsb-section">
        <div className="wsb-wrap">
          <div className="wsb-split">
            <div className="wsb-img-stack">
              <img
                src="/images/atlas/mockup14.jpg"
                alt="Open Worldschooling Atlas pages"
              />
            </div>

            <div>
              <span className="wsb-kicker">Worldschooling Atlas 2026</span>
              <h2>A curated starting point for finding the right places.</h2>
              <p>
                The Atlas helps you discover places that are actually relevant for
                traveling families: worldschooling hubs, schools, family camps,
                educational places, museums, retreats, accommodations, communities
                and more.
              </p>
              <ul className="wsb-list">
                <li>333+ places in 70+ countries</li>
                <li>12 categories for real family travel</li>
                <li>Country sections and detailed place cards</li>
                <li>Useful links and contact details where available</li>
              </ul>

              <div className="wsb-btns">
                <a
                  className="wsb-btn wsb-btn-primary lemonsqueezy-button"
                  href={LEMON_CHECKOUT.bundle}
                  data-ls-product="bundle"
                >
                  Get it in the Bundle
                </a>
                <a
                  className="wsb-btn wsb-btn-secondary lemonsqueezy-button"
                  href={LEMON_CHECKOUT.atlas}
                  data-ls-product="atlas"
                >
                  Atlas only · $14
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALENDAR DETAIL */}
      <section className="wsb wsb-section alt">
        <div className="wsb-wrap">
          <div className="wsb-split">
            <div>
              <span className="wsb-kicker">
                Worldschooling Calendar 2026/2027
              </span>
              <h2>The date-based guide to what&rsquo;s happening when.</h2>
              <p>
                The Calendar helps you plan around real events instead of
                guessing. Browse month by month and see which hubs, camps,
                retreats, pop-ups and gatherings overlap with your route.
              </p>
              <ul className="wsb-list">
                <li>12 months from June 2026 to June 2027</li>
                <li>100+ dated events across 51 countries</li>
                <li>Month overview plus event cards</li>
                <li>Year-round hubs listed separately</li>
              </ul>

              <div className="wsb-btns">
                <a
                  className="wsb-btn wsb-btn-primary lemonsqueezy-button"
                  href={LEMON_CHECKOUT.bundle}
                  data-ls-product="bundle"
                >
                  Get it in the Bundle
                </a>
                <a
                  className="wsb-btn wsb-btn-secondary lemonsqueezy-button"
                  href={LEMON_CHECKOUT.calendar}
                  data-ls-product="calendar"
                >
                  Calendar only · $9
                </a>
              </div>
            </div>

            <div className="wsb-img-stack">
              <img
                src="/images/atlas/calendar-open.jpg"
                alt="Open Worldschooling Calendar pages"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wsb wsb-section" id="faq">
        <div className="wsb-wrap">
          <div className="wsb-center">
            <div className="wsb-eyebrow">FAQ</div>
            <h2>Good to know before you buy.</h2>
          </div>

          <div className="wsb-faq">
            <div className="wsb-faq-item">
              <div className="wsb-faq-head">
                <span className="wsb-faq-icon">⬚</span>
                <strong>Is this a physical book?</strong>
              </div>
              <p>
                No. The Atlas and Calendar are digital PDF guides. You receive
                access after checkout and can use them on your phone, tablet or
                laptop.
              </p>
            </div>

            <div className="wsb-faq-item">
              <div className="wsb-faq-head">
                <span className="wsb-faq-icon">◎</span>
                <strong>What is the difference between Atlas and Calendar?</strong>
              </div>
              <p>
                The Atlas is organized mainly by country and place. The Calendar
                is organized by date, so you can see which hubs, camps, retreats
                and gatherings happen in each month.
              </p>
            </div>

            <div className="wsb-faq-item">
              <div className="wsb-faq-head">
                <span className="wsb-faq-icon">💻</span>
                <strong>How do I open the guides?</strong>
              </div>
              <p>
                The files are standard PDF documents. You can open them with
                Preview on Mac, Adobe Acrobat or your default PDF viewer on
                Microsoft Windows, and they also work great on iPhone, iPad and
                Android devices.
              </p>
            </div>

            <div className="wsb-faq-item">
              <div className="wsb-faq-head">
                <span className="wsb-faq-icon">📅</span>
                <strong>Are the dates guaranteed?</strong>
              </div>
              <p>
                Dates are sourced from official websites and hub listings, but
                families should always confirm details directly with organisers
                before booking travel.
              </p>
            </div>

            <div className="wsb-faq-item">
              <div className="wsb-faq-head">
                <span className="wsb-faq-icon">👨‍👩‍👧‍👦</span>
                <strong>Who is this for?</strong>
              </div>
              <p>
                Traveling families, homeschoolers, worldschoolers, digital nomad
                families and anyone looking for community, learning spaces and
                family-friendly stops around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="wsb wsb-final">
        <div className="wsb-wrap">
          <div className="wsb-final-box">
            <div>
              <div className="wsb-eyebrow">Best value</div>
              <h2>Get both guides and start planning with clarity.</h2>
              <p style={{ marginTop: 22 }}>
                The Worldschooling Atlas and Calendar work best together: one
                helps you discover meaningful places, the other helps you plan
                around real dates.
              </p>
              <div className="wsb-price" style={{ marginTop: 28 }}>
                <s>$23</s>
                <strong>$19</strong>
              </div>

              <div className="wsb-btns">
                <a
                  className="wsb-btn wsb-btn-primary lemonsqueezy-button"
                  href={LEMON_CHECKOUT.bundle}
                  data-ls-product="bundle"
                >
                  Get Atlas + Calendar Bundle
                </a>
                <a className="wsb-btn wsb-btn-secondary" href="#pricing">
                  Compare options
                </a>
              </div>

              <div className="wsb-final-trust">
                <div className="wsb-final-trust-item">
                  <span className="wsb-final-trust-icon">⬇</span>
                  <span>Instant PDF download</span>
                </div>
                <div className="wsb-final-trust-item">
                  <span className="wsb-final-trust-icon">🔒</span>
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>

            <img
              src="/images/atlas/worldschooling_bundle_1.jpg"
              alt="Worldschooling Atlas and Calendar bundle"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
