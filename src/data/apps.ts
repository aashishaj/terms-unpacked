export type ClauseCategory =
  | "tracking"
  | "content"
  | "ads"
  | "data-sharing"
  | "account"
  | "policy";

export interface Clause {
  id: string;
  title: string;
  summary: string;
  category: ClauseCategory;
  originalText: string;
  sourceSection: string;
  explore: {
    whatItMeans: string;
    whenItApplies: string;
    whyItExists: string;
    tradeoff: string;
  };
}

export interface AppData {
  id: string;
  name: string;
  icon: string;
  color: string;
  policyUrl: string;
  lastFetched: string;
  clauses: Clause[];
}

export const categoryLabels: Record<ClauseCategory, string> = {
  tracking: "Location & Tracking",
  content: "Content & Ownership",
  ads: "Ads & Personalization",
  "data-sharing": "Data Sharing",
  account: "Account Control",
  policy: "Policy Changes",
};

export const categoryIcons: Record<ClauseCategory, string> = {
  tracking: "📍",
  content: "📄",
  ads: "🎯",
  "data-sharing": "🔗",
  account: "🔒",
  policy: "📋",
};

export const apps: AppData[] = [
  {
    id: "instagram",
    name: "Instagram",
    icon: "📸",
    color: "hsl(330, 70%, 55%)",
    policyUrl: "https://privacycenter.instagram.com/policy",
    lastFetched: "2025-01-15",
    clauses: [
      {
        id: "ig-1",
        title: "Background location tracking",
        summary: "We may collect your precise location even when you're not actively using the app.",
        category: "tracking",
        originalText: "We collect information about your precise location... including through GPS, Bluetooth, and WiFi connections. We may collect this information even when you're not using our Products.",
        sourceSection: "Information We Collect — Device Information",
        explore: {
          whatItMeans: "Instagram can pinpoint your physical location using your phone's GPS, nearby Bluetooth devices, and WiFi networks — even when the app is closed or running in the background.",
          whenItApplies: "Whenever location permissions are enabled on your device. This isn't limited to moments when you're posting or browsing.",
          whyItExists: "Meta uses location data to serve location-relevant ads, suggest nearby places, and provide location-based features like geotagged stories.",
          tradeoff: "You get location-aware features. Meta gets a continuous map of where you go, which becomes part of your advertising profile.",
        },
      },
      {
        id: "ig-2",
        title: "Permanent content license",
        summary: "We get a non-exclusive, royalty-free, worldwide license to use, distribute, and modify your content.",
        category: "content",
        originalText: "When you share, post, or upload content that is covered by intellectual property rights... you grant us a non-exclusive, transferable, sub-licensable, royalty-free, and worldwide license to host, use, distribute, modify, run, copy, publicly perform or display, translate, and create derivative works of your content.",
        sourceSection: "Permissions You Give to Us",
        explore: {
          whatItMeans: "Every photo, video, or story you post gives Instagram broad rights to use that content in almost any way — including modifying it, displaying it elsewhere, and sublicensing it to partners.",
          whenItApplies: "The moment you upload any content. The license persists until you delete the content and it's been removed from all systems.",
          whyItExists: "Instagram needs legal permission to display your content, serve it to followers, resize images, create thumbnails, and include it in promotional materials.",
          tradeoff: "You keep ownership of your content. But Instagram gets extremely broad usage rights that go well beyond simply displaying your post.",
        },
      },
      {
        id: "ig-3",
        title: "Cross-platform ad profiling",
        summary: "We use your activity across Meta products to personalize the ads you see.",
        category: "ads",
        originalText: "We use the information we have... to select and personalize ads, offers, and other sponsored content that we show you. We use information across our Products and across your devices.",
        sourceSection: "How We Use Information — Ads",
        explore: {
          whatItMeans: "Your activity on Instagram, Facebook, WhatsApp, and Messenger is combined into a single advertising profile. What you search, like, watch, and message about influences what ads you see.",
          whenItApplies: "Continuously. Every interaction feeds into ad personalization algorithms across all Meta platforms.",
          whyItExists: "Advertising is Meta's primary revenue source. Cross-platform profiling makes ads more targeted and therefore more valuable to advertisers.",
          tradeoff: "Ads may be more relevant to your interests. But your behavior across multiple apps is being continuously analyzed and monetized.",
        },
      },
      {
        id: "ig-4",
        title: "Third-party data sharing",
        summary: "We share your information with advertisers, measurement partners, and other third parties.",
        category: "data-sharing",
        originalText: "We provide information and content to vendors and service providers who support our business... We also share information with advertisers about the performance of their ads... and measurement partners.",
        sourceSection: "How Is This Information Shared?",
        explore: {
          whatItMeans: "Your data flows to advertising partners, analytics companies, and business services that work with Meta. This includes information about what you do, what you're interested in, and how you respond to ads.",
          whenItApplies: "Ongoing. Data sharing with partners happens as part of normal business operations.",
          whyItExists: "Advertisers need performance data. Meta's business model depends on a network of partners for ad delivery, measurement, and business tools.",
          tradeoff: "The platform remains free to use. Your data becomes a product that flows through an ecosystem of companies you may never interact with directly.",
        },
      },
      {
        id: "ig-5",
        title: "Account suspension without notice",
        summary: "We can disable or terminate your account if we determine you've violated our terms.",
        category: "account",
        originalText: "We can also terminate or disable your account if we determine that you have clearly, seriously or repeatedly breached our Terms... We may also disable or terminate your account if legally required to do so.",
        sourceSection: "Account Suspension and Termination",
        explore: {
          whatItMeans: "Instagram can lock you out of your account — removing access to all your content, followers, and messages — based on their determination that you broke the rules.",
          whenItApplies: "Whenever Instagram's moderation systems or review teams flag your account. This can happen with or without prior warning.",
          whyItExists: "Platforms need enforcement mechanisms to maintain community standards and comply with legal requirements.",
          tradeoff: "The platform can maintain safety standards. But you have limited appeal options and the decision process isn't fully transparent.",
        },
      },
      {
        id: "ig-6",
        title: "Unilateral terms updates",
        summary: "We may update these terms at any time, and continued use means you accept the changes.",
        category: "policy",
        originalText: "We may update this Policy from time to time. We'll notify you of any changes... before the changes take effect and give you the opportunity to review them before you choose to continue using our Products.",
        sourceSection: "Policy Updates",
        explore: {
          whatItMeans: "Instagram can change what they do with your data or how the platform works by updating their terms. If you keep using the app after the update, you've agreed to the new terms.",
          whenItApplies: "Whenever Meta decides to update their policies. They commit to notifying you, but continuing to use the app counts as acceptance.",
          whyItExists: "Laws change, business models evolve, and new features need new legal frameworks. Static terms would become outdated quickly.",
          tradeoff: "The platform can adapt to new situations. But you're agreeing to a moving target — future terms may differ significantly from what you originally accepted.",
        },
      },
    ],
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: "🎵",
    color: "hsl(350, 80%, 50%)",
    policyUrl: "https://www.tiktok.com/legal/privacy-policy",
    lastFetched: "2025-01-15",
    clauses: [
      {
        id: "tt-1",
        title: "Keystroke pattern collection",
        summary: "We may collect information about how you type, including keystroke patterns and rhythms.",
        category: "tracking",
        originalText: "We automatically collect certain information from you when you use the Platform, including... keystroke patterns or rhythms.",
        sourceSection: "Information We Collect Automatically",
        explore: {
          whatItMeans: "TikTok can record the way you type — not just what you type, but the timing and rhythm of your keystrokes. This creates a behavioral biometric that's nearly as unique as a fingerprint.",
          whenItApplies: "When you're typing in the app — searching, commenting, messaging, or entering any text.",
          whyItExists: "Keystroke dynamics can be used for fraud detection, bot prevention, and user identification. It helps distinguish real users from automated accounts.",
          tradeoff: "Better security against bots and fake accounts. But an intimate behavioral pattern — how you physically type — becomes collectible data.",
        },
      },
      {
        id: "tt-2",
        title: "Broad content license",
        summary: "You grant us an unconditional, irrevocable, worldwide license to use your content in any way.",
        category: "content",
        originalText: "You grant us an unconditional irrevocable, non-exclusive, royalty-free, fully transferable, perpetual worldwide licence to use, modify, adapt, reproduce, make derivative works of, publish and/or transmit, and/or distribute your User Content.",
        sourceSection: "Your Content",
        explore: {
          whatItMeans: "Every video you post gives TikTok a permanent, irrevocable right to use it however they want — including modifying it, republishing it, and licensing it to others. 'Irrevocable' means you can't take this permission back.",
          whenItApplies: "The moment you upload any content. Unlike some platforms, TikTok's license is described as irrevocable and perpetual.",
          whyItExists: "TikTok needs rights to display, share, and distribute your content. The broad language gives them maximum flexibility for current and future uses.",
          tradeoff: "Your content reaches a massive audience. But the license language is among the broadest of any major platform — 'irrevocable' and 'perpetual' are strong terms.",
        },
      },
      {
        id: "tt-3",
        title: "Facial feature analysis",
        summary: "We may collect biometric identifiers including faceprints and voiceprints.",
        category: "tracking",
        originalText: "We may collect biometric identifiers and biometric information as defined under US laws, such as faceprints and voiceprints.",
        sourceSection: "Image and Audio Information",
        explore: {
          whatItMeans: "TikTok may analyze your face and voice to create unique mathematical representations — faceprints and voiceprints — that can be used to identify you.",
          whenItApplies: "When you create or appear in videos. Facial analysis can happen during recording, editing with filters, or potentially during content moderation.",
          whyItExists: "Biometric data enables face filters, effects, content moderation, age verification, and potentially identity verification.",
          tradeoff: "You get fun face filters and effects. TikTok gets biometric data that is uniquely and permanently tied to your physical identity.",
        },
      },
      {
        id: "tt-4",
        title: "Data transfers to other jurisdictions",
        summary: "Your information may be stored and processed in countries outside where you live.",
        category: "data-sharing",
        originalText: "We store the information we collect in secure servers located in the United States, Malaysia, and Singapore... Your information may be accessed by our corporate group... located outside your home country.",
        sourceSection: "Where We Store Your Information",
        explore: {
          whatItMeans: "Your data may be stored in and accessed from multiple countries, each with different privacy laws and government access rules.",
          whenItApplies: "All the time. Your data is stored across multiple jurisdictions as part of normal operations.",
          whyItExists: "TikTok operates globally and needs infrastructure in multiple regions for performance, redundancy, and to serve users worldwide.",
          tradeoff: "The app works fast globally. But your data falls under the legal jurisdiction of countries you may not have considered — and their governments' data access powers.",
        },
      },
      {
        id: "tt-5",
        title: "Content removal and account termination",
        summary: "We can remove your content or suspend your account at our discretion.",
        category: "account",
        originalText: "We may remove or restrict access to any User Content... if we reasonably believe it is in breach of these Terms... We may also suspend or terminate your account.",
        sourceSection: "Suspension and Termination",
        explore: {
          whatItMeans: "TikTok can delete your videos or lock your account based on their own assessment of whether you've broken the rules. Given the irrevocable content license, they retain rights to content even after removal.",
          whenItApplies: "Whenever TikTok's moderation systems or teams decide content or behavior violates their guidelines.",
          whyItExists: "Content moderation is necessary for platform safety, legal compliance, and community standards.",
          tradeoff: "The platform can address harmful content. But moderation decisions are made by the platform with limited transparency into the process.",
        },
      },
      {
        id: "tt-6",
        title: "Terms can change anytime",
        summary: "We may update these terms from time to time and your continued use constitutes acceptance.",
        category: "policy",
        originalText: "We may amend these Terms from time to time. We will use commercially reasonable efforts to generally notify all users of any material changes... your continued access to or use of the Platform after the date of the updated Terms constitutes your acceptance.",
        sourceSection: "Changes to These Terms",
        explore: {
          whatItMeans: "TikTok can change the rules of the agreement whenever they want. They'll try to let you know about big changes, but using the app after changes go live means you agree.",
          whenItApplies: "Whenever TikTok updates their terms. Continued use equals consent.",
          whyItExists: "Platform policies need to evolve with the product, legal requirements, and business needs.",
          tradeoff: "The platform can adapt. But you're perpetually consenting to terms you haven't read yet.",
        },
      },
    ],
  },
  {
    id: "uber",
    name: "Uber",
    icon: "🚗",
    color: "hsl(0, 0%, 10%)",
    policyUrl: "https://www.uber.com/legal/en/document/?name=privacy-notice",
    lastFetched: "2025-01-15",
    clauses: [
      {
        id: "ub-1",
        title: "Trip surveillance data",
        summary: "We collect precise location data, route information, and sensor data during every trip.",
        category: "tracking",
        originalText: "We collect precise or approximate location data from riders' and drivers' mobile devices... including during the trip and even when the app is running in the background.",
        sourceSection: "Data Collection — Location Data",
        explore: {
          whatItMeans: "Uber tracks your exact location before, during, and after rides. Your phone's accelerometer and gyroscope data are also collected, which can reveal how the vehicle moves.",
          whenItApplies: "From the moment you open the app to request a ride, throughout the journey, and potentially afterward if background location is enabled.",
          whyItExists: "Location data is essential for matching riders with drivers, calculating fares, optimizing routes, and ensuring safety features work.",
          tradeoff: "The ride-hailing service functions. But Uber accumulates a detailed history of everywhere you've traveled.",
        },
      },
      {
        id: "ub-2",
        title: "Contacts and calendar access",
        summary: "We may collect data from your address book and calendar if you grant permission.",
        category: "data-sharing",
        originalText: "We may collect data from users' address books... and calendar information on the device.",
        sourceSection: "Data Collection — Other Sources",
        explore: {
          whatItMeans: "If you grant permission, Uber can read your phone contacts and calendar entries — not just for ride-related features, but potentially for marketing and social features.",
          whenItApplies: "When you grant contacts or calendar permissions. Some features like splitting fares or scheduling rides may request this access.",
          whyItExists: "Contact data enables features like fare splitting and ride sharing. Calendar data could enable proactive ride suggestions.",
          tradeoff: "Convenient social features. But your personal contacts and schedule become part of Uber's data collection.",
        },
      },
      {
        id: "ub-3",
        title: "Automated decision-making",
        summary: "We use your data to make automated decisions that may significantly affect you.",
        category: "ads",
        originalText: "We use personal data to make automated decisions relating to use of our services... including deactivating users who are identified as having engaged in fraud or activity that may otherwise harm Uber, its users, or others.",
        sourceSection: "How We Use Personal Data",
        explore: {
          whatItMeans: "Algorithms — not humans — may decide whether you can use Uber, what prices you see, or whether your account gets flagged. These decisions happen automatically based on your data profile.",
          whenItApplies: "Throughout your use of the service. Automated systems continuously evaluate user behavior and account status.",
          whyItExists: "At Uber's scale, human review of every decision isn't feasible. Automated systems handle fraud detection, pricing, and safety screening.",
          tradeoff: "Fast, scalable service. But consequential decisions about your access to transportation are made by algorithms with limited transparency.",
        },
      },
      {
        id: "ub-4",
        title: "Data shared with insurance and government",
        summary: "We may share your data with insurance companies, law enforcement, and government authorities.",
        category: "data-sharing",
        originalText: "We may share data with... insurance companies... law enforcement officials, government authorities, airports... in connection with claims, disputes, legal proceedings, or as required by law.",
        sourceSection: "Data Sharing and Disclosure",
        explore: {
          whatItMeans: "Your trip history, location data, and personal information can be shared with insurance companies handling claims and with law enforcement or government agencies — sometimes without your direct knowledge.",
          whenItApplies: "During insurance claims, legal disputes, legal investigations, or when legally compelled. Also proactively in some safety situations.",
          whyItExists: "Legal compliance requirements, insurance claim processing, and cooperation with law enforcement are standard business obligations.",
          tradeoff: "Legal and insurance processes work. But your detailed movement history is available to entities beyond Uber.",
        },
      },
      {
        id: "ub-5",
        title: "Safety score and deactivation",
        summary: "We may deactivate your account based on safety scores and reports from others.",
        category: "account",
        originalText: "Uber may deactivate or otherwise restrict access to the Uber apps... based on information received from third parties, including riders, restaurant/store partners, and law enforcement.",
        sourceSection: "Account Deactivation",
        explore: {
          whatItMeans: "Your ability to use Uber can be revoked based on ratings, reports from drivers or other users, or third-party information. You may lose access to your ride history and payment methods.",
          whenItApplies: "When Uber's systems or staff determine your account poses a safety or policy concern, based on accumulated signals.",
          whyItExists: "Safety is critical in a service involving physical encounters between strangers. Enforcement mechanisms protect all users.",
          tradeoff: "The platform maintains safety standards. But your transportation access depends on a score influenced by subjective reports.",
        },
      },
      {
        id: "ub-6",
        title: "Pricing based on personal data",
        summary: "We may use your data to personalize the prices you see.",
        category: "ads",
        originalText: "We use the data we collect to... provide personalized or non-personalized ads... personalize prices, including through estimated time of arrival and surge pricing based on predicted demand.",
        sourceSection: "How We Use Personal Data — Personalization",
        explore: {
          whatItMeans: "The price you see for a ride may be different from what another person sees for the same trip. Your data — including location patterns, device type, and usage history — can influence pricing.",
          whenItApplies: "Every time you request a ride. Dynamic pricing considers multiple data points beyond just supply and demand.",
          whyItExists: "Personalized pricing helps balance supply and demand. It's also a revenue optimization strategy.",
          tradeoff: "Prices reflect real-time conditions. But you may be paying more or less based on what your data signals about your willingness to pay.",
        },
      },
    ],
  },
  {
    id: "spotify",
    name: "Spotify",
    icon: "🎧",
    color: "hsl(141, 73%, 42%)",
    policyUrl: "https://www.spotify.com/legal/privacy-policy/",
    lastFetched: "2025-01-15",
    clauses: [
      {
        id: "sp-1",
        title: "Listening behavior tracking",
        summary: "We collect detailed data about what you listen to, when, and how you interact with content.",
        category: "tracking",
        originalText: "We collect information about your use of the Service, such as... your interactions with content... your search queries... your listening history.",
        sourceSection: "Personal Data We Collect — Usage Data",
        explore: {
          whatItMeans: "Every song you play, skip, repeat, save, or search for is recorded. Spotify knows your listening habits down to exact timestamps, including what you listen to at specific times of day.",
          whenItApplies: "Every moment you use Spotify — playing music, browsing, searching, or even pausing.",
          whyItExists: "Listening data powers recommendations, Discover Weekly, Wrapped, and personalized playlists. It's core to the product experience.",
          tradeoff: "Excellent music recommendations. But Spotify builds an intimate behavioral profile that reflects your moods, habits, and daily routines.",
        },
      },
      {
        id: "sp-2",
        title: "Voice data collection",
        summary: "We may collect and process voice data when you use voice-enabled features.",
        category: "tracking",
        originalText: "With your permission, we may collect information through... voice controls. Where you have given permission, we collect voice data when you interact with Spotify via voice-enabled features.",
        sourceSection: "Personal Data We Collect — Voice Data",
        explore: {
          whatItMeans: "When you use 'Hey Spotify' or voice search, your voice is recorded and processed. This audio data can be analyzed for content and speech patterns.",
          whenItApplies: "When you activate and use voice features. This requires explicit permission.",
          whyItExists: "Voice features need audio data to function. Recordings may be used to improve speech recognition accuracy.",
          tradeoff: "Hands-free convenience. But recordings of your voice become part of Spotify's data collection.",
        },
      },
      {
        id: "sp-3",
        title: "Ad-driven data profiling",
        summary: "We use your data to build a profile for targeted advertising across platforms.",
        category: "ads",
        originalText: "We use your personal data to... provide and personalize ads... We may use your data to show you ads on other platforms and services.",
        sourceSection: "How We Use Your Personal Data — Advertising",
        explore: {
          whatItMeans: "Your listening habits, demographics, and behavior create an advertising profile that's used not just within Spotify, but shared with ad partners to target you elsewhere on the internet.",
          whenItApplies: "Continuously for free-tier users. Premium users have reduced but not eliminated data profiling.",
          whyItExists: "Spotify's free tier is ad-supported. Targeted ads are more valuable than generic ones.",
          tradeoff: "Free music streaming. But your musical taste and listening patterns become signals for advertisers across the web.",
        },
      },
      {
        id: "sp-4",
        title: "Data sharing with partners",
        summary: "We share your data with advertising partners, measurement companies, and other third parties.",
        category: "data-sharing",
        originalText: "We may share your personal data with... advertising partners... measurement companies... service providers... academic researchers.",
        sourceSection: "Sharing Your Personal Data",
        explore: {
          whatItMeans: "Your listening data, demographics, and usage patterns flow to a network of advertising and analytics companies. Researchers may also receive anonymized versions of your data.",
          whenItApplies: "Ongoing, as part of normal business operations.",
          whyItExists: "Spotify's business model depends on advertising partnerships and needs measurement to prove ad effectiveness.",
          tradeoff: "A robust free tier supported by ads. But your data circulates through an ecosystem of companies you didn't directly choose to share with.",
        },
      },
      {
        id: "sp-5",
        title: "Content removal rights",
        summary: "We can remove content or restrict features without prior notice.",
        category: "account",
        originalText: "We may... remove or restrict access to content... or restrict or remove access to the Service... at any time without prior notice.",
        sourceSection: "Rights We Reserve",
        explore: {
          whatItMeans: "Songs, podcasts, or playlists you've saved can disappear from your library. Features you rely on can be changed or removed without warning.",
          whenItApplies: "At any time. Licensing changes, policy violations, or business decisions can trigger content removal.",
          whyItExists: "Music licensing is complex and time-limited. Spotify needs flexibility to manage its catalog and platform.",
          tradeoff: "Access to millions of songs. But you never truly 'own' your library — it exists at Spotify's discretion.",
        },
      },
      {
        id: "sp-6",
        title: "Terms updates with continued use as consent",
        summary: "Continued use after terms changes means you agree to the new terms.",
        category: "policy",
        originalText: "We may make changes to these Terms... from time to time. If we make changes, we will post the revised Terms... Your continued use of the Service after changes become effective means you agree to the revised Terms.",
        sourceSection: "Changes to These Terms",
        explore: {
          whatItMeans: "Spotify can change what they do with your data or how the service works. Opening the app after changes counts as agreeing to them.",
          whenItApplies: "Whenever Spotify updates their terms. They'll post changes, but continued use equals acceptance.",
          whyItExists: "Services evolve and need flexible legal frameworks. Static terms would limit product development.",
          tradeoff: "The service keeps improving. But you're continuously consenting to unknown future changes.",
        },
      },
    ],
  },
];
