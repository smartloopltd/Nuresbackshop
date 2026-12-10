import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  Clock3,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Store,
  Wheat,
} from 'lucide-react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'

const currentYear = new Date().getFullYear()
const businessAddress = 'Fasangasse 32/6, 1030 Wien, Austria'
const addressHref = `https://maps.google.com/?q=${encodeURIComponent(businessAddress)}`
const contactNumber = '+436605998584'
const contactNumberDisplay = '+43 660 5998584'
const telephoneHref = `tel:${contactNumber}`
const whatsappHref = 'https://wa.me/436605998584'

const translations = {
  de: {
    tagline: 'Mit Liebe gebacken in Wien',
    location: 'Wien, Österreich',
    languageLabel: 'Sprache auswählen',
    switchToEnglish: 'Switch language to English',
    switchToGerman: 'Sprache auf Deutsch umstellen',
    homeLabel: 'Nures Backshop – Startseite',
    navLabel: 'Hauptnavigation',
    navProducts: 'Unser Sortiment',
    navAbout: 'Über uns',
    navVisit: 'Besuch uns',
    footerTagline: 'Ein kleines Stück Glück, frisch aus dem Ofen.',
    footerContact: 'Kontakt',
    footerAddress: 'Fasangasse 32/6, 1030 Wien, Österreich',
    footerPhoneLabel: 'Telefon',
    legalNav: 'Rechtliche Informationen',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    heroEyebrow: 'Handwerk, das man schmeckt',
    heroTitle: 'Ein bisschen',
    heroEmphasis: 'Glück. Jeden Tag.',
    heroDescription:
      'Frisch gebackene Lieblingsstücke, liebevoll von Hand gemacht. Komm vorbei und gönn dir etwas Gutes.',
    explore: 'Entdecke unser Sortiment',
    heroAlt: 'Frisch gebackenes Gebäck in einer Bäckerei',
    fresh: 'Frisch',
    fromThe: 'aus dem',
    oven: 'Ofen',
    heroCaption: 'GUTES HANDWERK, GUTE ZUTATEN',
    introTitle: 'Gutes braucht Zeit.',
    introEmphasis: 'Und eine Prise Liebe.',
    introDescription:
      'Bei Nures Backshop steckt in jedem Bissen ein Stück echte Handarbeit. Wir backen frisch, mit Sorgfalt und mit Freude an kleinen Dingen, die den Tag schöner machen.',
    productsEyebrow: 'Aus unserer Backstube',
    productsTitle: 'Deine neuen',
    productsEmphasis: 'Lieblinge.',
    productsDescription:
      'Jeden Tag frisch gemacht – komm vorbei und finde dein süßes oder herzhaftes Lieblingsstück.',
    products: [
      {
        name: 'Torten mit Liebe',
        description: 'Für besondere Momente und kleine Feiern',
        alt: 'Festliche Torte mit cremiger Dekoration',
      },
      {
        name: 'Frisch aus dem Ofen',
        description: 'Knuspriges Gebäck, jeden Morgen',
        alt: 'Frisch gebackenes Brot und Gebäck',
      },
      {
        name: 'Süße Kleinigkeiten',
        description: 'Ein bisschen Glück für zwischendurch',
        alt: 'Feine kleine süße Köstlichkeiten',
      },
      {
        name: 'Frische Brötchen',
        description: 'Goldbraun, knusprig und frisch aus dem Ofen',
        alt: 'Sechs goldbraune Brötchen frisch aus dem Ofen',
      },
      {
        name: 'Blaubeer-Muffins',
        description: 'Locker gebacken mit fruchtigen Blaubeeren',
        alt: 'Frisch gebackene Blaubeer-Muffins',
      },
      {
        name: 'Knusprige Kekse',
        description: 'Handgemacht und goldbraun gebacken',
        alt: 'Goldbraune frisch gebackene Kekse',
      },
    ],
    visitEyebrow: 'Dein Lieblingsplatz in Wien',
    visitTitle: 'Schau vorbei.',
    visitEmphasis: 'Der Duft wartet schon.',
    visitDescription:
      'Ob für den schnellen Kaffee, ein frisches Kipferl oder eine Torte für deinen besonderen Tag – bei uns bist du herzlich willkommen.',
    visitAlt: 'Gemütlicher Blick in ein Café',
    photoTag: 'Wir freuen uns auf dich',
    directions: 'Route planen',
    openingDays: 'Mo – Sa',
    openingHours: 'Früh geöffnet, solange der Ofen warm ist',
    contactEyebrow: 'Für deine besonderen Momente',
    contactTitle: 'Eine Torte für',
    contactEmphasis: 'deinen Anlass?',
    contactDescription:
      'Geburtstag, Feier oder einfach so: Wir freuen uns, gemeinsam mit dir etwas Süßes zu planen.',
    callUs: 'Ruf uns an',
    whatsappContact: 'Schreib uns auf WhatsApp',
    cakesOnRequest: 'Torten auf Anfrage',
    bakedWithCare: 'Mit Sorgfalt gebacken',
    followUs: 'Folge uns',
    legal: {
      imprintTitle: 'Impressum',
      privacyTitle: 'Datenschutz',
      notice:
        'Hinweis: Diese Angaben sind Platzhalter und müssen vor Veröffentlichung durch geprüfte Unternehmens- und Kontaktdaten ersetzt werden.',
      imprintSections: [
        {
          heading: 'Medieninhaber und Betreiber',
          body: 'Nures Backshop\nWien, Österreich\nBitte ergänze hier die vollständige Geschäftsanschrift und Kontaktmöglichkeiten.',
        },
        {
          heading: 'Unternehmensangaben',
          body: 'Bitte ergänze die zutreffenden Angaben zu Unternehmensform, Firmenbuch, Gewerbebehörde und anwendbaren berufsrechtlichen Vorschriften.',
        },
        {
          heading: 'Haftung für Inhalte',
          body: 'Die Inhalte dieser Website werden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität kann dennoch keine Gewähr übernommen werden.',
        },
      ],
      privacySections: [
        {
          heading: 'Verantwortliche Stelle',
          body: 'Nures Backshop, Wien, Österreich. Bitte ergänze hier die vollständigen Kontaktdaten des Verantwortlichen.',
        },
        {
          heading: 'Verarbeitung personenbezogener Daten',
          body: 'Beim Besuch dieser Website werden technisch erforderliche Daten durch den Hosting-Anbieter verarbeitet. Ergänze hier die tatsächlichen Angaben zu Hosting, Serverprotokollen, Cookies und weiteren eingesetzten Diensten.',
        },
        {
          heading: 'Deine Rechte',
          body: 'Du hast im Rahmen der geltenden Datenschutzbestimmungen Rechte auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung. Für Anfragen verwende bitte die verifizierten Kontaktdaten des Unternehmens.',
        },
      ],
      back: 'Zurück zur Startseite',
    },
  },
  en: {
    tagline: 'Baked with love in Vienna',
    location: 'Vienna, Austria',
    languageLabel: 'Select language',
    switchToEnglish: 'Switch language to English',
    switchToGerman: 'Switch language to German',
    homeLabel: 'Nures Backshop – Home',
    navLabel: 'Main navigation',
    navProducts: 'Our selection',
    navAbout: 'About us',
    navVisit: 'Visit us',
    footerTagline: 'A little bit of happiness, fresh from the oven.',
    footerContact: 'Contact',
    footerAddress: businessAddress,
    footerPhoneLabel: 'Phone',
    legalNav: 'Legal information',
    imprint: 'Legal notice',
    privacy: 'Privacy policy',
    heroEyebrow: 'Craftsmanship you can taste',
    heroTitle: 'A little bit',
    heroEmphasis: 'of joy. Every day.',
    heroDescription:
      'Freshly baked treats, lovingly handmade. Stop by and treat yourself to something good.',
    explore: 'Explore our selection',
    heroAlt: 'Freshly baked pastries in a bakery',
    fresh: 'Fresh',
    fromThe: 'from the',
    oven: 'oven',
    heroCaption: 'CRAFTED WITH CARE, MADE WITH GOOD INGREDIENTS',
    introTitle: 'Good things take time.',
    introEmphasis: 'And a pinch of love.',
    introDescription:
      'At Nures Backshop, every bite carries a little bit of real craftsmanship. We bake fresh, with care and with a love for the little things that make your day brighter.',
    productsEyebrow: 'From our bakery',
    productsTitle: 'Your new',
    productsEmphasis: 'favourites.',
    productsDescription:
      'Freshly made every day – stop by and find your new favourite, sweet or savoury.',
    products: [
      {
        name: 'Cakes made with love',
        description: 'For special moments and small celebrations',
        alt: 'Celebration cake with creamy decoration',
      },
      {
        name: 'Fresh from the oven',
        description: 'Crisp pastries, baked every morning',
        alt: 'Freshly baked bread and pastries',
      },
      {
        name: 'Little sweet treats',
        description: 'A little bit of happiness for your day',
        alt: 'Delicate little sweet treats',
      },
      {
        name: 'Freshly baked rolls',
        description: 'Golden, crisp and fresh from the oven',
        alt: 'Six golden brown bread rolls fresh from the oven',
      },
      {
        name: 'Blueberry muffins',
        description: 'Soft, freshly baked with juicy blueberries',
        alt: 'Freshly baked blueberry muffins',
      },
      {
        name: 'Homemade cookies',
        description: 'Handmade and baked until golden',
        alt: 'Freshly baked golden cookies',
      },
    ],
    visitEyebrow: 'Your favourite spot in Vienna',
    visitTitle: 'Come on in.',
    visitEmphasis: 'The aroma is waiting.',
    visitDescription:
      'Whether you fancy a quick coffee, a freshly baked pastry or a cake for your special day – you are always welcome here.',
    visitAlt: 'A cosy view inside a café',
    photoTag: 'We look forward to seeing you',
    directions: 'Get directions',
    openingDays: 'Mon – Sat',
    openingHours: 'Open early, while the oven is warm',
    contactEyebrow: 'For your special moments',
    contactTitle: 'A cake for',
    contactEmphasis: 'your occasion?',
    contactDescription:
      'A birthday, a celebration or just because: we would love to plan something sweet with you.',
    callUs: 'Give us a call',
    whatsappContact: 'WhatsApp us',
    cakesOnRequest: 'Cakes on request',
    bakedWithCare: 'Baked with care',
    followUs: 'Follow us',
    legal: {
      imprintTitle: 'Legal notice',
      privacyTitle: 'Privacy policy',
      notice:
        'Notice: This information is placeholder text and must be replaced with verified business and contact details before publication.',
      imprintSections: [
        {
          heading: 'Publisher and website operator',
          body: 'Nures Backshop\nVienna, Austria\nPlease add the full business address and contact details here.',
        },
        {
          heading: 'Business information',
          body: 'Please add the applicable details about the business entity, commercial register, trade authority and relevant professional regulations.',
        },
        {
          heading: 'Content liability',
          body: 'The content of this website is prepared with care. However, no guarantee can be given as to its accuracy, completeness or timeliness.',
        },
      ],
      privacySections: [
        {
          heading: 'Controller',
          body: 'Nures Backshop, Vienna, Austria. Please add the controller’s full contact details here.',
        },
        {
          heading: 'Processing of personal data',
          body: 'When you visit this website, the hosting provider processes data required for its technical operation. Add the actual details about hosting, server logs, cookies and any other services used.',
        },
        {
          heading: 'Your rights',
          body: 'Under applicable data protection laws, you may have rights to access, correct or erase your data, and to restrict its processing. Please use the business’s verified contact details for enquiries.',
        },
      ],
      back: 'Back to home',
    },
  },
} as const

