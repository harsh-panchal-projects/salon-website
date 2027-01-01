import Image from "next/image";
import Experience from "@/components/experience/experience";
import MobileMenu from "@/components/mobile-menu";
import SiteHeader from "@/components/site-header";
import styles from "./page.module.css";

const businessBenefits = [
  [
    "Appointments & walk-ins",
    "Give planned visits and the people who walk through your door a place in the same day.",
  ],
  [
    "People & pay",
    "Keep staff records, salaries and commissions connected to the work behind them.",
  ],
  [
    "Billing & your daily picture",
    "Bring checkout, payment records, income and expenses into view.",
  ],
  [
    "A clearer conversation",
    "WhatsApp and voice confirmations are planned to help with customer communication.",
  ],
] as const;

const categories = [
  {
    name: "Salons",
    detail: "Every cut. Every colour.",
    image: "/tlc/salon-atmosphere.webp",
    alt: "A sunlit salon with a warm leather chair and rounded mirror",
    style: styles.categorySalon,
  },
  {
    name: "Barbers",
    detail: "Care in every detail.",
    image: "/tlc/editorial/barber.webp",
    alt: "A barber arranging a client's short hair with a comb",
    style: styles.categoryBarber,
  },
  {
    name: "Beauty parlours",
    detail: "Space for a little care.",
    image: "/tlc/care-atmosphere.webp",
    alt: "A beauty professional gently arranging a client's dark hair",
    style: styles.categoryBeauty,
  },
  {
    name: "Nail studios",
    detail: "Small details. Personal style.",
    image: "/tlc/editorial/nails.webp",
    alt: "A nail professional carefully shaping a client's natural nails",
    style: styles.categoryNails,
  },
  {
    name: "Tattoo studios",
    detail: "Craft that stays with you.",
    image: "/tlc/editorial/tattoo.webp",
    alt: "An artist preparing a botanical tattoo design at a warm studio workbench",
    style: styles.categoryTattoo,
  },
] as const;

