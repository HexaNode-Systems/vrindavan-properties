const properties = [
  {
    name: "A quieter kind of home",
    category: "Residential concept",
    description: "An illustrative look at a warm, light-filled residence.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Sunlit contemporary living room with warm natural finishes",
  },
  {
    name: "Room to grow",
    category: "Residential concept",
    description: "A sample family home concept with thoughtful outdoor space.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Modern home opening onto a landscaped garden",
  },
  {
    name: "Made for what’s next",
    category: "Commercial concept",
    description: "A sample workspace concept for a changing business.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Bright contemporary office interior with shared workspace",
  },
];

const principles = [
  {
    number: "01",
    title: "Clarity at every step",
    description:
      "A property search should feel informed. We put clear details and useful context first.",
  },
  {
    number: "02",
    title: "A more personal approach",
    description:
      "Every move is different. The right next step starts with understanding what matters to you.",
  },
  {
    number: "03",
    title: "Space for possibility",
    description:
      "From a place to call home to a space to build a business, there is room for every next chapter.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.5 15.5 15 5M6 5h9v9" />
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M4 19.5 20 6l16 13.5v15H4v-15Z" />
        <path d="M14 34V22h12v12M4 19.5h32" />
      </svg>
    </span>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Vrindavan Properties home">
        <BrandMark />
        <span className="brand-name">
          Vrindavan
          <span>Properties</span>
        </span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#properties">Properties</a>
        <a href="#approach">Our approach</a>
        <a href="#about">About</a>
      </nav>
      <a className="header-cta" href="#contact">
        Get in touch <ArrowIcon />
      </a>
    </header>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function PropertyCard({
  name,
  category,
  description,
  image,
  imageAlt,
}: (typeof properties)[number]) {
  return (
    <article className="property-card">
      <div
        className="property-image"
        role="img"
        aria-label={imageAlt}
        style={{ backgroundImage: `url("${image}")` }}
      >
        <span className="sample-tag">Illustrative concept</span>
        <span className="property-arrow" aria-hidden="true">
          <ArrowIcon />
        </span>
      </div>
      <div className="property-copy">
        <p className="property-category">{category}</p>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

function PropertyTypeCard({
  label,
  title,
  description,
  image,
  imageAlt,
  id,
}: {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  id: string;
}) {
  return (
    <a className="type-card" id={id} href="#featured">
      <div
        className="type-image"
        role="img"
        aria-label={imageAlt}
        style={{ backgroundImage: `url("${image}")` }}
      />
      <div className="type-overlay" />
      <div className="type-copy">
        <span className="type-label">{label}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="text-link">
          Explore sample spaces <ArrowIcon />
        </span>
      </div>
    </a>
  );
}

function EnquiryForm() {
  return (
    <div className="enquiry-panel">
      <div className="enquiry-intro">
        <p className="eyebrow">Start a conversation</p>
        <h3>Tell us what you’re looking for.</h3>
        <p>
          Share a little about your plans. This sample form is ready to connect
          once a verified enquiry destination is provided.
        </p>
      </div>
      <form className="enquiry-form">
        <label>
          Your name
          <input type="text" name="name" placeholder="Name" autoComplete="name" />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>
        <label className="message-field">
          What would you like to find?
          <textarea
            name="message"
            placeholder="Tell us a little about the space you have in mind"
            rows={3}
          />
        </label>
        <button className="submit-button" type="button" disabled>
          Enquiry form preview
          <ArrowIcon />
        </button>
        <p className="form-note">
          Sample form only — submissions are not sent or stored.
        </p>
      </form>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="brand footer-brand" href="#top">
          <BrandMark />
          <span className="brand-name">
            Vrindavan
            <span>Properties</span>
          </span>
        </a>
        <p className="footer-note">
          Thoughtful spaces for the next chapter.
          <span>Property examples on this page are illustrative only.</span>
        </p>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#properties">Properties</a>
          <a href="#approach">Our approach</a>
          <a href="#about">About</a>
          <a href="#contact">Enquiries</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© Vrindavan Properties</span>
        <span>Sample website content — verify all details before publishing.</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-kicker">A thoughtful approach to property</p>
            <h1>
              Find a place
              <br />
              to <em>belong.</em>
            </h1>
            <p className="hero-description">
              Discover spaces for living, working, and everything you’re
              becoming.
            </p>
            <a className="hero-link" href="#properties">
              Explore the possibilities <ArrowIcon />
            </a>
          </div>
          <div className="search-wrap">
            <div className="search-panel">
              <label className="search-field">
                <span>Looking for</span>
                <select
                  defaultValue="Any property type"
                  aria-label="Property type"
                >
                  <option>Any property type</option>
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Land</option>
                </select>
              </label>
              <label className="search-field location-field">
                <span>Where</span>
                <input
                  type="search"
                  name="location"
                  placeholder="Enter a locality or landmark"
                  aria-label="Locality or landmark"
                />
              </label>
              <a className="search-button" href="#featured">
                Browse samples <ArrowIcon />
              </a>
            </div>
            <p className="search-note">
              Search preview · sample content, no live property inventory
            </p>
          </div>
          <span className="hero-index" aria-hidden="true">
            01 / 04
          </span>
        </section>

        <section className="featured-section section-pad" id="featured">
          <div className="section-topline">
            <SectionHeading
              eyebrow="A place for every possibility"
              title="Spaces worth coming home to."
              description="A glimpse of the kinds of places we can help you explore. Every example shown here is illustrative."
            />
            <a className="quiet-link" href="#contact">
              Enquire about a property <ArrowIcon />
            </a>
          </div>
          <div className="property-grid">
            {properties.map((property) => (
              <PropertyCard key={property.name} {...property} />
            ))}
          </div>
          <p className="sample-disclaimer">
            All property names and imagery are sample content, not active
            listings.
          </p>
        </section>

        <section className="types-section section-pad" id="properties">
          <div className="type-heading">
            <SectionHeading
              eyebrow="Find your kind of space"
              title="Made for the life you’re building."
              description="Whether you’re searching for a home or a place to do business, start with what feels right."
            />
          </div>
          <div className="type-grid">
            <PropertyTypeCard
              id="residential"
              label="Residential · sample category"
              title="A place to settle in."
              description="Explore illustrative ideas for a home that feels like yours."
              image="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85"
              imageAlt="Contemporary residential architecture with a garden"
            />
            <PropertyTypeCard
              id="commercial"
              label="Commercial · sample category"
              title="Room to make things happen."
              description="Imagine a considered setting for your next venture."
              image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85"
              imageAlt="Modern glass-fronted commercial building"
            />
          </div>
        </section>

        <section className="approach-section section-pad" id="approach">
          <div className="approach-heading">
            <SectionHeading
              eyebrow="The Vrindavan approach"
              title="Good decisions start with good understanding."
              description="Finding the right property is personal. A considered search makes space for the details that matter to you."
              light
            />
            <a className="light-link" href="#about">
              Get to know us <ArrowIcon />
            </a>
          </div>
          <div className="principle-list">
            {principles.map((principle) => (
              <article className="principle" key={principle.number}>
                <span className="principle-number">{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
                <span className="principle-plus" aria-hidden="true">
                  +
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-visual">
            <div
              className="about-image"
              role="img"
              aria-label="Quiet modern home framed by greenery"
              style={{
                backgroundImage:
                  'url("https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85")',
              }}
            />
            <span className="image-caption">
              A considered space, imagined.
            </span>
          </div>
          <div className="about-copy">
            <SectionHeading
              eyebrow="A little about us"
              title="A name with room to grow."
            />
            <p>
              Vrindavan Properties is a property brand in the making. This
              website introduces a thoughtful way to explore residential and
              commercial spaces, with room for verified listings and local
              expertise to take shape.
            </p>
            <p className="about-note">
              Company history, team details, and service information have not
              been provided yet and should be added before launch.
            </p>
            <a className="quiet-link" href="#contact">
              Begin a conversation <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-heading">
            <SectionHeading
              eyebrow="Your next chapter starts here"
              title="Let’s find your place."
              description="Tell us what you’re hoping to find. We’ll make room for the conversation."
              light
            />
          </div>
          <EnquiryForm />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
