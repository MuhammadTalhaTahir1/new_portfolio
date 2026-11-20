export const personalInfo = {
  name: "Muhammad Talha Tahir",
  role: "React Native Developer",
  subRole: "Fintech · AI · Cross-Platform Mobile",
  bio: "I'm all about building mobile apps that solve real problems and feel great to use 💡 — clean UI on the surface, rock-solid native logic underneath. From fintech wallets to AI-powered tools, I craft cross-platform iOS and Android apps that real users actually love. Almost 3 years deep into React Native — always shipping, always building. Let's connect. 🚀",
  email: "talhatahir1455@gmail.com",
  github: "https://github.com/MuhammadTalhaTahir1",
  linkedin: "https://www.linkedin.com/in/muhammad-talha-tahir12",
  availableForHire: true,
};

export const stats = [
  { label: "Years Experience", value: 4, suffix: "+" },
  { label: "Live Apps", value: 6, suffix: "+" },
  { label: "App Users", value: 10, suffix: "K+" },
  { label: "Platforms", value: 2, suffix: " (iOS & Android)" },
];

export const skills = [
  {
    category: "Mobile",
    items: ["React Native (CLI & Expo)", "iOS", "Android", "Swift"],
  },
  {
    category: "Languages & APIs",
    items: ["JavaScript", "TypeScript", "GraphQL", "REST APIs", "Socket.IO", "Agora SDK"],
  },
  {
    category: "State & Data",
    items: ["Redux Toolkit", "RTK Query", "Zustand"],
  },
  {
    category: "Backend & Cloud",
    items: ["Firebase", "Supabase", "Cloud Functions", "Edge Functions", "MongoDB", "SQL / SQLite"],
  },
  {
    category: "Payments & Subs",
    items: ["Stripe", "Xendit", "Superwall", "RevenueCat", "In-App Purchases"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "GitLab", "GitHub", "Android Studio", "Xcode", "Notifee", "Jira", "Trello", "ClickUp"],
  },
];

export const projects = [
  {
    id: "palmz",
    name: "Palmz",
    category: "Tourism & Service",
    description: "A location-based tourism and service platform for Gili Island's, enabling users to discover places, order food, and book various activities seamlessly.",
    bullets: [
      "Developed an end-to-end ferry/boat booking system including search, cart management, passenger details, and order processing using ViaFerry APIs with GraphQL, with efficient data handling and storage using Firebase Firestore.",
      "Integrated Xendit payment gateway (QRIS, OVO, bank transfer, and card payments) and implemented Firebase Cloud Functions for notifications, background jobs, email automation, and scheduled (cron) tasks."
    ],
    tech: [
      "React Native",
      "GraphQL",
      "Firebase Firestore",
      "Cloud Functions",
      "Xendit",
      "QRIS",
      "OVO",
      "Bank Transfer",
      "Card Payments",
    ],
    links: {
      appStore: "https://apps.apple.com/pk/app/palmz-the-gilis-app/id1463201590",
      playStore: "https://play.google.com/store/apps/details?id=io.gilipedeller&pcampaignid=web_share",
    },
  },
  {
    id: "cercles",
    name: "Cercles",
    category: "Lifestyle / Travel",
    description: "A private, members-only home-sharing and lifestyle app enabling trusted communities to connect, share homes, and plan travel experiences.",
    bullets: [
      "Worked on core application flows including member listings, communities, and booking features, along with map-based functionalities.",
      "Implemented deep linking (custom schemes + universal links) with deferred routing and optimized features for improved performance and user experience."
    ],
    tech: ["React Native", "Deep Linking", "Universal Links", "Maps", "Deferred Routing"],
    links: {
      appStore: "https://apps.apple.com/pk/app/cercles/id6476060173",
    },
  },
  {
    id: "kineta-charge",
    name: "Kineta Charge",
    category: "EV Charging",
    description: "An EV charging platform designed to display real-time charging information and enhance user engagement through interactive mobile and station interfaces.",
    bullets: [
      "Revamped the application UI/UX and implemented a v1 -> v2 versioning strategy for safe production rollout.",
      "Implemented Live Activities on the user-side iOS application (Swift) using WebSocket-based real-time data to display live charging status and progress."
    ],
    tech: ["React Native", "Swift", "Live Activities", "WebSockets", "Versioning"],
    links: {
      appStore: "https://apps.apple.com/pk/app/kineta-charge/id6478640310",
    },
  },
  {
    id: "kahpay",
    name: "KahPay",
    category: "Fintech",
    description: "A fintech mobile application (similar to digital wallet platforms) designed for the US market, enabling secure and seamless financial transactions.",
    bullets: [
      "Developed the application from scratch, building reusable and scalable components with responsive UI design.",
      "Implemented Stripe payment integration, biometric authentication, QR-based payments, and contact-based user interactions, along with RTK Query for efficient API handling and state management."
    ],
    tech: ["React Native", "Stripe", "Biometrics", "QR Payments", "RTK Query"],
    links: {},
  },
  {
    id: "mychat",
    name: "myChat",
    category: "Communication",
    icon: "chat" as const,
    description:
      "A privacy-first real-time messaging and calling app with end-to-end encryption, offline-first delivery, and HD voice/video calling — built for users who want WhatsApp-grade reliability without the data trade-offs.",
    bullets: [
      "Architected an offline-first chat pipeline on Socket.IO with a SQLCipher-encrypted local SQLite store and a per-user outbox that flushes on reconnect, so messages never get lost on flaky networks. Real-time receipts, typing indicators, and message status all stream through a single typed event router.",
      "Integrated Agora RTC for HD 1:1 voice and video calls, Signal Protocol key registration for forward-secret conversations, RevenueCat for tiered in-app subscriptions (Platinum), biometric / Face ID app lock with PIN fallback, Notifee + FCM/APNs for cross-platform push, JailMonkey for jailbreak/root detection, and Google AdMob for monetization.",
    ],
    tech: [
      "React Native",
      "Expo SDK 54",
      "New Architecture",
      "Socket.IO",
      "Agora RTC",
      "SQLCipher",
      "Signal Protocol",
      "JWT + Keychain",
      "Biometrics / Face ID",
      "RevenueCat",
      "FCM / APNs",
      "Notifee",
      "AdMob",
      "Zustand",
      "React Query",
    ],
    links: {},
  },
  {
    id: "nonna",
    name: "Nonna",
    category: "AI Meal Planner",
    description: "An AI-powered mobile application that generates personalized recipes based on available ingredients using image recognition and smart recommendations.",
    bullets: [
      "Developed the application from scratch using AI-assisted workflows, with a responsive, component-based UI.",
      "Integrated in-app purchases and subscriptions (Superwall) and implemented RTK Query for API handling and state management."
    ],
    tech: ["React Native", "AI", "Image Recognition", "Superwall Subscriptions", "RTK Query"],
    links: {
      appStore: "https://apps.apple.com/pk/app/nonna-meal-planner-and-recipes/id6742455304",
    },
  },
];

export const experience = [
  {
    company: "TxLabz",
    role: "React Native Developer",
    period: "Feb 2025 – Present",
    description: "Leading mobile development initiatives, focusing on high-performance React Native applications and cross-platform architecture.",
  },
  {
    company: "The First Sol",
    role: "Associate React Native Developer",
    period: "May 2024 – Feb 2025",
    description: "Developed and maintained several live applications, implementing complex UI/UX and integrating third-party services.",
  },
  {
    company: "Codek Solutions",
    role: "React Native Developer",
    period: "Jul 2022 – Apr 2024",
    description: "Focused on building robust mobile solutions and optimizing app performance for iOS and Android platforms.",
  },
];