export default function Home() {
  return (
    <>
      <a className={styles.skip} href="#platform">
        Skip experience
      </a>
      <SiteHeader className={styles.header}>
        <a
          href="#experience"
          className={styles.brand}
          aria-label="The Look Circle — home"
        >
          <Image
            src="/tlc/wordmark.png"
            width={621}
            height={130}
            alt="The Look Circle"
            preload
          />
        </a>
        <nav aria-label="Main navigation" className={styles.nav}>
          <a href="#experience">The Experience</a>
          <a href="#platform">The Platform</a>
          <a href="#connect" className={styles.connect}>
            Connect with us <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <MobileMenu className={styles.mobileMenu} />
      </SiteHeader>
      <main>
        <Experience />
        <section
          className={styles.overview}
          id="platform"
          aria-labelledby="platform-title"
        >
          <div className={styles.overviewLead}>
            <p className={styles.eyebrow}>
              THE PLATFORM / ONE CONNECTED CIRCLE
            </p>
            <h2 id="platform-title">
              Beauty,
              <br />
              <em>connected.</em>
            </h2>
            <div className={styles.overviewIntro}>
              <p>
                Behind every appointment is a business, a professional and
                someone making time for themselves. We’re building The Look
                Circle to bring them together.
              </p>
            </div>
          </div>
          <div className={styles.overviewConnections}>
            <a href="#business">
              <span>FOR BUSINESS OWNERS</span>
              <p>
                More room for your craft.
                <br />A clearer way to run your day.
              </p>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#customers">
              <span>FOR CUSTOMERS</span>
              <p>
                Your next moment of care.
                <br />A simpler way to find it.
              </p>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section
          className={`${styles.editorial} ${styles.business}`}
          id="business"
          aria-labelledby="business-title"
        >
          <figure className={styles.businessVisual}>
            <div className={styles.businessPhoto}>
              <Image
                src="/tlc/care-atmosphere.webp"
                alt="A stylist's hands gently arranging a client's hair in a softly lit salon"
                fill
                sizes="(max-width: 900px) 100vw, 54vw"
              />
            </div>
            <div className={styles.workspaceInset}>
              <Image
                src="/tlc/screens/workspace-calendar.webp"
                alt="Original TLC owner workspace preview with appointments arranged by professional"
                width={1280}
                height={820}
                sizes="(max-width: 600px) 75vw, 33vw"
              />
            </div>
            <figcaption>
              THE CRAFT, AND THE DAY BEHIND IT.
              <span>Original product preview · Illustrative records</span>
            </figcaption>
          </figure>
          <div className={styles.editorialCopy}>
            <p className={styles.eyebrow}>
              FOR BUSINESSES / BUILT AROUND YOUR DAY
            </p>
            <h2 id="business-title">
              Your craft deserves
              <br />
              <em>your attention.</em>
            </h2>
            <p className={styles.sectionDescription}>
              The chair is where your work comes to life. We’re building a
              connected workspace for the appointments, people and daily
              decisions around it.
            </p>
            <ul className={styles.businessBenefits}>
              {businessBenefits.map(([title, description]) => (
                <li key={title}>
                  <span aria-hidden="true">↗</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a className={styles.textLink} href="#connect">
              Tell us about your business <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section
          className={`${styles.editorial} ${styles.customers}`}
          id="customers"
          aria-labelledby="customers-title"
        >
          <div className={styles.editorialCopy}>
            <p className={styles.eyebrow}>
              FOR CUSTOMERS / FIND YOUR NEXT MOMENT
            </p>
            <h2 id="customers-title">
              A little time.
              <br />
              <em>Just for you.</em>
            </h2>
            <p className={styles.sectionDescription}>
              A familiar stylist. A new studio. A service that feels right. The
              customer side of TLC is being built to help you discover beauty
              and grooming businesses and plan your next visit.
            </p>
            <ol className={styles.customerSteps}>
              <li>
                <span>01</span>
                <div>
                  <h3>Discover your place</h3>
                  <p>
                    Explore local businesses and find a studio for your next
                    visit.
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Explore the services</h3>
                  <p>Find the care that feels right for you.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Choose your time</h3>
                  <p>Plan your appointment around the availability shown.</p>
                </div>
              </li>
              <li>
                <span>04</span>
                <div>
                  <h3>Look forward to your visit</h3>
                  <p>
                    A booking experience connected to the business caring for
                    you.
                  </p>
                </div>
              </li>
            </ol>
            <p className={styles.developmentNote}>
              Planned customer experience. Marketplace bookings are not open
              yet.
            </p>
          </div>
          <figure className={styles.customerVisual}>
            <div className={styles.customerPhoto}>
              <Image
                src="/tlc/salon-atmosphere.webp"
                alt="A quiet salon chair waiting beside a mirror in warm afternoon light"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className={styles.customerScreen}>
              <Image
                src="/tlc/screens/discovery.webp"
                alt="Original TLC customer discovery preview showing a sample upcoming visit and local studios"
                width={780}
                height={1640}
                sizes="(max-width: 600px) 50vw, 240px"
              />
            </div>
            <figcaption>
              FROM FINDING YOUR PLACE TO MAKING TIME.
              <span>Original product preview · Fictional listings</span>
            </figcaption>
          </figure>
        </section>

        <section
          className={styles.categories}
          id="categories"
          aria-labelledby="categories-title"
        >
          <div className={styles.categoryHeading}>
            <p className={styles.eyebrow}>MANY CRAFTS / ONE CIRCLE</p>
            <h2 id="categories-title">
              For the places
              <br />
              <em>that make us feel like ourselves.</em>
            </h2>
            <p>
              From salons and barber shops to beauty parlours, nail studios and
              tattoo studios, we’re building for the people behind beauty and
              grooming.
            </p>
          </div>
          <div className={styles.categoryMosaic}>
            {categories.map((category) => (
              <figure
                key={category.name}
                className={`${styles.categoryPhoto} ${category.style}`}
              >
                <div>
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 22vw"
                  />
                </div>
                <figcaption>
                  <h3>{category.name}</h3>
                  <p>{category.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.photographyNote}>
            Illustrative photography. The businesses and people shown are not
            TLC partner endorsements.
          </p>
        </section>

        <section
          className={styles.languages}
          id="languages"
          aria-labelledby="languages-title"
        >
          <p className={styles.eyebrow}>FAMILIAR WORDS / A SHARED EXPERIENCE</p>
          <h2 id="languages-title">
            Three languages.
            <br />
            <em>One experience.</em>
          </h2>
          <ul aria-label="Planned product languages">
            <li lang="en">English</li>
            <li lang="hi">हिंदी</li>
            <li lang="gu">ગુજરાતી</li>
          </ul>
          <p>
            We’re building TLC with planned product support for English, Hindi
            and Gujarati, so more owners, professionals and customers can feel
            at home.
          </p>
        </section>

        <section
          className={styles.contact}
          id="connect"
          aria-labelledby="contact-title"
        >
          <div className={styles.contactBody}>
            <div>
              <p className={styles.eyebrow}>
                GOOD THINGS START WITH A CONVERSATION
              </p>
              <h2 id="contact-title">
                Let’s talk about
                <br />
                <em>your business.</em>
              </h2>
              <p className={styles.contactDescription}>
                Tell us about your business, your day and what would make it
                easier. Your perspective can help shape what we’re building.
              </p>
            </div>
            <div className={styles.contactLinks}>
              <a
                href="https://wa.me/917874276131"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <span className={styles.contactLabel}>WHATSAPP</span>
                  <span>+91 78742 76131</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="mailto:thelookcircle@gmail.com">
                <span>
                  <span className={styles.contactLabel}>EMAIL</span>
                  <span>thelookcircle@gmail.com</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://www.instagram.com/thelookcircle.official/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <span className={styles.contactLabel}>INSTAGRAM</span>
                  <span>@thelookcircle.official</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <footer className={styles.footer}>
            <div className={styles.footerIdentity}>
              <span className={styles.status}>
                <i aria-hidden="true" /> Product in development
              </span>
              <span>CONSIDERED WITH CARE. MADE FOR YOUR EVERYDAY.</span>
            </div>
            <span>Beauty & grooming. Business & community.</span>
            <a href="#experience">Back to the experience ↑</a>
          </footer>
        </section>
      </main>
    </>
  );
}
