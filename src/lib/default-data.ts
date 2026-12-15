import { ContactInfo, ExperienceItem, GalleryItem, SiteDatabase, TestimonialItem } from "./types";

export const DEFAULT_CONTACT: ContactInfo = {
  phone: "+91 7240000972",
  whatsappNumber: "+91 7240000972",
  address:
    "GOJO Cinema - Movie Theatre In Alwar, Sharda Tower, Plot No 6, opp. Sanskar Gift Shop, Ram Nagar, Alwar, Rajasthan 301001",
  email: "cinemagojo@gmail.com",
  instagramUrl: "https://www.instagram.com/gojocinema",
  facebookUrl: "https://www.facebook.com/gojocinema",
  hours: "Open Daily · Private Slots by Prior Enquiry",
  cityRegion: "Ram Nagar, Alwar, Rajasthan 301001",
};

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    slug: "private-movie",
    title: "Private Movie Experience",
    bookingLabel: "Private Movie Screening",
    tagline: "Cinema, Uninterrupted",
    shortDescription:
      "Enjoy your favourite movies in an exclusive private theatre with your loved ones. Experience the magic of cinema in complete privacy and comfort.",
    heroTitle: "Your Own Private Cinema. Zero Crowds, Pure Immersion.",
    detailedDescription: [
      "Step away from crowded multiplexes into a serene private screening suite reserved solely for you and your guests. Sink into plush recliner seating, adjust the ambient warmth to your mood, and enjoy crisp large-format projection paired with rich surround acoustics.",
      "Whether it is a timeless classic, a weekend blockbuster on your own streaming account, a sports screening with friends, or a curated family film evening, every screening at Gojo Cinema is tailored around your schedule and privacy.",
    ],
    heroImage: "/images/hero-theatre.jpg",
    cardImage: "/images/exp-private-movie.jpg",
    galleryImages: [
      {
        src: "/images/hero-theatre.jpg",
        alt: "Gojo Cinema private screening suite with plush burgundy recliners, starry ceiling, and big screen",
        caption: "The Main Private Screening Suite",
      },
      {
        src: "/images/exp-private-movie.jpg",
        alt: "Plush burgundy velvet recliners beneath starry ceiling and ambient architectural wall lights",
        caption: "Plush Velvet Recliners",
      },
      {
        src: "/images/gal-cloud-suite.jpg",
        alt: "Blue velvet private cinema suite with illuminated cloud ceiling and glowing screen",
        caption: "Cloud-Lit Velvet Screening Suite",
      },
    ],
    highlights: [
      {
        title: "100% Private Suite",
        detail: "The entire theatre space is dedicated exclusively to your booking with no outside guests.",
      },
      {
        title: "Cinema-Grade Projection & Sound",
        detail: "Large-format high-definition projection paired with immersive surround audio.",
      },
      {
        title: "Plush Recliner Comfort",
        detail: "Ergonomic luxury seating designed for multi-hour relaxation and effortless viewing.",
      },
      {
        title: "Food & Beverage Service",
        detail: "Order gourmet snacks, mocktails, and full dining platters straight to your seat.",
      },
    ],
    customisationOptions: [
      "Select your preferred movie or streaming content",
      "Custom welcome message displayed on the big screen",
      "Gourmet snack & artisan beverage combos",
      "Ambient lighting warmth adjustment",
      "Add-on celebration table styling",
    ],
    idealFor: "Couples, families, film enthusiasts, and close friend groups",
    suggestedDuration: "2.5 to 3 Hours (Flexible Slot Options)",
    faqs: [
      {
        question: "Can we bring or stream our own choice of movie?",
        answer:
          "Yes. You can log into your personal OTT / streaming accounts or discuss your preferred screening format with our team when confirming your enquiry.",
      },
      {
        question: "Is the theatre completely private for our group?",
        answer:
          "Yes, every Gojo Cinema booking grants exclusive access to the suite solely for you and your invited guests.",
      },
      {
        question: "Can we combine food and dining with a movie screening?",
        answer:
          "Absolutely. You can pre-select refreshments or add a private dining experience when submitting your booking enquiry.",
      },
    ],
    seoTitle: "Private Movie Theatre & Screening Experience | Gojo Cinema",
    seoDescription:
      "Book an exclusive private movie theatre at Gojo Cinema. Plush recliners, large-screen projection, gourmet dining, and complete privacy.",
  },
  {
    slug: "birthday-celebration",
    title: "Birthday Celebrations",
    bookingLabel: "Birthday Celebration",
    tagline: "Celebrate in Private Grandeur",
    shortDescription:
      "Make birthdays unforgettable with a beautifully decorated private space, entertainment, food and special moments.",
    heroTitle: "Turn Every Birthday Into a Private Cinematic Celebration.",
    detailedDescription: [
      "Skip noisy restaurants and predictable party halls. At Gojo Cinema, birthdays unfold inside a thoughtfully styled private theatre suite featuring curated balloon installations, warm candlelight, bespoke screen greetings, and your favourite film or music playlist.",
      "From milestone surprises for your partner or parents to unforgettable evenings with your closest friends, our team helps coordinate decor, cake presentation, dining, and entertainment seamlessly.",
    ],
    heroImage: "/images/exp-birthday.jpg",
    cardImage: "/images/exp-birthday.jpg",
    galleryImages: [
      {
        src: "/images/exp-birthday.jpg",
        alt: "Family birthday celebration inside Gojo Cinema suite with balloon columns and big-screen birthday backdrop",
        caption: "Private Suite Birthday Celebration",
      },
      {
        src: "/images/gal-birthday-suite.jpg",
        alt: "Private cinema birthday decor with golden balloons, pink tulle drape, and rose-petal table",
        caption: "Bespoke Balloon & Screen Decor",
      },
      {
        src: "/images/gal-blue-birthday.jpg",
        alt: "Cloud-ceiling blue velvet cinema suite styled with balloons and birthday screen projection",
        caption: "Cloud-Ceiling Birthday Lounge",
      },
    ],
    highlights: [
      {
        title: "Themed Decor Setup",
        detail: "Tasteful balloon arches, floral accents, marquee touches, and warm table styling.",
      },
      {
        title: "On-Screen Birthday Surprise",
        detail: "Play a personal photo montage, video tribute, or custom welcome graphic on the theatre screen.",
      },
      {
        title: "Dedicated Cake & Dining Table",
        detail: "Styled presentation space for cake cutting, toasts, and curated party menus.",
      },
      {
        title: "Movies, Music & Games",
        detail: "Combine a favourite film screening with celebratory playlists and relaxed lounge time.",
      },
    ],
    customisationOptions: [
      "Custom colour palette & balloon styling",
      "Personalised birthday video / photo slideshow on the big screen",
      "Curated celebration food & mocktail menus",
      "Cake arrangement or dedicated cake-cutting setup",
      "Surprise reveal lighting & entry cue",
    ],
    idealFor: "Milestone birthdays, surprise parties, kids & teen celebrations, family gatherings",
    suggestedDuration: "3 to 4 Hours",
    faqs: [
      {
        question: "Can we display a surprise photo or video montage on the screen?",
        answer:
          "Yes! Share your video or photos ahead of your booking and our team will queue it on the main screen for the reveal moment.",
      },
      {
        question: "Can you arrange birthday decorations and cake?",
        answer:
          "Yes, we offer tailored decoration themes and cake table setups. Share your preferences in the enquiry form or via WhatsApp.",
      },
      {
        question: "How far in advance should we enquire for weekend birthdays?",
        answer:
          "We recommend sending your enquiry at least 5–7 days in advance for weekend slots, though we gladly accommodate last-minute requests whenever slots are open.",
      },
    ],
    seoTitle: "Private Birthday Party Venue & Cinema Celebration | Gojo Cinema",
    seoDescription:
      "Host an unforgettable private birthday celebration at Gojo Cinema with themed decor, big-screen surprises, gourmet food, and exclusive theatre comfort.",
  },
  {
    slug: "kitty-party",
    title: "Kitty Parties",
    bookingLabel: "Kitty Party",
    tagline: "Laughter, Cinema & Style",
    shortDescription:
      "Bring your favourite people together for laughter, food, entertainment and a memorable private get-together.",
    heroTitle: "An Elevated Private Destination for Your Next Kitty Party.",
    detailedDescription: [
      "Reimagine the traditional kitty party inside an air-conditioned, stylishly appointed private cinema lounge where your group has the entire venue to itself. Catch up without background chatter, play interactive games on the big screen, watch a feel-good film, and indulge in curated bites and beverages.",
      "With comfortable seating for conversation and dining alongside full audio-visual capabilities for karaoke, quizzes, or movie afternoons, Gojo Cinema makes hosting effortless and memorable.",
    ],
    heroImage: "/images/exp-kitty-party.jpg",
    cardImage: "/images/exp-kitty-party.jpg",
    galleryImages: [
      {
        src: "/images/exp-kitty-party.jpg",
        alt: "Friends and family seated together at Gojo Cinema cafe lounge with chilled beverages",
        caption: "Relaxed Group Lounge & Drinks",
      },
      {
        src: "/images/intro-lounge.jpg",
        alt: "Gojo Cinema velvet sofa lounge with vibrant emerald and purple seating and projector",
        caption: "Comfortable Conversation Seating",
      },
      {
        src: "/images/gal-pizza-dining.jpg",
        alt: "Freshly baked veggie pizza served on matte black platters at Gojo Cinema",
        caption: "Fresh Snacks & Cafe Platters",
      },
    ],
    highlights: [
      {
        title: "Exclusive Group Privacy",
        detail: "Laugh, host games, and celebrate freely with your circle in a closed private space.",
      },
      {
        title: "Curated Grazing & Mocktails",
        detail: "Thoughtfully prepared starters, mains, desserts, and refreshing signature drinks.",
      },
      {
        title: "Big-Screen Entertainment",
        detail: "Stream a classic film, play music videos, or run themed party games on the theatre screen.",
      },
      {
        title: "Photo-Ready Ambience",
        detail: "Warm architectural lighting and chic velvet textures crafted for memorable group photos.",
      },
    ],
    customisationOptions: [
      "Afternoon tea, high-tea, or full-course meal spreads",
      "Themed table runners & floral accents",
      "Big-screen trivia, music, or karaoke-ready audio setup",
      "Custom welcome signage on screen",
    ],
    idealFor: "Ladies' kitty groups, afternoon socials, festive meetups, and friend circles",
    suggestedDuration: "3 to 4 Hours",
    faqs: [
      {
        question: "Can we play kitty party games and music before or after a movie?",
        answer:
          "Yes! Many groups begin with refreshments, games, and music, followed by a screening—or dedicate the whole slot to dining and activities.",
      },
      {
        question: "Are vegetarian and custom menu options available?",
        answer:
          "Yes, our team customises food and beverage platters according to your group's dietary preferences.",
      },
    ],
    seoTitle: "Luxury Private Kitty Party Venue | Gojo Cinema",
    seoDescription:
      "Host a stylish private kitty party at Gojo Cinema. Enjoy exclusive lounge seating, big-screen entertainment, curated food, and warm hospitality.",
  },
  {
    slug: "private-dining",
    title: "Private Dining & Restaurant",
    bookingLabel: "Private Dining",
    tagline: "Gourmet Hospitality in Private",
    shortDescription:
      "Enjoy delicious food and a wonderful dining experience in a comfortable and exclusive setting.",
    heroTitle: "Intimate Private Dining Paired With Atmospheric Luxury.",
    detailedDescription: [
      "Gojo Cinema brings boutique hospitality and culinary warmth into a serene, distraction-free setting. Whether you are planning a celebratory family dinner, an intimate date meal, or an unhurried evening of conversation over great food, our private dining setup offers warmth and refinement.",
      "Dine beneath soft amber illumination with attentive service, curated multi-course spreads or relaxed sharing platters, and the option to pair your meal with a private film screening.",
    ],
    heroImage: "/images/exp-private-dining.jpg",
    cardImage: "/images/exp-private-dining.jpg",
    galleryImages: [
      {
        src: "/images/exp-private-dining.jpg",
        alt: "Butter Pav Bhaji served with toasted buns and chocolate-chip ice cream bowls on a black tray",
        caption: "Fresh Cafe Meals & Desserts",
      },
      {
        src: "/images/gal-pizza-dining.jpg",
        alt: "Freshly baked loaded veggie pizza served on matte black plates",
        caption: "Wood-Fired Style Cafe Pizza",
      },
      {
        src: "/images/gal-family-feast.jpg",
        alt: "Family and friends enjoying a full Indian banquet meal together at Gojo Cinema",
        caption: "Group Family Dining Spread",
      },
    ],
    highlights: [
      {
        title: "Unhurried Private Table",
        detail: "No crowded dining rooms or rushed table turnovers—enjoy your meal at your own pace.",
      },
      {
        title: "Curated Food & Beverage",
        detail: "Appetisers, chef-inspired mains, gourmet desserts, and crafted non-alcoholic pairings.",
      },
      {
        title: "Mood-Lit Atmosphere",
        detail: "Warm candlelight, fine tableware, and acoustic calm for effortless conversation.",
      },
      {
        title: "Optional Movie Pairing",
        detail: "Transition seamlessly from dinner to a private film screening in the same suite.",
      },
    ],
    customisationOptions: [
      "Set-course dinner or shareable grazing platters",
      "Candlelit floral table styling",
      "Custom celebratory dessert & welcome drink",
      "Optional ambient background cinema or music playlist",
    ],
    idealFor: "Couples, family dinners, business hospitality, and celebratory meals",
    suggestedDuration: "2 to 3.5 Hours",
    faqs: [
      {
        question: "Can we book private dining without watching a full movie?",
        answer:
          "Yes. You can book strictly for a private dining experience with ambient music or visuals, or combine it with a screening.",
      },
      {
        question: "Can dietary preferences and spice levels be tailored?",
        answer:
          "Certainly. Mention any dietary requirements or preferences in your booking enquiry and our team will plan accordingly.",
      },
    ],
    seoTitle: "Private Dining Experience & Boutique Lounge | Gojo Cinema",
    seoDescription:
      "Experience intimate private dining at Gojo Cinema. Enjoy delicious gourmet food, candlelit table styling, and optional private cinema screenings.",
  },
  {
    slug: "anniversary",
    title: "Anniversary & Romantic Celebrations",
    bookingLabel: "Anniversary Celebration",
    tagline: "Crafted for Two",
    shortDescription:
      "Celebrate love, togetherness and special milestones with an intimate and beautifully personalised experience.",
    heroTitle: "An Intimate Sanctuary for Love, Milestones & Quiet Magic.",
    detailedDescription: [
      "Some moments deserve far more than an ordinary dinner reservation. Our Anniversary & Romantic Celebration experience transforms an entire private cinema suite into an enchanting sanctuary for two—complete with warm candlelight, fresh floral accents, a personalised screen tribute, and indulgent dining.",
      "Perfect for wedding anniversaries, proposals, date nights, or celebrating meaningful milestones together in complete serenity.",
    ],
    heroImage: "/images/exp-anniversary.jpg",
    cardImage: "/images/exp-anniversary.jpg",
    galleryImages: [
      {
        src: "/images/exp-anniversary.jpg",
        alt: "Private anniversary cinema suite decorated with Happy Anniversary balloons, pink tulle, rose petals, and big screen",
        caption: "Romantic Anniversary Suite Decor",
      },
      {
        src: "/images/gal-couple-celebration.jpg",
        alt: "Couple celebrating with red roses, rose petals, and custom screen visuals in a private suite",
        caption: "Intimate Couple Surprise Setup",
      },
      {
        src: "/images/gal-cloud-suite.jpg",
        alt: "Blue velvet private screening suite with glowing cloud ceiling",
        caption: "Exclusive Suite Privacy",
      },
    ],
    highlights: [
      {
        title: "Romantic Candle & Floral Styling",
        detail: "Warm pillar candles, rose petals, and soft golden accents curated with elegance.",
      },
      {
        title: "Personalised Memory Reel",
        detail: "Surprise your partner with a custom photo story or message projected onto the big screen.",
      },
      {
        title: "Plush Private Seating",
        detail: "Cosy seating arranged for closeness, comfort, and uninterrupted quality time.",
      },
      {
        title: "Intimate Dining & Desserts",
        detail: "Enjoy a curated dinner and celebratory dessert course in total privacy.",
      },
    ],
    customisationOptions: [
      "Rose petal pathway & candlelit table decor",
      "Custom video tribute or anniversary message on screen",
      "Proposal or surprise reveal cue coordination",
      "Artisanal cake, chocolate platter & signature mocktails",
    ],
    idealFor: "Wedding anniversaries, proposals, romantic date nights, and couple milestones",
    suggestedDuration: "2.5 to 3.5 Hours",
    faqs: [
      {
        question: "Do you help plan surprise anniversary or proposal reveals?",
        answer:
          "Yes! Our team coordinates lighting, music, and on-screen visuals so the reveal happens seamlessly the moment you step inside.",
      },
      {
        question: "Is the space strictly reserved for just the two of us?",
        answer:
          "Yes. During your slot, the suite is 100% private for just the two of you, with discreet hospitality service only when requested.",
      },
    ],
    seoTitle: "Romantic Private Cinema & Anniversary Celebration | Gojo Cinema",
    seoDescription:
      "Celebrate your anniversary or romantic date night in a private cinema suite at Gojo Cinema with candlelight, floral decor, dining, and custom screen moments.",
  },
  {
    slug: "private-parties",
    title: "Private Parties & Get-Togethers",
    bookingLabel: "Private Party",
    tagline: "Your Circle, Your Space",
    shortDescription:
      "From family gatherings to friends' reunions, create unforgettable memories in your own private celebration space.",
    heroTitle: "Your Private Venue for Reunions, Milestones & Joyful Gatherings.",
    detailedDescription: [
      "Bring everyone who matters into a refined private space designed for effortless connection. Whether you are hosting a college reunion, bridal shower, farewell evening, family celebration, or match-night screening, Gojo Cinema gives your group an exclusive lounge-meets-theatre setting.",
      "Enjoy big-screen entertainment, custom playlists, generous grazing boards, and warm attentive hospitality—all without sharing the room with strangers.",
    ],
    heroImage: "/images/exp-private-parties.jpg",
    cardImage: "/images/exp-private-parties.jpg",
    galleryImages: [
      {
        src: "/images/exp-private-parties.jpg",
        alt: "Group celebration under the Gojo Cinema banner with black and gold balloons and cake table",
        caption: "Private Group Party Hall",
      },
      {
        src: "/images/gal-reception-lounge.jpg",
        alt: "Gojo Cinema reception lounge with chandelier, plush blue sofa, and festive balloons",
        caption: "Welcoming Party Lounge",
      },
      {
        src: "/images/hero-theatre.jpg",
        alt: "Private cinema screening suite ready for group entertainment",
        caption: "Big-Screen Entertainment",
      },
    ],
    highlights: [
      {
        title: "Flexible Group Atmosphere",
        detail: "Designed equally well for lively conversations, screenings, music, and toasts.",
      },
      {
        title: "Audio-Visual Versatility",
        detail: "Stream movies, live matches, nostalgic photo reels, or curated party playlists.",
      },
      {
        title: "Shareable Party Dining",
        detail: "Platters, sliders, warm appetisers, desserts, and refreshing beverage pitchers.",
      },
      {
        title: "Tailored Occasion Styling",
        detail: "Subtle golden decor accents personalised for reunions, showers, or farewells.",
      },
    ],
    customisationOptions: [
      "Custom welcome backdrop or screen banner",
      "Group dining & mocktail packages",
      "Sports, cinema, or music-video screening modes",
      "Extended evening celebration hours on request",
    ],
    idealFor: "Friends' reunions, family evenings, bridal/baby showers, farewells, and team socials",
    suggestedDuration: "3 to 4 Hours",
    faqs: [
      {
        question: "What group sizes can you accommodate for private parties?",
        answer:
          "Share your expected guest count in the booking enquiry form and our team will recommend the ideal seating and dining configuration.",
      },
      {
        question: "Can we play our own music playlist during the gathering?",
        answer:
          "Yes, you can play your curated music playlists or switch seamlessly between music and big-screen visuals.",
      },
    ],
    seoTitle: "Private Party Venue & Group Celebrations | Gojo Cinema",
    seoDescription:
      "Book a luxury private celebration space for friends' reunions, family gatherings, and special get-togethers at Gojo Cinema.",
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Signature Private Suite",
    category: "Our Theatre",
    imageUrl: "/images/hero-theatre.jpg",
    alt: "Gojo Cinema private screening suite with burgundy recliners, starry ceiling, and large cinema screen",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-2",
    title: "Velvet Mural Lounge",
    category: "Our Theatre",
    imageUrl: "/images/intro-lounge.jpg",
    alt: "Private entertainment lounge with emerald and violet velvet sofas, mountain mural, and projector",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-3",
    title: "VIP Burgundy Recliners",
    category: "Movie Experiences",
    imageUrl: "/images/exp-private-movie.jpg",
    alt: "Plush burgundy velvet recliners under starry fibre-optic ceiling and architectural wall lights",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-4",
    title: "Cloud-Ceiling Velvet Suite",
    category: "Movie Experiences",
    imageUrl: "/images/gal-cloud-suite.jpg",
    alt: "Blue velvet private cinema suite with illuminated cloud ceiling and large projection screen",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-5",
    title: "Big-Screen Family Birthday",
    category: "Birthday Celebrations",
    imageUrl: "/images/exp-birthday.jpg",
    alt: "Family birthday celebration in Gojo Cinema suite with balloons, cake cutting, and birthday screen backdrop",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-6",
    title: "Golden Birthday Suite Styling",
    category: "Birthday Celebrations",
    imageUrl: "/images/gal-birthday-suite.jpg",
    alt: "Private cinema birthday setup with golden foil balloons, rose petals, and big-screen birthday graphics",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-7",
    title: "Lounge Drinks & Kitty Gathering",
    category: "Kitty Parties",
    imageUrl: "/images/exp-kitty-party.jpg",
    alt: "Friends and family enjoying chilled cafe drinks around a table at Gojo Cinema lounge",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-8",
    title: "Pav Bhaji & Ice Cream Platter",
    category: "Food & Dining",
    imageUrl: "/images/exp-private-dining.jpg",
    alt: "Freshly served butter pav bhaji with toasted buns and chocolate-chip ice cream bowls",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-9",
    title: "Freshly Baked Cafe Pizza",
    category: "Food & Dining",
    imageUrl: "/images/gal-pizza-dining.jpg",
    alt: "Loaded veggie cheese pizza served fresh on matte black plates",
    featured: false,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-10",
    title: "Private Group Banquet Dining",
    category: "Food & Dining",
    imageUrl: "/images/gal-family-feast.jpg",
    alt: "Family and friends dining together over a full Indian banquet spread at Gojo Cinema",
    featured: false,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-11",
    title: "Romantic Anniversary Suite",
    category: "Special Celebrations",
    imageUrl: "/images/exp-anniversary.jpg",
    alt: "Private suite styled with Happy Anniversary balloons, pink tulle canopy, and rose petals",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "gal-12",
    title: "Gojo Cinema Group Celebration",
    category: "Special Celebrations",
    imageUrl: "/images/exp-private-parties.jpg",
    alt: "Group celebration beneath the Gojo Cinema banner with black and gold balloons",
    featured: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    guestName: "[Sample Guest Review — Replace With Real Testimonial]",
    occasion: "Birthday Celebration",
    quote:
      "Having the entire screening room styled just for our surprise birthday made the evening feel deeply personal. The food, warm lighting, and privacy were unmatched.",
    isPlaceholder: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "test-2",
    guestName: "[Sample Guest Review — Replace With Real Testimonial]",
    occasion: "Anniversary Experience",
    quote:
      "It felt like stepping into our own luxury lounge rather than a public theatre. Watching our memories play on the big screen over dinner was unforgettable.",
    isPlaceholder: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "test-3",
    guestName: "[Sample Guest Review — Replace With Real Testimonial]",
    occasion: "Kitty Party Gathering",
    quote:
      "Our entire group loved having a private space where we could chat freely, enjoy great snacks, play games, and watch a movie without any disturbance.",
    isPlaceholder: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];

export const DEFAULT_DATABASE: SiteDatabase = {
  experiences: DEFAULT_EXPERIENCES,
  gallery: DEFAULT_GALLERY,
  testimonials: DEFAULT_TESTIMONIALS,
  contact: DEFAULT_CONTACT,
  enquiries: [],
};
