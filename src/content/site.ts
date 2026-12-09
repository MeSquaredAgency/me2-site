/**
 * All visible copy, in section order (BRIEF Appendix A, v0.15 "Lit").
 * v0.15 copy is a DRAFT for EC's approval: the agency positioning (design, build, run), the six named
 * AI roles and the privacy policy are new; lines reused from the approved v0.14 copy are marked "approved".
 * Prices are EC's (9 Oct 2026): an AI role from $2,000 + GST to set up; an EBU from $3,000 + GST a month.
 * Placeholders like {SITE_NAME} are filled from the config by `fill()`; never type them out.
 * Don't rewrite copy here unless EC asks.
 */
export const content = {
  ui: {
    skipLink: 'Skip to content',
    logoLabel: '{SITE_NAME_PLAIN}',
    logoHomeLabel: '{SITE_NAME_PLAIN} home',
    /** Mailto subjects, for the plain email links that remain (and when the form is switched off). */
    subjects: { general: 'Website enquiry' },
    viewProject: 'View',
    /** og:image:alt for public/og-image.png (scripts/og-image.mjs; SEO audit, 2 Nov 2026). */
    shareImageAlt: '{SITE_NAME}: We run the back office. You run the business. Beside it, an illustration of a sample message thread with your {SITE_NAME} person.',
  },

  header: {
    button: 'Talk to us',
    nav: [
      { label: 'Work', href: '#work', flag: 'showProof' },
      { label: 'Start here', href: '#services' },
      { label: 'How we work', href: '#how' },
      { label: 'Questions', href: '#faq' },
    ],
    navLabel: 'Sections',
  },

  hero: {
    /** EC's choice (14 Oct 2026): the approved v0.13 hero, people first. Two sentences, each set on two lines. */
    h1: 'We run the back office. You run the business.',
    /**
     * EC, 21 Oct 2026: every client gets one person working exclusively for them, and no AI at the top of the page. Later that day:
     * that person is the main contact, and the work in each field is done by Me²'s specialist in it (marketing, finance, admin, web design…).
     * The main contact isn't technically exclusive, so the copy says "dedicated", never "working exclusively" (EC, 21 Oct 2026).
     */
    subhead:
      // First sentence added 2 Nov 2026 (SEO audit): the page body never said what people search for (outsourced back
      // office, Australian businesses); the page title did. The rest is unchanged.
      '{SITE_NAME} is the outsourced back office for established Australian businesses. You get your own trained person, dedicated to you, with our specialists in admin, finance, customer service and marketing behind them. They report back to you like part of your team. We design and build the website out front, too.',
    primary: 'Talk to us',
    /** The hero's second link: to the work, or (while showProof is off) to Start here. */
    secondary: 'See our work',
    secondaryStart: 'See where to start',
    /** showLocations. EC, 19 Oct 2026: "Based in Phnom Penh". */
    location: 'Our team is based in Phnom Penh, Cambodia.',
    /** The hero photo (Dec 2026 redesign): illustrative stock, a florist at work in her shop (Unsplash, Ellicia; docs/media.md). */
    photoAlt: 'A florist at work behind the counter of her shop, surrounded by plants.',
    /**
     * The hero picture (EC, 21 Oct 2026: "It still looks entirely AI / computer based"): a sample conversation between
     * a business owner and their Me² person. Sample messages, labelled as such; no names, no faces, no real client.
     */
    chat: {
      label: 'Illustration: a sample conversation with your {SITE_NAME} person',
      who: 'Your {SITE_NAME} person',
      role: 'Looking after your back office',
      day: 'Today',
      messages: [
        { from: 'them', time: '8:02 am', text: 'Morning! Your supplier bills are coded and ready for you to approve.' },
        { from: 'them', time: '8:03 am', text: 'I chased the two overdue invoices. One has promised to pay on Friday.' },
        { from: 'them', time: '8:05 am', text: 'One for you: a customer wants a refund on a late order. Are you happy for me to sort it?' },
        { from: 'you', time: '8:21 am', text: 'Yes please. Thank you!' },
        { from: 'them', time: '8:24 am', text: "Done. I've let them know, and it's in this week's report." },
      ],
      youLabel: 'You',
      compose: 'Message your {SITE_NAME} person',
      note: 'Illustration with sample messages.',
    },
  },

  /** Where your week goes: five pains, each picked up by Me² as it settles on screen (EC, 14 Oct 2026: "a penny drop, oh shit moment"). */
  pain: {
    label: 'Where your week goes',
    rows: [
      {
        line: 'The invoice nobody chased is still sitting there.',
        cost: "Work you've already done, waiting to be paid for, because nobody had the hour to follow it up.",
        stamp: 'Finance · owned by {SITE_NAME}',
      },
      {
        line: 'Your best person spent Friday building a report.',
        cost: 'The people who should be selling and looking after customers are stuck in spreadsheets instead.',
        stamp: 'Operations · owned by {SITE_NAME}',
      },
      {
        line: 'You hired for it. They left, and took the process with them.',
        cost: 'Every new hire starts from scratch, and the backlog is back the week they go.',
        stamp: 'Every process written down · owned by {SITE_NAME}',
      },
      {
        line: 'Three suppliers, and nobody owns the whole picture.',
        cost: 'An agency for the site, a developer for the systems, a bookkeeper for the rest. When something breaks, everyone points somewhere else.',
        stamp: 'One team · owned by {SITE_NAME}',
      },
      {
        /** Copy review, 16 Oct 2026: the offer leads with customer service, which the first four rows didn't cover. Weekends are worked (EC, 16 Oct 2026). */
        line: 'That Saturday enquiry got a reply on Tuesday.',
        cost: "By then they'd booked someone else.",
        stamp: 'Customer service · owned by {SITE_NAME}',
      },
    ],
    /** Not the hero line again: say each idea once. */
    turn: '{SITE_NAME} takes all of it off your hands.',
    turnBody: "So you, your sales team and your front line can do what you're best at.",
    link: 'See where to start',
    /** Beside the turn (Dec 2026 redesign): illustrative stock, a shopkeeper at her counter (Unsplash, Piret Ilver; docs/media.md). */
    photoAlt: 'A shopkeeper handing a bag across the counter of her shop.',
  },

  work: {
    kicker: 'Selected work',
    /** "designed and built", not "and run": every project here (APN Real Estate, Serenive, Me² Media) is Design and Build. */
    h2: 'Work we have designed and built.',
    /**
     * Real projects only, each with the client's OK (EC). `confirmed: false` items are for the mock-up
     * and must be confirmed or removed before launch. Never use screenshots that show or name individual people.
     */
    items: [
      {
        key: 'apnre',
        name: 'APN Real Estate',
        what: 'A new website for a South Australian real estate agency with offices in Adelaide and Mount Gambier: sales, leasing and property management, with an appraisal request a tap away on every page.',
        services: ['Design', 'Build'],
        year: '2026',
        url: 'https://apnre.com.au/',
        linkText: 'Visit apnre.com.au',
        /** src/assets/work/<file>.png; "phone" shots sit in a phone frame. alt: what the screenshot shows (it is the work itself). */
        shots: [
          { file: 'apnre', kind: 'wide', alt: 'The APN Real Estate home page on a computer: "South Australian real estate, done properly." over a view of Adelaide.' },
          { file: 'apnre-phone', kind: 'phone', alt: 'The APN Real Estate home page on a phone, with the appraisal request box.' },
          { file: 'apnre-phone-2', kind: 'phone', alt: 'Further down the APN Real Estate home page on a phone: one team, a named contact and free appraisals.' },
        ],
        /** EC, 26 Oct 2026: APN's OK confirmed. */
        confirmed: true,
      },
      {
        key: 'serenive',
        name: 'Serenive Beauty & Spa',
        what: 'A website for a beauty and spa business in Salisbury, South Australia: facials, massage, signature spa rituals and gift cards, with booking a tap away on every page.',
        services: ['Design', 'Build'],
        year: '2026',
        url: 'https://serenive.com.au/',
        linkText: 'Visit serenive.com.au',
        /**
         * Recaptured 12 Nov 2026 after EC said the first set "isn't what the site looks like": the hero now leads. The person in
         * it is seen from behind and isn't identifiable, which is what the no-people rule guards against. The treatments list
         * (a face in its photo, and prices) stays out.
         */
        shots: [
          { file: 'serenive', kind: 'wide', alt: 'The Serenive Beauty & Spa home page on a computer: "More Than Beauty. A Feeling of Wellbeing." over a bath by a window.' },
          { file: 'serenive-phone', kind: 'phone', alt: 'The Serenive home page on a phone: the same headline, "Book a treatment", and a booking bar along the bottom.' },
          { file: 'serenive-phone-2', kind: 'phone', alt: 'Further down the Serenive home page on a phone: "A sanctuary from the everyday", with photos of the space.' },
        ],
        /** EC, 12 Nov 2026: Serenive's OK confirmed; Design and Build, 2026. */
        confirmed: true,
      },
      {
        key: 'mesquared-media',
        /** Me²'s own service, so it is named from the config. */
        name: '{SITE_NAME} Media',
        what: 'Our own photo-editing service for real estate agents and photographers: upload a shoot, choose the edits for each photo, and every edit is checked against the original before it comes back.',
        services: ['Design', 'Build'],
        year: '2026',
        url: 'https://www.mesquaredmedia.com/',
        linkText: 'Visit mesquaredmedia.com',
        /**
         * Recaptured 12 Nov 2026 after EC called the first set "awful": the hero and the edits menu now lead, before-and-after
         * photos included. They show Me² Media's own per-photo prices (the page is priced throughout); the no-figures rule is
         * about Me²'s back-office quotes, not a product's price list. EC to confirm.
         */
        shots: [
          { file: 'mesquared-media', kind: 'wide', alt: 'The {SITE_NAME} Media home page on a computer: "Pro media, made in minutes." with a before-and-after of a room, and the menu of edits below.' },
          { file: 'mesquared-media-phone', kind: 'phone', alt: 'The {SITE_NAME} Media home page on a phone: "Pro media, made in minutes." and a before-and-after of a virtual renovation.' },
          { file: 'mesquared-media-phone-2', kind: 'phone', alt: 'Further down the {SITE_NAME} Media home page on a phone: "Every edit, every price", with before-and-after pairs for each edit.' },
        ],
        /** EC, 12 Nov 2026: Design and Build, 2026; happy to show it although the service is AI-first (the page itself doesn't offer AI). */
        confirmed: true,
      },
    ],
    note: 'More projects are being added.',
  },

  /** Start here: the whole back office (people backed by AI, one monthly price), an extra set of hands, or a website. EC, 14 Oct 2026. */
  offer: {
    kicker: 'Start here',
    h2: 'Your back office, handled.',
    intro: 'One team for everything behind your front line. Hand over the lot, or start with an extra set of hands.',
    office: {
      name: 'The whole back office',
      /** showPricing. EC, 16 Oct 2026: "prices should be provided upon quotation depending on the clients requirements". One monthly fee (EC, 14 Oct). */
      price: 'Quoted for your business',
      body: 'Your own dedicated {SITE_NAME} person runs it for you. Each area is handled by our specialist in it, from finance to marketing, with AI agents built around how you do things. Everything is checked before it goes out, anything unusual is dealt with, and your person reports back to you.',
      /**
       * Everything behind the front line (EC, 14 Oct 2026: "it's everything"). Only what Me² can take on today;
       * the examples for operations, finance, marketing and social media come from the confirmed jobs, the rest are new (EC to confirm).
       */
      areas: [
        { name: 'Business operations', href: '/services/admin/', example: 'Client intake, quote follow-up and the processes that hold it together.' },
        { name: 'Admin', href: '/services/admin/', example: 'Data entry, scheduling, filing and the inbox.' },
        { name: 'Customer service and support', href: '/services/customer-service/', example: 'Customer emails and messages answered in your voice.' },
        { name: 'Finance and accounting', href: '/services/finance/', example: 'Debtor follow-up, bill coding and weekly reporting.' },
        { name: 'Marketing', href: '/services/marketing/', example: 'Newsletters, website updates, enquiry follow-up and a monthly report.' },
        { name: 'Social media', href: '/services/marketing/', example: 'Posts drafted on schedule in your voice, for you to approve.' },
        { name: 'Paid ads', href: '/services/marketing/', example: 'Campaigns set up, watched and reported on.' },
      ],
      /** EC: "eventually legal, tech dev, consulting, strategy". */
      coming: 'Coming next: legal, tech development, consulting and strategy.',
      process: 'Every repeat task is written down as a process, so nothing stops if your person is ever away.',
      button: 'Talk to us about your back office',
      topic: 'Whole back office',
    },
    /** EC: "Not in need of a full team, just an extra set of hands to do the admin". A Me² person owns the work; never AI on its own. */
    one: {
      name: 'An extra set of hands',
      /** showPricing. Quoted, like the whole back office (EC, 16 Oct 2026). */
      price: 'Quoted per job',
      body: "Don't need a whole team? Our specialist in the job takes one thing off your plate, like the inbox, the invoices or the data entry, backed by an AI agent set up around how you already work. They report back to you, and you stay in control.",
      button: 'Ask about an extra set of hands',
      topic: 'Extra set of hands',
    },
    web: {
      name: 'Websites and digital products',
      /** showPricing */
      price: 'Quoted per project',
      body: 'Sites and products that make an established business look like what it is: clear to read, quick to load and built to win the enquiry.',
      includes: ['Websites and landing pages', 'Interface design for portals and apps', 'Copy and content structure', 'Search and performance foundations'],
      button: 'Ask about a website',
      /** Links to /services/websites/ (SEO audit, 2 Nov 2026). */
      more: 'More about websites',
      topic: 'Website or digital product',
    },
    also: "Need something these don't cover, like an automation between your tools or a dashboard? Tell us the job.",
  },

  /**
   * The trust section (EC, 21 Oct 2026: "It takes a lot of trust for someone to allow us to run the backend of their business").
   * Each promise rests on terms EC has confirmed: one dedicated person (21 Oct), mistakes fixed at no charge,
   * no lock-in and the client keeps everything (16 Oct). "One team" is said by the pain section; software by the FAQ.
   */
  how: {
    kicker: 'How we work',
    h2: 'Handing over your back office takes trust.',
    intro: "You built this business, and you know what one wrong invoice or one missed customer can cost. So we don't hand you software and a support line. We give you a person, with a team of specialists behind them.",
    items: [
      {
        title: 'You know who’s looking after you.',
        body: "One {SITE_NAME} person is assigned to your business and dedicated to you. They learn how you like things done, bring in our specialist for each kind of work, and they're the one you message when something comes up.",
      },
      {
        title: 'A person owns every task.',
        body: 'AI agents do the drafting. Our specialist in that work checks every name, date and number against the source before anything leaves.',
      },
      {
        title: 'If we get it wrong, we own it.',
        body: "You hear it from us, not your customers. We put it right at no charge and change the process so it doesn't happen again.",
      },
      {
        title: 'Your business stays yours.',
        body: "Your data, your logins and every process we write down belong to you. There's no lock-in, so we only keep your work by doing it well.",
      },
    ],
    /** showFounderNote. Patrick's own words, signed (EC, 21 Oct 2026); never written for him. Shown only once `note` is filled in. */
    founder: {
      label: 'A note from our founder',
      note: '' as string,
      name: '' as string,
      role: '' as string,
    },
  },

  /**
   * The ground-up home page (Dec 2026 redesign, PROPOSED; EC: "it needs a total redesign from the ground up").
   * New structure and words, written to the same rules: people first, no prices, names, results or clients claimed;
   * the photos are illustrative stock of businesses at work (docs/media.md), never Me²'s team, office or clients.
   * Older blocks above stay for the structured data, llms.txt and the other pages until this is approved.
   */
  home: {
    hero: {
      eyebrow: 'Managed back office for established businesses',
      /** EC's hero line (14 Oct 2026), unchanged. */
      h1: 'We run the back office. You run the business.',
      sub: 'Your own dedicated {SITE_NAME} person, with specialists in finance, admin, customer service and marketing behind them.',
      pickLabel: 'What would you like off your plate?',
      picks: [
        { label: 'Finance', topic: 'Finance and accounting' },
        { label: 'Admin', topic: 'Admin and operations' },
        { label: 'Customer service', topic: 'Customer service and support' },
        { label: 'Marketing', topic: 'Marketing, social media and paid ads' },
        { label: 'The whole lot', topic: 'Whole back office' },
        { label: 'A website', topic: 'Website or digital product' },
      ],
      location: 'Our team is based in Phnom Penh, Cambodia.',
      photoAlt: 'A business owner sitting on the edge of a desk in his studio.',
      /** EC, 9 Dec 2026: the hero cycles through different business owners; "less manual labour vibes"; then "how am I supposed to know that they're business owners?", so each is plainly in their own premises and labelled with the kind of business. Illustrative stock (docs/media.md). */
      slides: [
        { photo: 'cafe-owner', position: '70% 30%', label: 'Café owner' },
        { photo: 'shop-owner', position: '66% 25%', label: 'Shop owner' },
        { photo: 'salon-owner', position: '75% 30%', label: 'Salon owner' },
        { photo: 'restaurant-owner', position: '70% 30%', label: 'Restaurant owner' },
        { photo: 'gym-owner', position: '80% 20%', label: 'Gym owner' },
      ],
      pause: 'Pause the photos',
      play: 'Play the photos',
    },
    paths: {
      kicker: 'Ways to work with us',
      h2: 'Start where it hurts most.',
      items: [
        {
          name: 'The whole back office',
          line: 'Everything behind your front line, run by your own {SITE_NAME} person and our specialists.',
          price: 'Quoted for your business',
          href: '#back-office',
          link: 'See what we take on',
          photo: 'busy-shop',
          alt: 'Customers at the counter of a busy neighbourhood shop.',
        },
        {
          name: 'An extra set of hands',
          line: 'One job off your plate, like the inbox, the invoices or the data entry.',
          price: 'Quoted per job',
          href: '#start',
          link: 'How it starts',
          photo: 'shopkeeper',
          alt: 'A shopkeeper handing a bag across the counter of her shop.',
        },
        {
          name: 'Websites',
          line: 'The site out front, designed and built to win the enquiry.',
          price: 'Quoted per project',
          href: '/services/websites/',
          link: 'More about websites',
          photo: 'storefront',
          alt: 'The glass doors of a shopfront, open for the day.',
        },
      ],
    },
    person: {
      kicker: 'Your {SITE_NAME} person',
      h2: 'One person who knows your business.',
      body: "You get a trained {SITE_NAME} person, dedicated to you. They learn how you like things done, bring in our specialist for each kind of work, and they're the one you message when something comes up.",
      points: [
        'A person owns every task. AI does the drafting; our specialists check every name, date and number before anything leaves.',
        'Every repeat task is written down as a process, so nothing stops if your person is ever away.',
      ],
      button: 'Talk to us',
    },
    band: ['Finance', 'Admin', 'Customer service', 'Marketing', 'Social media', 'Paid ads', 'Operations', 'Websites'],
    office: {
      kicker: 'The whole back office',
      h2: 'Everything behind your front line.',
      intro: 'Hand over the lot, or one area at a time. Each is run by our specialist in it, and reported back to you by your {SITE_NAME} person.',
      /** Photos per area: illustrative stock of businesses at work. */
      photos: ['barista', 'bakery', 'dentist', 'florist', 'consultant', 'architect', 'busy-shop'],
      photoAlts: [
        'A barista smiling behind a busy coffee machine.',
        'A baker behind a counter full of pastries.',
        'A dentist talking with a patient in his clinic.',
        'A florist at work in her shop.',
        'A business owner standing in her office.',
        'An architect working on a model at his desk.',
        'Customers at the counter of a busy shop.',
      ],
      button: 'Talk to us about your back office',
    },
    start: {
      kicker: 'How it starts',
      h2: 'Up and running in a fortnight.',
      steps: [
        { title: 'Tell us the job.', body: "What's eating your week, in a sentence or two. We reply, usually within 2 hours." },
        { title: 'We learn how you work.', body: "A call to see your tools and how you like things done. You get a quote, so you know the price before anything starts." },
        { title: 'Your person starts.', body: 'Within 2 weeks of your yes. They write each process down as they go and report back to you.' },
      ],
    },
    trust: {
      kicker: 'Our promises',
      h2: 'Handing over your back office takes trust.',
      items: [
        { title: 'You know who’s looking after you.', body: 'One dedicated {SITE_NAME} person, and you can message them directly.' },
        { title: 'If we get it wrong, we own it.', body: "You hear it from us, not your customers. We put it right at no charge and change the process." },
        { title: 'Your business stays yours.', body: 'Your data, your logins and every process we write down belong to you.' },
        { title: 'No lock-in.', body: "Month to month, with 30 days' notice either way. We keep your work by doing it well." },
      ],
    },
    /** Design previews B and C (EC, 9 Dec 2026: "make 2 x additional versions"). Lines only these versions use. */
    b: {
      galleryNote: 'Illustrative photos of businesses at work.',
      personLine: 'You get one person who knows your business, and a team of specialists behind them.',
    },
    c: {
      manifesto: "Most businesses don’t need more software. They need someone to own the work: the invoices, the inbox, the follow-ups and the reports. That’s us.",
      chapters: ['The work', 'The person', 'The start', 'The promise', 'The proof'],
    },
    work: {
      kicker: 'Selected work',
      h2: 'Websites we have designed and built.',
    },
  },

  faq: {
    kicker: 'Questions',
    h2: 'Common questions.',
    aside: 'Something else on your mind? Ask us directly.',
    asideButton: 'Talk to us',
    items: [
      {
        q: 'What does {SITE_NAME} actually do?',
        a: 'We run the back office of established businesses: admin, operations, customer service, finance, marketing, social media and paid ads, done by trained specialists in each area, backed by AI agents built for your business. We also design and build websites. You can start with an extra set of hands and add the rest later.',
      },
      {
        q: 'What does it cost?',
        a: "Every quote is built around what your business needs. The whole back office is one monthly fee, billed in advance. An extra set of hands is quoted per job. Websites are quoted per project: half to start, half at launch. You'll know the price before anything starts.",
        flag: 'showPricing',
      },
      /** The terms EC agreed on 16 Oct 2026 ("Yes, all good terms"). */
      {
        q: 'How soon can you start?',
        a: 'Within 2 weeks of you saying yes.',
      },
      {
        q: 'Is there a lock-in contract?',
        a: "No. Our back-office work runs month to month, and either of us can stop with 30 days' notice. Set-up is part of your quote and paid up front. If you leave, you keep everything: your data, your logins and the written processes we built for you. A website and its domain are yours once it's paid for.",
      },
      {
        q: 'Do we have to change the software we use?',
        a: "Usually not. We set the work up around the tools you already use, like your accounting software, inbox and CRM. If anything would need to change, we'll say so before we start.",
      },
      {
        q: 'Is it people or AI doing the work?',
        a: "People, backed by AI. Your business gets its own trained {SITE_NAME} person as your main contact, and each kind of work is done by our specialist in it, like our marketing, finance and admin executives. AI agents set up for your business do the drafting and the volume, and a person checks it before it reaches you. We don't sell AI on its own.",
      },
      {
        q: 'What if your team gets something wrong?',
        a: "We fix it at no charge, tell you what happened, and update the written process so it doesn't happen again.",
      },
      {
        q: 'What happens to our data, and who can see it?',
        a: 'Only the {SITE_NAME} people doing your work. Each has their own login, only to the systems their job needs, and we remove it when the work ends. Your data is never used to train AI models.',
      },
      {
        q: 'Where is the team based?',
        a: 'In Phnom Penh, Cambodia, at our Command Centre.',
        flag: 'showLocations',
      },
      /** EC, 20 Oct 2026: nobody is on shift overnight ("No - but we are often awake"), so "usually", not "day or night". */
      {
        q: 'How quickly will you reply?',
        a: 'Usually within 2 hours, evenings and weekends included.',
      },
      {
        q: 'How do we get started?',
        a: "Send us a short note about what you're working on. We'll tell you whether it's a fit, and what the first step would look like.",
      },
    ],
  },

  /** The close, with the enquiry form. */
  contact: {
    h2: 'Your business, squared.',
    body: "Tell us what's eating your week: the back-office work you want off your plate, or the website you need. We'll tell you straight whether we can help.",
    /** enableBooking */
    booking: 'Book a call',
    emailLine: 'Prefer email? Write to {CONTACT_EMAIL}',
    /** Shown while WHATSAPP_NUMBER is set in site.config.ts (EC, 20 Oct 2026). A plain link, never a chat widget. */
    whatsappLine: 'Or message us on WhatsApp: {WHATSAPP_NUMBER}',
    /** Shown instead of the form when enableContactForm is off. */
    button: 'Talk to us',
  },

  /** The enquiry form: contact details and a short message only (BRIEF data rule). */
  form: {
    title: 'Tell us what you need',
    about: 'About',
    clearAbout: 'Remove topic',
    generalTopic: 'General enquiry',
    name: 'Your name',
    email: 'Email',
    message: 'What do you need a hand with?',
    hint: "A sentence or two is plenty. Please don't include client or customer details.",
    submit: 'Send enquiry',
    sending: 'Sending…',
    /** One per field: say which field, and what to do. */
    requiredName: 'Enter your name.',
    requiredEmail: 'Enter your email address.',
    requiredMessage: 'Tell us a little about what you need.',
    emailError: 'Enter an email address like name@business.com.au.',
    tooLong: 'Keep this under 2,000 characters.',
    /** The form keeps what they typed when sending fails, so say so. */
    failure: "Your enquiry didn't send. What you wrote is still here: try again, or email us at {CONTACT_EMAIL}.",
    privacy: "We use these details to reply to you, and we won't add you to a mailing list. See our privacy policy.",
    privacyLink: 'privacy policy',
    close: 'Close form',
  },

  /**
   * The page the form lands on once sent (/thanks/), with or without JavaScript.
   * EC, 16 Oct 2026: "Within 2 hours."; 20 Oct 2026: "usually", since nobody is on shift overnight.
   */
  thanks: {
    h1: 'Enquiry sent.',
    body: "We'll reply to the email you gave us, usually within 2 hours.",
    /** EC, 27 Oct 2026: a short, animated "what happens next". Grounded in the confirmation email's promises. */
    nextHeading: 'What happens next',
    next: [
      { title: "It's with us", body: 'Your enquiry is in our inbox now.' },
      { title: 'A person reads it', body: "Someone on our team reads what you need and works out who's best placed to help." },
      { title: 'We reply', body: 'By email, usually within 2 hours. Rather talk? Reply with a good time and a number, and we’ll ring you.' },
    ],
    failH1: "Your enquiry didn't send.",
    failBody: 'Email us at {CONTACT_EMAIL} instead.',
    button: 'Back to the home page',
  },

  /**
   * The automatic confirmation /api/enquiry emails to the visitor once their enquiry reaches hello@ (live site only).
   * EC, 20 Oct 2026: a receptionist that gathers the basics and arranges a call back from a person.
   * Fixed text only: it never repeats what the visitor typed, because anyone can type someone else's address.
   */
  enquiryConfirmation: {
    subject: "We've received your enquiry",
    paragraphs: [
      'Thanks for getting in touch with {SITE_NAME}.',
      'This is an automatic reply to confirm your enquiry reached us. A person from our team will reply to this email, usually within 2 hours.',
      "If you'd rather talk, reply with a good time and the number to call, and we'll ring you then.",
    ],
  },

  /**
   * The website chat (enableChat; worker/chat.ts, docs/chat.md). EC, 21 Oct 2026: an AI receptionist on Claude Haiku that answers
   * questions from this page's copy and passes the visitor's details to a person. It always says it's an AI. The replies below are
   * fixed text the Worker or the page sends; everything else it says is written by the AI from this file.
   */
  chat: {
    /** The launcher, beside the assistant's avatar. */
    button: 'Ask {SITE_NAME}',
    /**
     * A one-time greeting that pops out of the launcher shortly after the hero has gone (once per visit). It says it's the AI,
     * so nobody mistakes it for a person reaching out. Tapping it opens the chat.
     */
    greetingWho: '{SITE_NAME} assistant (AI)',
    greeting: "Hi! Wondering what we'd take off your plate? Ask me anything about {SITE_NAME}.",
    greetingDismiss: 'Dismiss message',
    /** Tappable first questions under the intro; each sends as the visitor's message. Gone after the first message. */
    suggestionsLabel: 'Suggested questions',
    suggestions: [
      'What would you take off my plate?',
      'How does pricing work?',
      'Is it people or AI doing the work?',
      "I'd like someone to call me",
    ],
    title: 'Ask {SITE_NAME}',
    /** Under the title, always on show. */
    who: 'Automatic assistant (AI). A person follows up.',
    close: 'Close chat',
    /** The first message, from the page, not the AI. */
    intro: "Hi. I'm the {SITE_NAME} website's automatic assistant, an AI. Ask me what we do, or leave your details and a person from our team will get back to you.",
    label: 'Your message',
    placeholder: 'Type a question',
    send: 'Send',
    logLabel: 'Conversation',
    youLabel: 'You',
    themLabel: 'Assistant',
    typing: 'The assistant is typing',
    note: "Please don't share client or customer details. See our privacy policy.",
    privacyLink: 'privacy policy',
    tooLong: 'Keep each message under 1,000 characters.',
    /** After the details reach hello@ (from the Worker). */
    passedOn: "Thanks, that's with our team now. A person will reply to your email, usually within 2 hours.",
    passOnFailed: "Sorry, your details didn't reach the team. Please email us at {CONTACT_EMAIL} instead.",
    /** When the AI declines to answer. */
    refusal: "I can't help with that here. A person from our team can: email {CONTACT_EMAIL}.",
    /** When the AI returns nothing to say. */
    unsure: "I'm not sure about that one. A person from our team can answer it: email {CONTACT_EMAIL}, or leave your details here.",
    /** When the chat can't be reached (from the page). */
    failure: "The chat isn't working right now. Email us at {CONTACT_EMAIL}, or use the form at the foot of the page.",
    busy: "You're sending messages faster than we can answer. Wait a minute, then try again.",
    limit: "That's as far as this chat goes. Email us at {CONTACT_EMAIL}, or use the form at the foot of the page, and a person will pick it up.",
    done: 'Your details are with our team.',
  },

  /**
   * The compliance footer on email the site sends outside Me² (worker/email.ts): the same wording as the footer
   * Google Workspace adds to the team's own mail (EC, 23 Oct 2026). The tagline line uses hero.h1.
   */
  emailFooter: {
    disclaimer: 'This email and any attachments are confidential and intended only for the named recipient. If you received it in error, please tell the sender and delete it.',
  },

  footer: {
    contactHeading: 'Contact',
    /** Shown while WHATSAPP_NUMBER is set in site.config.ts. */
    whatsapp: 'WhatsApp',
    /** Shown only for the pages whose address is set in site.config.ts. */
    social: [
      { label: 'Facebook', key: 'FACEBOOK_URL' },
      { label: 'LinkedIn', key: 'LINKEDIN_URL' },
    ],
    navHeading: 'On this page',
    /** The same links on every other page, where they lead back to the home page (audit, 2 Nov 2026). */
    navHeadingElsewhere: 'On the home page',
    /** The service and use-case pages, linked from every page (SEO audit, 2 Nov 2026). */
    servicesHeading: 'Services',
    copyright: '© {YEAR} {SITE_NAME}',
    /** showCareers */
    careers: 'Careers',
    /** showPrivacyPage */
    privacy: 'Privacy',
    /** docs/media.md: required whenever a stock photo is on the page (Dec 2026 redesign). */
    imagery: 'Photos are illustrative stock images.',
  },

  notFound: {
    h1: 'Page not found',
    body: "This page doesn't exist or has moved.",
    button: 'Go to the home page',
  },

  /**
   * Privacy policy, reviewed by EC on 16 Oct 2026 ("Policy is fine."). Change "updated" whenever the text changes.
   * It describes what the site actually does: one enquiry form, no cookies of its own, hosting on Cloudflare,
   * form emails delivered by Resend, email in Google Workspace, and a team in Phnom Penh (overseas disclosure, APP 8).
   * EC, 19 Oct 2026: "the Me² team is only in Phnom Penh", so Adelaide was taken out.
   * EC, 21 Oct 2026: "Who we are" describes Me² people first, as the home page does (no change to what is collected or how it is used).
   * EC, 20 Oct 2026: WhatsApp, call backs and automatic first replies added (EC signs off privacy changes).
   * 21 Oct 2026: the website chat and Anthropic added; EC signed off the wording on 22 Oct 2026 ("privacy wording is fine").
   */
  privacy: {
    h1: 'Privacy',
    updated: 'Last updated 23 October 2026',
    sections: [
      {
        h: 'Who we are',
        p: ['{SITE_NAME} ({SITE_NAME_PLAIN}) gives established businesses their own trained person, backed by specialists in each field, to run their back office, and designs and builds websites. This policy explains how we handle personal information we collect through this website. "We" means {SITE_NAME}.'],
      },
      {
        h: 'What we collect',
        p: [
          'When you send an enquiry through the form on this site, we collect your name, your email address, what you write in your message and which part of the site you sent it from. Please don\'t include details about your clients or customers.',
          'If you email us, we collect your email address and whatever your email contains.',
          'If you message us on WhatsApp, we collect your phone number, your WhatsApp profile name and what you send us.',
          'If you ask us to call you back, we collect the number and the time you give us, and use them only to call you about your enquiry.',
          'If you use the chat on our home page, what you type is sent to Anthropic, which provides the AI that writes the replies. We don\'t keep a copy of the conversation. If you ask the assistant to pass your details on, we receive your name, your email address, what you need, and your business name, phone number and a time to call if you give them.',
          'Our hosting provider, Cloudflare, processes technical information such as your IP address and browser type to deliver this site, protect it from abuse and count visits. Its visit counting (Cloudflare Web Analytics) sets no cookies.',
          /** EC, 22 Oct 2026: Google Analytics 4 on every page (enableTracking, docs/analytics.md). Remove this paragraph if the flag goes off. */
          'We use Google Analytics to see how many people visit this site, which pages they read and where they came from. It sets cookies in your browser so that it can tell a returning visitor from a new one, and sends Google your IP address, your browser and device type and the pages you view. It doesn\'t tell us who you are, and we don\'t use it for advertising. You can block it in your browser\'s cookie settings or with Google\'s opt-out add-on.',
        ],
      },
      {
        h: 'How we use it',
        p: [
          'We use your details to reply to your enquiry, to discuss and provide our services if you go ahead, and to keep a record of our correspondence.',
          'The chat on our home page is answered by an AI, and it says so. It can answer questions about {SITE_NAME} and pass your details to our team, and a person then follows up.',
          'When you send an enquiry through the form, we email you an automatic confirmation. The first reply to a WhatsApp message or an email may also be automatic, and it says so. A person from our team then follows up.',
          'We don\'t sell personal information and we don\'t add you to a mailing list.',
        ],
      },
      {
        /** EC, 16 Oct 2026: the careers form takes a CV; applications are kept for 12 months. */
        h: 'Job applications',
        p: [
          'When you apply for a role through our careers pages, we collect your name, your email address, your phone or Telegram number if you give one, where you\'re based, your LinkedIn profile and links to your work if you give them, your CV, and what you tell us about why you want the role. You don\'t need to include a photo or your date of birth.',
          'We use your application only to consider you for the role you applied for. Resend emails it to the {SITE_NAME} people hiring for that role at {CAREERS_EMAIL}, and it is kept in our business email system, which is provided by Google.',
          'We keep applications for 12 months, then delete them. Email {PRIVACY_EMAIL} and we\'ll delete yours sooner.',
        ],
      },
      {
        h: 'Where it is kept and who can see it',
        p: [
          'Enquiries are emailed to our team by Resend, an email delivery service, and kept in our business email system, which is provided by Google.',
          'WhatsApp messages are kept in WhatsApp, which is provided by Meta, and on the phone and computers our team uses to reply.',
          'Our team works from Phnom Penh, Cambodia, so your enquiry is read and answered by people in Cambodia. Our service providers, Cloudflare, Resend, Google (for email and Google Analytics), Meta (for WhatsApp) and Anthropic (for the chat), may store or process information on servers outside Australia. Anthropic doesn\'t use chat messages to train its AI models.',
        ],
      },
      {
        h: 'Keeping it safe',
        p: ['We take reasonable steps to protect personal information from misuse, loss and unauthorised access, and we delete enquiries we no longer need.'],
      },
      {
        h: 'Seeing or correcting your information',
        p: ['You can ask to see or correct the personal information we hold about you by emailing {PRIVACY_EMAIL}. We\'ll respond within 30 days.'],
      },
      {
        h: 'Questions and complaints',
        p: ['If you have a question or a concern about how we have handled your information, email {PRIVACY_EMAIL}. If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner at oaic.gov.au.'],
      },
      {
        h: 'Changes',
        p: ['We may update this policy from time to time. The current version is always on this page.'],
      },
    ],
  },
} as const;
