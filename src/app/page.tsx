import type { Metadata } from "next";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "@/styles/homepage.css";

export const metadata: Metadata = {
  title: "Homepage - LinkEase",
  description:
    "This App brings Families together. It has never been easier to catch up with other families while traveling.",
};

export default function HomePage() {
  return (
    <div className="le-homepage-wrap">
      <SiteHeader ctaHref="#download" />

      <section className="le-section le-hero-section">
        <div className="le-hero-glow le-hero-glow-one" />
        <div className="le-hero-glow le-hero-glow-two" />

        <div className="le-container le-hero">
          <div className="le-hero-copy">
            <div className="le-eyebrow">
              The community app for traveling families
            </div>

            <h1 className="le-h1">
              Connect with other{" "}
              <span className="le-teal">traveling families.</span>
            </h1>

            <p className="le-p le-lead">
              LinkEase helps worldschoolers, digital nomad families, backpacker
              families, sailing families and long-term traveling families find
              each other, plan around real routes and discover family-friendly
              places around the world.
            </p>

            <div className="le-buttons">
              <a className="le-btn le-btn-primary" href="#download">
                Download the app
              </a>
              <a className="le-btn le-btn-secondary" href="#features">
                See what LinkEase does
              </a>
            </div>

            <AppStoreButtons />

            <div className="le-stats">
              <div className="le-stat">
                <strong>1,300+</strong>
                <span>families already on the map</span>
              </div>
              <div className="le-stat">
                <strong>130+</strong>
                <span>curated worldschooling places</span>
              </div>
              <div className="le-stat">
                <strong>100+</strong>
                <span>hubs, camps and events</span>
              </div>
            </div>
          </div>

          <div className="le-hero-visual">
            <img
              src="/images/mockups/familys.png"
              alt="LinkEase app map, family profile and Road Pulse mockup"
            />
          </div>
        </div>
      </section>

      <section className="le-section le-section-small" id="features">
        <div className="le-container">
          <div className="le-centered">
            <div className="le-eyebrow">Built for how families actually travel</div>
            <h2 className="le-h2">Less searching. More meeting.</h2>
            <p className="le-p le-lead">
              LinkEase brings the scattered parts of family travel into one
              place: people, routes, places, groups, hubs and helpful updates.
            </p>
          </div>

          <div className="le-feature-grid">
            <div className="le-feature-card">
              <div className="le-icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <h3 className="le-h3">Find families nearby</h3>
              <p className="le-p">
                Explore the live map, browse families in a list and find kids
                with similar ages, interests and travel styles.
              </p>
            </div>

            <div className="le-feature-card">
              <div className="le-icon orange">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </div>
              <h3 className="le-h3">Plan future meetups</h3>
              <p className="le-p">
                Add your route and discover who might be in the same region
                later — before your plans are already fixed.
              </p>
            </div>

            <div className="le-feature-card">
              <div className="le-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2" />
                </svg>
              </div>
              <h3 className="le-h3">Discover family places</h3>
              <p className="le-p">
                Find hubs, schools, camps, cafes, communities and family-friendly
                stops collected for traveling families.
              </p>
            </div>

            <div className="le-feature-card">
              <div className="le-icon orange">
                <svg viewBox="0 0 24 24">
                  <path d="M12 4c-2.8 0-5 2-5 4.5V13L5 16h14l-2-3V8.5C17 6 14.8 4 12 4Z" />
                  <path d="M10 18h4" />
                  <circle cx="17" cy="5" r="2" />
                </svg>
              </div>
              <h3 className="le-h3">Get relevant updates</h3>
              <p className="le-p">
                Road Pulse surfaces what matters around you: nearby families,
                useful places, route matches and fresh community activity.
              </p>
            </div>

            <div className="le-feature-card">
              <div className="le-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M17 8H8a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1l2 2v-2h6a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3Z" />
                  <path d="M19 4H10a2 2 0 0 0-2 2v1" />
                  <path d="M9 11h5" />
                  <path d="M9 14h3" />
                </svg>
              </div>
              <h3 className="le-h3">Join groups and chats</h3>
              <p className="le-p">
                Use private messages, group chats and community topics to plan
                meetups, ask questions and share local tips.
              </p>
            </div>

            <div className="le-feature-card">
              <div className="le-icon orange">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="le-h3">Stay privacy-first</h3>
              <p className="le-p">
                Your location is approximate, visibility is controllable and
                LinkEase is built around trust between real families.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="le-section le-social-proof">
        <div className="le-container">
          <div className="le-social-proof-inner">
            <div className="le-centered">
              <div className="le-eyebrow">Loved by traveling families</div>
              <h2 className="le-h2">Real feedback from the road.</h2>
              <p className="le-p le-lead">
                Real comments from families who downloaded, tested, recommended
                and started using LinkEase on the road.
              </p>
            </div>

            <div className="le-testimonial-grid">
              <div className="le-testimonial-card featured">
                <div className="le-testimonial-stars">★★★★★</div>
                <p className="le-testimonial-quote">
                  &ldquo;wow I just downloaded - you&rsquo;ve creating something
                  amazing.&rdquo;
                </p>
                <div className="le-testimonial-meta">
                  <span className="le-testimonial-avatar">TF</span>
                  <span>Traveling family · Social media</span>
                </div>
              </div>

              <div className="le-testimonial-card">
                <div className="le-testimonial-stars">★★★★★</div>
                <p className="le-testimonial-quote">
                  &ldquo;This app just keeps getting better and better. You are
                  obviously putting alot of effort into it. Thank you for this
                  great resource!&rdquo;
                </p>
                <div className="le-testimonial-meta">
                  <span className="le-testimonial-avatar">WP</span>
                  <span>Worldschooling parent · Social media</span>
                </div>
              </div>

              <div className="le-testimonial-card">
                <div className="le-testimonial-stars">★★★★★</div>
                <p className="le-testimonial-quote">
                  &ldquo;Cool app, just what we Travel families need. I&rsquo;ve
                  joined a few days ago, many families already on there 💪🙏&rdquo;
                </p>
                <div className="le-testimonial-meta">
                  <span className="le-testimonial-avatar">RF</span>
                  <span>Roadschooling family · Facebook comment</span>
                </div>
              </div>

              <div className="le-testimonial-card">
                <div className="le-testimonial-stars">★★★★★</div>
                <p className="le-testimonial-quote">
                  &ldquo;I&apos;m happy to recommend link ease. Whilst still in
                  it&apos;s infancy, this is a great idea and a great way to
                  connect worldschooling families.&rdquo;
                </p>
                <div className="le-testimonial-meta">
                  <span className="le-testimonial-avatar">WF</span>
                  <span>Worldschooling family · Facebook comment</span>
                </div>
              </div>

              <div className="le-testimonial-card">
                <div className="le-testimonial-stars">★★★★★</div>
                <p className="le-testimonial-quote">
                  &ldquo;Excellent, I am sure my kids will love it ! Your app is
                  amazing !&rdquo;
                </p>
                <div className="le-testimonial-meta">
                  <span className="le-testimonial-avatar">FM</span>
                  <span>Family member · Private message</span>
                </div>
              </div>

              <div className="le-testimonial-card featured">
                <div className="le-testimonial-stars">★★★★★</div>
                <p className="le-testimonial-quote">
                  &ldquo;I&apos;ve been using the app since this past winter and
                  have met several other traveling families through it. Our
                  family is about to meet up with another family through the app.
                  Nice job with the app.&rdquo;
                </p>
                <div className="le-testimonial-meta">
                  <span className="le-testimonial-avatar">FT</span>
                  <span>Full-time travel family · Facebook comment</span>
                </div>
              </div>
            </div>

            <div className="le-proof-strip">
              <div className="le-proof-pill">
                <span>✓</span> Real families
              </div>
              <div className="le-proof-pill">
                <span>✓</span> Real meetups
              </div>
              <div className="le-proof-pill">
                <span>✓</span> Worldschooling friendly
              </div>
              <div className="le-proof-pill">
                <span>✓</span> Built from community feedback
              </div>
              <div className="le-proof-pill">
                <span>✓</span> Community idea driven
              </div>
              <div className="le-proof-pill">
                <span>✓</span> 100% personal support
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="le-section">
        <div className="le-container le-split">
          <div className="le-visual">
            <img
              src="/images/mockups/filters.png"
              alt="LinkEase map and filters mockup"
            />
          </div>

          <div className="le-copy">
            <div className="le-eyebrow">Live map + future route planning</div>
            <h2 className="le-h2">See who is near you — and who will be soon.</h2>
            <p className="le-p le-lead">
              Most travel communities only tell you what is happening right now.
              LinkEase helps you look ahead: where families are today, where they
              plan to go and where your routes might overlap.
            </p>

            <div className="le-check-list">
              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Filter by what matters</h3>
                  <p className="le-p">
                    Country, language, travel style, interests, kids&rsquo; ages
                    and more.
                  </p>
                </div>
              </div>

              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Use your route as a social layer</h3>
                  <p className="le-p">
                    Plan meetups before you arrive instead of hoping someone is
                    nearby.
                  </p>
                </div>
              </div>

              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Jump from map to conversation</h3>
                  <p className="le-p">
                    Open profiles, send messages and turn a dot on the map into a
                    real meetup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="le-route-panel">
        <div className="le-copy">
          <div className="le-eyebrow">Your family travel timeline</div>
          <h2 className="le-h2 le-white">
            From &ldquo;Where next?&rdquo; to &ldquo;Who is there?&rdquo;
          </h2>
          <p className="le-p le-light-text le-lead">
            LinkEase turns route planning into connection planning: add where you
            are going, discover overlaps and get a clearer picture of your next
            stop.
          </p>
        </div>

        <div className="le-route-mockup">
          <img
            src="/images/mockups/routeplanner.png"
            alt="LinkEase AI route planner mockup"
          />

          <div className="le-route-steps">
            <div className="le-route-step">
              <span className="le-step-number">1</span>
              <div>
                <strong>Add your plan</strong>
                <span>Today, next week or the bigger route ahead.</span>
              </div>
              <span className="le-route-pill">Route</span>
            </div>

            <div className="le-route-step">
              <span className="le-step-number">2</span>
              <div>
                <strong>Find route matches</strong>
                <span>Families, hubs and places that fit your timing.</span>
              </div>
              <span className="le-route-pill">Match</span>
            </div>

            <div className="le-route-step">
              <span className="le-step-number">3</span>
              <div>
                <strong>Meet intentionally</strong>
                <span>Send a message, save a place or join the right group.</span>
              </div>
              <span className="le-route-pill">Meet</span>
            </div>
          </div>
        </div>
      </section>

      <section className="le-section">
        <div className="le-container">
          <div className="le-atlas-card">
            <div className="le-visual">
              <img
                src="/images/mockups/places.png"
                alt="LinkEase places and atlas mockup"
              />
            </div>

            <div className="le-copy">
              <div className="le-eyebrow">
                Atlas + Calendar inside the app ecosystem
              </div>
              <h2 className="le-h2">Plan around places, dates and community.</h2>
              <p className="le-p le-lead">
                The Worldschooling Atlas shows where to go. The Calendar shows
                when to be there. LinkEase brings that thinking into the app:
                discover places, save hubs and connect with families on the way.
              </p>

              <div className="le-buttons">
                <a className="le-btn le-btn-primary" href="/worldschoolingatlas/">
                  See Atlas &amp; Calendar
                </a>
                <a className="le-btn le-btn-secondary" href="#download">
                  Download LinkEase
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="le-section">
        <div className="le-container le-split reverse">
          <div className="le-copy">
            <div className="le-eyebrow">Real family profiles</div>
            <h2 className="le-h2">Find families your kids could actually meet.</h2>
            <p className="le-p le-lead">
              Profiles show children&rsquo;s ages, languages, interests and what a
              family is looking for — so a random dot on the map becomes a real
              connection.
            </p>

            <div className="le-check-list">
              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Age and language context</h3>
                  <p className="le-p">
                    Quickly understand whether a meetup could fit your family.
                  </p>
                </div>
              </div>

              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Message or view profile</h3>
                  <p className="le-p">
                    Move from discovery to conversation without leaving the app.
                  </p>
                </div>
              </div>

              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Nearby families carousel</h3>
                  <p className="le-p">
                    Keep browsing families in the same area directly from the
                    map.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="le-visual">
            <img
              src="/images/mockups/familyprofile.png"
              alt="LinkEase family profile mockup"
            />
          </div>
        </div>
      </section>

      <section className="le-section">
        <div className="le-container le-split">
          <div className="le-copy">
            <div className="le-eyebrow">Community without chaos</div>
            <h2 className="le-h2">
              Groups, feed and private messages in one place.
            </h2>
            <p className="le-p le-lead">
              Ask who is around, join location groups, share a travel post or move
              into a private chat when a meetup makes sense.
            </p>

            <div className="le-check-list">
              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Groups by location</h3>
                  <p className="le-p">
                    Find active families in Bansko, Thailand, Gran Canaria and
                    other hubs.
                  </p>
                </div>
              </div>

              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Community feed</h3>
                  <p className="le-p">
                    Share plans, ask who is nearby and discover families looking
                    to meet.
                  </p>
                </div>
              </div>

              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Private chats</h3>
                  <p className="le-p">
                    Keep meetup planning direct, simple and inside LinkEase.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="le-visual">
            <img
              src="/images/mockups/community.png"
              alt="LinkEase community and chat mockup"
            />
          </div>
        </div>
      </section>

      <section className="le-section">
        <div className="le-container le-split reverse">
          <div className="le-copy">
            <div className="le-eyebrow">Offers + family value</div>
            <h2 className="le-h2">More reasons to open LinkEase on the road.</h2>
            <p className="le-p le-lead">
              Partner offers and kids missions add practical value beyond the map:
              helpful discounts for parents and playful learning moments for
              children.
            </p>

            <div className="le-check-list">
              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Relevant partner offers</h3>
                  <p className="le-p">
                    Education, travel, parenting and business offers for
                    traveling families.
                  </p>
                </div>
              </div>

              <div className="le-check-card">
                <span className="le-check">✓</span>
                <div>
                  <h3 className="le-h3">Kids missions</h3>
                  <p className="le-p">
                    Nature, animals, science, culture and mindfulness activities
                    inside the app.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="le-visual">
            <img
              src="/images/mockups/learning.png"
              alt="LinkEase offers and kids learning mockup"
            />
          </div>
        </div>
      </section>

      <section className="le-section le-section-small">
        <div className="le-container">
          <div className="le-centered">
            <div className="le-eyebrow">Trust matters</div>
            <h2 className="le-h2">
              Made for real families, not anonymous scrolling.
            </h2>
            <p className="le-p le-lead">
              Traveling families share sensitive context: where they are, where
              they go and who their children might meet. LinkEase keeps that in
              mind from the first screen.
            </p>
          </div>

          <div className="le-trust-grid">
            <div className="le-trust-card">
              <h3 className="le-h3">Approximate location</h3>
              <p className="le-p">
                Families can connect without exposing exact coordinates. Location
                sharing is designed to support meetups while protecting privacy.
              </p>
            </div>

            <div className="le-trust-card">
              <h3 className="le-h3">Profiles create trust</h3>
              <p className="le-p">
                A real family profile helps members know who they are connecting
                with — and keeps the community more useful for everyone.
              </p>
            </div>

            <div className="le-trust-card">
              <h3 className="le-h3">No noisy feed trap</h3>
              <p className="le-p">
                LinkEase is built for practical travel connection: find people,
                places, groups and route overlaps without manipulative ads.
              </p>
            </div>

            <div className="le-trust-card">
              <h3 className="le-h3">Community-first roadmap</h3>
              <p className="le-p">
                People list, places list, route matches, saved places, hub alerts
                and Road Pulse all point to the same goal: easier real-world
                meetups.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="le-cta" id="download">
        <h2 className="le-h2 le-white">Ready to connect on the road?</h2>
        <p className="le-p">
          Download LinkEase and find worldschoolers, digital nomad families,
          backpacker families, sailing families and traveling families around the
          world.
        </p>
        <AppStoreButtons />
      </section>

      <SiteFooter />
    </div>
  );
}