type Language = keyof typeof translations
type Translation = (typeof translations)[Language]

const productImages = [
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1765180804055-d534901a6fc9?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1726733995322-13779de0111f?auto=format&fit=crop&w=900&q=85',
]

function Brand({ label }: { label: string }) {
  return (
    <Link className="brand" to="/" aria-label={label}>
      <span className="brand-mark">
        <Store size={19} strokeWidth={1.7} />
      </span>
      <span className="brand-name">
        Nures
        <span>Backshop</span>
      </span>
    </Link>
  )
}

function Header({
  language,
  setLanguage,
  copy,
}: {
  language: Language
  setLanguage: (language: Language) => void
  copy: Translation
}) {
  return (
    <>
      <div className="topline">
        <span>{copy.tagline}</span>
        <div className="topline-actions">
          <a
            href="https://maps.google.com/?q=Nures+Backshop+Wien"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={12} />
            {copy.location}
          </a>
          <div className="language-toggle" role="group" aria-label={copy.languageLabel}>
            <button
              type="button"
              aria-pressed={language === 'de'}
              aria-label={copy.switchToGerman}
              onClick={() => setLanguage('de')}
            >
              DE
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              aria-pressed={language === 'en'}
              aria-label={copy.switchToEnglish}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
        </div>
      </div>
      <header className="site-header">
        <Brand label={copy.homeLabel} />
        <nav className="main-nav" aria-label={copy.navLabel}>
          <a href="/#sortiment">{copy.navProducts}</a>
          <a href="/#ueber-uns">{copy.navAbout}</a>
          <a href="/#besuch">{copy.navVisit}</a>
        </nav>
      </header>
    </>
  )
}

