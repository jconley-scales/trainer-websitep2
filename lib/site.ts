/**
 * Public-site content for My Older Fitness, carried over from the trainer's
 * original site (myolderfitness.com). Change copy here; nothing else needs to.
 */
export const SITE = {
  name: "My Older Fitness",
  trainer: "Jervaughn Scales",
  trainerFirstName: "Jervaughn",
  copyrightYear: 2026,
  /** The trainer's phone, shown in the header, footer, calls to action, contact page and FAQ. */
  phone: { display: "(802) 343-8395", href: "tel:+18023438395" },
  tagline: "Personal training for older adults in Chittenden County, Vermont.",
  description:
    "Personal training for older adults in Chittenden County, Vermont, with Jervaughn Scales, an ACE-certified personal trainer and senior fitness specialist.",
  credentials: "ACE-Certified Personal Trainer & Senior Fitness Specialist · Former pro basketball player",
  location: "Chittenden County, Vermont, in the comfort of your own home, or virtually from anywhere",
  /** Home-page hero: the site's one big headline and its lead paragraph. */
  hero: {
    title: "Stronger, steadier, more independent, at any age",
    lead: "Private personal training that helps older adults get stronger, improve their balance and mobility, and keep their independence. Every session is tailored to you, in your home or live over video, throughout Chittenden County, Vermont.",
  },
  /** The deep-green strip under the home-page hero: four short facts. */
  highlights: [
    "More than 20 years as a pro athlete",
    "6 certifications, ACE and NASM",
    "In-home across Chittenden County",
    "Live virtual sessions, anywhere",
  ],
  /** "Getting started is simple" on the home page, in order. */
  steps: [
    {
      title: "Say hello",
      body: "Book online or send a message. Tell me what you want to be able to do again.",
    },
    {
      title: "Meet and assess",
      body: "Your first session includes a 15-minute assessment, so we start at exactly the right level for you.",
    },
    {
      title: "Build your plan",
      body: "We train, we adjust as you get stronger, and it stays safe, encouraging and enjoyable.",
    },
  ],
  /** Lead line for /services. */
  servicesIntro:
    "Every session is tailored to you, but here is how my work breaks down. Not sure which fits? Ask me. Your first session includes a 15-minute assessment.",
  /**
   * The kinds of training. `title`/`body` are the short home-page card;
   * `summary` is the card on /services; the rest is the service's own page at
   * /services/<slug>. Photos live in lib/photos.ts (SERVICE_PHOTOS).
   */
  services: [
    {
      slug: "senior-personal-training",
      title: "Senior personal training",
      body: "One-on-one strength, mobility and balance work, tailored to your body and goals, starting from wherever you are today.",
      pageTitle: "Senior personal training in Chittenden County, VT",
      summary: "One-on-one personal training built for older adults: strength, mobility and confidence, tailored to your body and your goals.",
      paragraphs: [
        "Getting stronger after 60 is not a nice-to-have. It is what keeps you carrying groceries, climbing stairs, getting up off the floor and living on your own terms. My senior personal training sessions are built around that goal.",
        "Every client gets a plan tailored to them, built around strength, flexibility and balance, with expert guidance on safe form in every session. We use weights, bands, ropes and whatever else suits you, and we adjust the plan as you get stronger.",
        "Whether you haven’t exercised in years, are coming back after an illness or injury, or simply want to stay strong and independent, we start where you are and build from there.",
      ],
      listIntro: "Every session is built around three things:",
      list: [
        "Strength: weights, bands and bodyweight work, matched to what your days ask of you, like carrying, lifting, rising and reaching.",
        "Balance and mobility: steadier steps, easier stairs, and joints that move the way they should.",
        "Enjoyment: real effort, but friendly, encouraging and fun.",
      ],
      note: "In your home anywhere in Chittenden County, Vermont, or live over video.",
    },
    {
      slug: "balance-fall-prevention",
      title: "Balance and fall prevention",
      body: "Targeted training so stairs, sidewalks and icy driveways feel surer underfoot again.",
      pageTitle: "Balance and fall prevention training for older adults",
      summary: "Balance and fall-prevention training for older adults in Chittenden County, Vermont. Steadier steps and safer everyday movement.",
      paragraphs: [
        "Falls are one of the biggest threats to an older adult’s independence, and balance is one of the most trainable abilities you have at any age. This work strengthens the muscles and movements that keep you steady: legs, hips, core, and the confidence to use them.",
        "Sessions build gradually from seated and supported work to moving exercises like stepping, reaching, turning, and getting up and down from the floor, always with safety first. The aim is a difference you notice in daily life: easier stairs, surer walks, and getting out of a chair without a struggle.",
        "Balance training pairs naturally with general strength work, so most sessions combine the two. Your first session includes a 15-minute assessment, so we know exactly where your balance is today.",
      ],
      note: "In your home anywhere in Chittenden County, Vermont, or live over video.",
    },
    {
      slug: "in-home-personal-training",
      title: "In-home training",
      body: "I come to you with everything needed. Your living room, your pace. No driving, no gym.",
      pageTitle: "In-home personal training in Chittenden County",
      summary: "A personal trainer who comes to your home anywhere in Chittenden County, Vermont. No equipment needed, no driving.",
      paragraphs: [
        "No driving, no parking, no gym locker room. I bring the session to you, anywhere in Chittenden County, Vermont.",
        "In-home training works especially well for older adults: the exercises we practice are the movements of your daily life, on your own floors and stairs. Sessions are one-on-one, at your pace, with every exercise chosen for your body and your goals.",
        "Your first session includes a 15-minute assessment, so we start at exactly the right level for you.",
      ],
      note: "I bring the weights, bands and ropes, so all you need is a little floor space and a pair of shoes. Live outside the county? Virtual training works from anywhere.",
    },
    {
      slug: "virtual-personal-training",
      title: "Virtual training",
      body: "Live coaching over video, from anywhere. Same trainer, same plan, same progress.",
      pageTitle: "Virtual personal training for older adults",
      summary: "Live one-on-one personal training over video for older adults anywhere. The same coaching and progress as in person.",
      paragraphs: [
        "Live, one-on-one personal training over video: the same coaching, the same tailored plan and the same progress, from anywhere.",
        "Virtual sessions suit people who spend the winter somewhere warmer, clients outside Chittenden County, and anyone who would rather train from home. I watch your form as closely over video as I do in person, correct it as we go, and adjust every session to how you are feeling that day.",
        "Your first session includes a 15-minute assessment, so we start at exactly the right level for you.",
      ],
      note: "All you need is a phone, tablet or computer with a camera, a steady internet connection, and enough room to stand and take a step or two.",
    },
  ],
  /** Lead line for /faq. */
  faqIntro:
    "The things people most often ask before their first session. Anything else? Send me a message or call (802) 343-8395.",
  /**
   * /faq, in order. Prices quoted in an answer must match `pricing` below
   * (a unit test checks every dollar amount).
   */
  faq: [
    {
      question: "Am I too old to start personal training?",
      answer: "No. Clients have started in their 70s and 80s, some after years without exercise. Your first session includes a 15-minute assessment, and we build from exactly where you are. It is never too late to get stronger.",
    },
    {
      question: "Where do sessions take place?",
      answer: "Wherever suits you. I train clients in their own homes across Chittenden County, Vermont, or live over video from anywhere. In-home sessions need nothing but a little floor space, because I bring the equipment.",
    },
    {
      question: "Do I need to buy equipment?",
      answer: "No. I bring weights, bands and ropes to in-home sessions, and we use whatever your space offers. For virtual sessions, a resistance band or a pair of light dumbbells helps, but you don’t need them to start.",
    },
    {
      question: "Is it safe to exercise at my age or with my health conditions?",
      answer: "Safety comes first in every session. Every exercise is chosen for your body and coached for correct form, and the plan adapts as you progress. It’s a good idea to check with your doctor before starting any new exercise program, especially if you’re recovering from an illness or injury or living with a health condition. Bring their advice along and we’ll build it into your plan.",
    },
    {
      question: "What happens at the first session?",
      answer: "Your first session includes a 15-minute assessment. We talk about your goals, your health and what you want to be able to do, and I check your current strength, balance and mobility so we start at exactly the right level.",
    },
    {
      question: "How much does personal training cost?",
      answer: "In-person 1-on-1 sessions are $85 each, or from $70 each in packages. Partner training starts at $120 for the two of you, and virtual 1-on-1 sessions start at $65, or from $58.33 each in packages.",
      link: { href: "/pricing", label: "See every price and package" },
    },
    {
      question: "Do you offer training for two people together?",
      answer: "Yes. Partner training is $120 for a single session in person, or $100 over video, and the price covers both of you. Training with a friend or spouse often makes sessions even more fun.",
    },
    {
      question: "Can I train with you over video if I don’t live in Vermont?",
      answer: "Yes. Virtual sessions are live, one-on-one and fully coached. All you need is a device with a camera and a little room to move.",
    },
    {
      question: "What areas do you serve in person?",
      answer: "In-person sessions are available throughout Chittenden County, Vermont, including Burlington, South Burlington, Shelburne, Williston, Essex and Colchester. If you are just outside the county, ask. Virtual sessions are always an option.",
    },
    {
      question: "How do I get started?",
      answer: "Book a session on the booking page, send a message through the contact form, or call (802) 343-8395. I will get back to you, and we will start at exactly the right level for you.",
    },
  ],
  /** "What happens next" on the contact page, in order. */
  contactSteps: [
    { title: "I reply", body: "By email, to the address you give me." },
    { title: "We pick a time", body: "In your home anywhere in Chittenden County, or live over video." },
    { title: "Your first session", body: "It includes a 15-minute assessment, so we start at exactly the right level." },
  ],
  /** The first paragraph doubles as the short "about me" on the home page. */
  about: [
    "I’m a certified personal trainer, and I help people of all ages reach their fitness goals, with a special focus on older adults. Whether you haven’t exercised in years, are coming back after an illness or injury, or simply want to stay strong and independent, we will start where you are and build from there.",
    "My approach is holistic. Every client gets a workout plan tailored to them, built around strength, flexibility and balance, with expert guidance on safe form in every session. We use weights, bands, ropes and whatever else suits you, and we adjust the plan as you get stronger.",
    "Before I coached others, I spent more than two decades as a professional athlete. I was born in New York City and grew up in Dayton, Ohio. I played college basketball for Southern University, where I was named Southwestern Athletic Conference Player of the Year, and then played professionally from 1994 to 2015, including 15 seasons in Argentina and two stints in Chile. Along the way I won a Chilean league title in 2004, the Argentine Liga Nacional in 2006 and the FIBA Americas League in 2008.",
    "That career taught me how bodies get stronger, how they recover, and how much encouragement matters. Today I bring the same discipline to training clients across Chittenden County, Vermont, in the comfort of their own homes, and to clients anywhere through live virtual sessions.",
  ],
  philosophy:
    "It is never too late to get stronger. Whatever your age or starting point, you can feel steadier and more capable in daily life, and I will encourage you every step of the way.",
  certifications: [
    "ACE Senior Fitness Specialist",
    "ACE Certified Personal Trainer",
    "NASM Corrective Exercise Specialist",
    "ACE Weight Management Specialist",
    "ACE Group Fitness Instructor",
    "Certified INSANITY Instructor",
  ],
  /** Short trust line for places too small for the full certification list. */
  certifiedBy: "Certified by ACE & NASM",
  assessmentNote: "Your first session includes a 15-minute assessment.",
  /** Shown on the booking, contact and pricing pages, where visitors decide to get started. */
  healthNote:
    "Before you start any new exercise program, it’s a good idea to check with your doctor, especially if you’re recovering from an illness or injury or living with a health condition. If they have any advice, bring it along and we’ll build it into your plan.",
  /** Hint shown above the booking form's optional note field, read out with it by screen readers. */
  bookingNoteHint:
    "Please share only the health details you’re comfortable sending by email. We’ll go over the rest together during your first session’s assessment.",
  contactIntro:
    "Tell me a little about yourself and what you would like to achieve, and I will get back to you. Your first session includes a 15-minute assessment, so we start at exactly the right level for you.",
  /**
   * Session packages, one group per kind of training. Per-session cost is
   * derived, not stored. `firstSession` is an introductory price for a
   * group's very first single session, shown on its 1-session card.
   */
  pricing: [
    {
      id: "one-on-one",
      title: "1-on-1 training",
      intro: "Just you and your trainer, in person.",
      prices: [
        { sessions: 1, total: 85 },
        { sessions: 5, total: 400 },
        { sessions: 10, total: 750 },
        { sessions: 15, total: 1050 },
      ],
    },
    {
      id: "partner",
      title: "Partner training",
      intro: "Train with a partner, in person. Prices cover both of you.",
      firstSession: 85,
      prices: [
        { sessions: 1, total: 120 },
        { sessions: 5, total: 425 },
        { sessions: 10, total: 785 },
        { sessions: 15, total: 1125 },
      ],
    },
    {
      id: "virtual-one-on-one",
      title: "Virtual 1-on-1 training",
      intro: "Just you and your trainer, live over video.",
      prices: [
        { sessions: 1, total: 65 },
        { sessions: 5, total: 300 },
        { sessions: 10, total: 600 },
        { sessions: 15, total: 875 },
      ],
    },
    {
      id: "virtual-partner",
      title: "Virtual partner training",
      intro: "Train with a partner, live over video. Prices cover both of you.",
      prices: [
        { sessions: 1, total: 100 },
        { sessions: 5, total: 375 },
        { sessions: 10, total: 700 },
        { sessions: 15, total: 925 },
      ],
    },
  ] as {
    id: string;
    title: string;
    intro: string;
    firstSession?: number;
    prices: { sessions: number; total: number }[];
  }[],
  /**
   * A one-line excerpt shown beside the first testimonial on the home page.
   * The quote must stay word for word from that client's testimonial below.
   */
  testimonialHighlight: {
    name: "Gretchen R.",
    quote: "That was one of the best decisions I’ve ever made.",
    context: "on her first session. She has trained with Jervaughn regularly since 2021",
  },
  /** Clients' own words, exactly as published on the original site. The first is the home-page preview. */
  testimonials: [
    {
      name: "Hank P.",
      quote: [
        "Jervaughn Scales is a great trainer, a professionally talented athlete, and a coach devoted to making me stronger, more flexible and (significantly for us “older adults”) capable of better balance! He’s the best!",
      ],
    },
    {
      name: "Elaine K.",
      quote: [
        "I am pleased to write a testimonial about my experiences with Jervaughn as my personal trainer. Jervaughn and I have been training together twice a week in my home for the past 9 months. I am 83 years old and when we began I hadn’t exercised for quite some time because of various health issues; so I was weak, with poor balance and flexibility. Overall, I’m in much better shape now, definitely stronger and able to function better physically in my daily life. I attribute these changes to all the exercises, (using weights, bands and ropes) that I did with Jervaughn during the past year.",
        "Jervaughn is extremely knowledgeable about anatomy and the exercises needed to strengthen various parts of your body. He is highly professional to work with and is especially encouraging about your ability to improve and progress, regardless of your age. He is reliable and pleasant and makes the training a very positive experience. I look forward to our sessions, and plan to continue them in the future.",
      ],
    },
    {
      name: "Gretchen R.",
      quote: [
        "In 2021, I joined the Greater Burlington YMCA in hopes of regaining some physical fitness lost during the pandemic and other distractions. I thought some lessons about how to use the exercise equipment would be helpful, so I signed up for Personal Training. To my surprise, I was assigned to Jervaughn Scales, a former professional basketball player! I thought that was a gigantic mistake and that somebody had misread my background questionnaire (75-year-old female not in very good shape)—but I bravely decided to go through with the introductory session. That was one of the best decisions I’ve ever made.",
        "Since then, I’ve worked with Jervaughn on a regular basis. He really had to begin with very basic skills, but he persevered and so did I. A personal training session with Jervaughn is hard work, but fortunately also usually fun. Jervaughn is highly professional, really knows how to get his clients to improve, and—on top of all of his professional qualifications—is trustworthy and a good person.",
      ],
    },
    {
      name: "Tom M.",
      quote: [
        "For the past three years, I have had the pleasure of working with Jervaughn as my personal trainer. Throughout this time, Jervaughn has consistently demonstrated an exceptional level of knowledge and skill in the field of fitness and personal training. From the very beginning, Jervaughn took the time to understand my specific goals and tailor a fitness routine that was not only effective but also safe. Each session was thoughtfully designed to challenge me while ensuring that I performed exercises with the correct form, thus minimizing the risk of injury.",
        "What sets Jervaughn apart is his ability to adapt and modify routines as my fitness level and goals evolved. His expertise in creating a balanced and comprehensive training program has been instrumental in helping me achieve significant progress over the years. Beyond his technical skills, Jervaughn is incredibly supportive and motivating. He has an innate ability to push me past my perceived limits while maintaining a positive and encouraging atmosphere. His dedication to my success is evident in every session, and I always leave feeling accomplished and motivated.",
        "In summary, I highly recommend Jervaughn to anyone seeking a knowledgeable, skilled, and supportive personal trainer. His commitment to creating safe, effective, and goal-oriented routines has made a profound impact on my fitness journey, and I am grateful for his guidance and expertise.",
      ],
    },
  ],
  /**
   * The privacy page (/privacy). Plain English, written for visitors. These
   * are promises: if how data is kept or handled changes, update this copy
   * and `updated`.
   */
  privacy: {
    updated: "November 10, 2026",
    /** Shown beside the booking and contact forms, linking here. */
    linkLabel: "How we use your details",
    lead: "What happens to the details you send me, in plain English.",
    sections: [
      {
        id: "privacy-collect",
        heading: "What I collect, and why",
        paragraphs: [
          "I only collect what you choose to send me through this website, apart from the basic visit logs every web host keeps (such as your device’s internet address):",
        ],
        items: [
          "When you request a session: your name, email address, phone number if you give one, the kind of session you chose, the time you picked, and any note you add.",
          "When you send a message: your name, email address, phone number if you give one, and your message.",
        ],
        afterList: [
          "I use these details only to arrange and confirm your sessions and to reply to you. That is all.",
          "When I confirm or cancel your session, you get an email about it at the address you gave.",
          "To see which pages are useful, the site counts visits anonymously with Vercel Web Analytics. It uses no cookies and does not record who you are.",
          "This site has no advertising or tracking cookies, and it does not follow you to other websites. It works the same whether or not your browser sends a “Do Not Track” signal.",
        ],
      },
      {
        id: "privacy-health",
        heading: "Health details are up to you",
        paragraphs: [
          "You never have to share health details through this website. The note on a booking is optional, so share only what you’re comfortable sending. If there is something I should know before we start, we can talk it through at your first session.",
        ],
      },
      {
        id: "privacy-sharing",
        heading: "Who else handles your details",
        paragraphs: [
          "A few trusted services help me run this website. They handle your details only to do that job for me:",
        ],
        items: [
          "Supabase stores booking requests in a secure database.",
          "Vercel hosts the website and counts page visits anonymously.",
          // Update this line if the site's email provider (SMTP_* settings) changes.
          "Gmail delivers the emails about booking requests and messages, including the emails confirming or cancelling your session, and keeps copies in my inbox.",
        ],
        afterList: [
          "I never sell your information, and I never share it with anyone for marketing.",
        ],
      },
      {
        id: "privacy-keeping",
        heading: "How long I keep your details",
        paragraphs: [
          "Messages from the contact form are not stored on this website. They arrive in my email, and I keep them only as long as I need them to help you.",
          "I keep booking requests, and the emails about them, while we’re working together and for up to two years after your last session. Then I delete them. If you’d like yours deleted sooner, just ask.",
          "If we arrange a session by phone or message, I may record it here too, and it is kept for the same two years.",
        ],
      },
      {
        id: "privacy-choices",
        heading: "Seeing or deleting your details",
        paragraphs: [
          "You can ask to see or delete the details I hold about you, or to correct anything that is wrong. Just send me a message through the contact form and tell me what you would like. I will take care of it and let you know when it is done.",
        ],
        cta: { href: "/contact", label: "Send Jervaughn a message" },
      },
      {
        id: "privacy-changes",
        heading: "If this page changes",
        paragraphs: [
          "If I change how I handle your details, I will update this page and the date at the top.",
        ],
      },
    ] as {
      id: string;
      heading: string;
      paragraphs: string[];
      items?: string[];
      /** Paragraphs that follow the bulleted list. */
      afterList?: string[];
      /** A button-styled link closing the section. */
      cta?: { href: string; label: string };
    }[],
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