function Footer({ copy }: { copy: Translation }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand label={copy.homeLabel} />
        <p>{copy.footerTagline}</p>
        <address className="footer-contact">
          <strong className="footer-contact-title">{copy.footerContact}</strong>
          <a
            href={addressHref}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={14} aria-hidden="true" />
            <span>{copy.footerAddress}</span>
          </a>
          <a href={telephoneHref} aria-label={`${copy.footerPhoneLabel}: ${contactNumberDisplay}`}>
            <Phone size={14} aria-hidden="true" />
            <span>{contactNumberDisplay}</span>
          </a>
        </address>
        <nav className="footer-links" aria-label={copy.legalNav}>
          <Link to="/impressum">{copy.imprint}</Link>
          <Link to="/datenschutz">{copy.privacy}</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} Nures Backshop</span>
        <span>{copy.tagline}</span>
      </div>
    </footer>
  )
}

function HomePage({ copy }: { copy: Translation }) {
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {copy.heroEyebrow}
            </span>
            <h1>
              {copy.heroTitle}
              <br />
              <em>{copy.heroEmphasis}</em>
            </h1>
            <p>{copy.heroDescription}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#sortiment">
                {copy.explore}
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=90"
              alt={copy.heroAlt}
            />
            <div className="hero-sticker">
              <span>{copy.fresh}</span>
              <strong>{copy.fromThe}</strong>
              <span>{copy.oven}</span>
            </div>
            <div className="hero-caption">
              <span>{copy.heroCaption}</span>
              <span>{copy.location.toUpperCase()}</span>
            </div>
          </div>
        </section>

        <section className="intro-strip" id="ueber-uns">
          <p>
            {copy.introTitle}
            <br />
            <em>{copy.introEmphasis}</em>
          </p>
          <p className="intro-description">{copy.introDescription}</p>
          <Sparkles className="intro-sparkle" size={25} />
        </section>

        <section className="favorites section-wrap" id="sortiment">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                {copy.productsEyebrow}
              </span>
              <h2>
                {copy.productsTitle} <em>{copy.productsEmphasis}</em>
              </h2>
            </div>
            <p>{copy.productsDescription}</p>
          </div>
          <div className="product-grid">
            {copy.products.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  <img
                    src={productImages[index]}
                    alt={product.alt}
                    loading="lazy"
                  />
                  <span className="product-number">0{index + 1}</span>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>
                  <ArrowUpRight size={18} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="visit-section" id="besuch">
          <div className="visit-photo">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85"
              alt={copy.visitAlt}
              loading="lazy"
            />
            <span className="photo-tag">{copy.photoTag}</span>
          </div>
          <div className="visit-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {copy.visitEyebrow}
            </span>
            <h2>
              {copy.visitTitle}
              <br />
              <em>{copy.visitEmphasis}</em>
            </h2>
            <p>{copy.visitDescription}</p>
            <a
              className="button button-dark"
              href="https://maps.google.com/?q=Nures+Backshop+Wien"
              target="_blank"
              rel="noreferrer"
            >
              {copy.directions}
              <ArrowRight size={15} />
            </a>
            <div className="visit-details">
              <div>
                <MapPin size={17} />
                <span>
                  <strong>Nures Backshop</strong>
                  <small>{copy.location}</small>
                </span>
              </div>
              <div>
                <Clock3 size={17} />
                <span>
                  <strong>{copy.openingDays}</strong>
                  <small>{copy.openingHours}</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-strip">
          <div className="contact-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {copy.contactEyebrow}
            </span>
            <h2>
              {copy.contactTitle}
              <br />
              <em>{copy.contactEmphasis}</em>
            </h2>
          </div>
          <div className="contact-action">
            <p>{copy.contactDescription}</p>
            <div className="contact-buttons">
              <a className="button button-light" href={telephoneHref}>
                {copy.callUs}
                <ArrowRight size={15} />
              </a>
            </div>
            <div className="contact-icons">
              <span><CakeSlice size={14} /> {copy.cakesOnRequest}</span>
              <span><Wheat size={14} /> {copy.bakedWithCare}</span>
              <span><Heart size={14} /> {copy.followUs}</span>
            </div>
          </div>
        </section>
      </main>
      <a
        className="button button-whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={16} />
        {copy.whatsappContact}
      </a>
      <Footer copy={copy} />
    </>
  )
}

function LegalPage({
  privacy,
  copy,
}: {
  privacy: boolean
  copy: Translation
}) {
  const page = privacy ? copy.legal.privacySections : copy.legal.imprintSections
  const title = privacy ? copy.legal.privacyTitle : copy.legal.imprintTitle

  return (
    <>
      <main className="legal-page">
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          Nures Backshop
        </span>
        <h1>{title}</h1>
        <div className="legal-content">
          <p className="legal-notice">{copy.legal.notice}</p>
          {page.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
        <Link className="button button-dark legal-back" to="/">
          <ArrowRight size={15} />
          {copy.legal.back}
        </Link>
      </main>
      <Footer copy={copy} />
    </>
  )
}

export default function App() {
  const [language, setLanguage] = useState<Language>('de')
  const copy = translations[language]

  useEffect(() => {
    document.documentElement.lang = language === 'de' ? 'de-AT' : 'en'
    document.title =
      language === 'de'
        ? 'Nures Backshop – Mit Liebe gebacken in Wien'
        : 'Nures Backshop – Baked with love in Vienna'
  }, [language])

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header
          language={language}
          setLanguage={setLanguage}
          copy={copy}
        />
        <Routes>
          <Route path="/" element={<HomePage copy={copy} />} />
          <Route
            path="/impressum"
            element={<LegalPage privacy={false} copy={copy} />}
          />
          <Route
            path="/datenschutz"
            element={<LegalPage privacy copy={copy} />}
          />
          <Route path="*" element={<HomePage copy={copy} />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
