export const GITHUB_PROFILE = "https://github.com/ahmedmuhamedelrashed-create";

export type ProjectCategory = "mobile";

export interface Project {
  name: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
  github?: string;
  live: string;
  note?: string;
}

const gh = (repo: string) => `${GITHUB_PROFILE}/${repo}`;

export const projects: Project[] = [
  {
    name: "notes_app",
    title: "Notes App",
    category: "mobile",
    description: "Notes: create, edit and delete, categories, note lock, search.",
    tags: ["Flutter", "Dart", "BLoC", "Clean Architecture", "Drift", "get_it", "go_router", "Arabic/English (RTL)", "41 tests"],
    github: gh("notes_app"),
    live: "https://ahmed-notes-app.web.app/",
  },
  {
    name: "expense_tracker",
    title: "Expense Tracker",
    category: "mobile",
    description: "Expenses: categories, charts, monthly budget and alerts.",
    tags: ["Flutter", "BLoC", "Hive", "fl_chart", "Budget & alert logic", "Material 3", "31 tests"],
    github: gh("expense_tracker"),
    live: "https://ahmed-expense-tracker.web.app/#/expenses",
  },
  {
    name: "recipe_app",
    title: "Recipe App",
    category: "mobile",
    description: "Recipes: API, search and filter by ingredients, offline favourites.",
    tags: ["Flutter", "Dio", "REST API", "Time-based caching", "Hive", "Loading/error/empty states", "45 tests"],
    github: gh("recipe_app"),
    live: "https://arraba-recipe-app.web.app/",
  },
  {
    name: "ecommerce_shop_app",
    title: "E-commerce Shop",
    category: "mobile",
    description: "Shop: products and categories, cart, orders, local sign-in.",
    tags: ["Flutter", "Multiple Blocs (decoupled)", "Local authentication", "Cart & order state", "Dependency injection", "48 tests"],
    github: gh("ecommerce_shop_app"),
    live: "https://arraba-shop-app.web.app/#/shop",
  },
  {
    name: "chat_app",
    title: "Chat App",
    category: "mobile",
    description: "Chat: one-to-one, real-time, presence and read receipts.",
    tags: ["Flutter", "Streams & real-time updates", "Complex state", "Swappable transport layer", "Hive", "67 tests"],
    github: gh("chat_app"),
    live: "https://arraba-chat-app.web.app/",
  },
  {
    name: "learnly_elearning_app",
    title: "Learnly E-Learning",
    category: "mobile",
    description: "Learnly: courses and lessons, quizzes, progress tracking.",
    tags: ["Flutter", "Complex state", "Pure-function progress", "Explicit quiz rules", "Hive", "37 tests"],
    github: gh("learnly_elearning_app"),
    live: "https://arraba-learnly.web.app/#/browse",
  },
  {
    name: "weather_app",
    title: "Weather App",
    category: "mobile",
    description: "Weather: 7-day forecast, city search, favourite cities, device location.",
    tags: ["Flutter", "Dio", "Open-Meteo API", "Location permissions", "Offline cache", "14 tests"],
    github: gh("weather_app"),
    live: "https://arraba-weather-app.web.app/",
  },
  {
    name: "fitness_tracker",
    title: "Fitness Tracker",
    category: "mobile",
    description: "Fitness: workout plans, session logging, weight, timer and stats.",
    tags: ["Flutter", "Cubit + Bloc", "End-timestamp timer", "Derived statistics", "Hive", "35 tests"],
    github: gh("fitness_tracker"),
    live: "https://arraba-fitness-tracker.web.app/#/plans",
  },
  {
    name: "munjaz-flutter",
    title: "Munjaz",
    category: "mobile",
    description: "Munjaz: tasks and projects.",
    tags: ["Flutter", "Clean Architecture (3 layers)", "5 state holders", "Supabase", "Dio", "Unified error mapper", "36 tests"],
    github: gh("munjaz-flutter"),
    live: "https://arraba-munjaz.web.app/#/sign-in",
    note: "Demo login: demo@munjaz.app / demo1234. Data is stored in the browser only.",
  },
];

export interface ClientSite {
  title: string;
  url: string;
}

export const clientSites: ClientSite[] = [
  { title: "El Delta", url: "https://eldelta-woad.vercel.app/#top" },
  { title: "Global Consultant", url: "https://global-consultant-phi.vercel.app/" },
  { title: "EgySolar", url: "https://egysolar.vercel.app/" },
  { title: "BGAD", url: "https://bgad.vercel.app/" },
  { title: "KH Portfolio", url: "https://khportofolio-six.vercel.app/" },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Planet {
  id: string;
  name: string;
  tagline: string;
  color: string; // tailwind gradient classes
  groups: SkillGroup[];
}

export const planets: Planet[] = [
  {
    id: "mobile",
    name: "Mobile Developer",
    tagline: "Android & Flutter apps, plus foundational SwiftUI for iOS",
    color: "from-violet-500 to-fuchsia-500",
    groups: [
      { label: "Mobile Platforms", items: ["Flutter", "Android", "SwiftUI (foundational)", "Unity Engine integration"] },
      { label: "Language & Architecture", items: ["Dart", "OOP", "MVVM", "MVC", "MVP", "S.O.L.I.D Principles", "Data Structures & Algorithms", "Functional Programming (Dart)"] },
      { label: "State Management", items: ["Bloc", "Provider", "GetX", "Riverpod"] },
      { label: "Payment Gateways", items: ["Amazon Payfort", "Mada Pay", "MISPay", "Urway", "Tamara", "Tabby", "Geidea"] },
      { label: "Mobile Security", items: ["SSL Pinning", "Root/Jailbreak Detection", "App Integrity Checks"] },
      { label: "Services & Networking", items: ["Google Maps", "Firebase", "FCM", "Deep Links", "Dio", "Http", "Retrofit"] },
      { label: "Async & Navigation", items: ["Kotlin Coroutines", "RxJava", "Navigation Component", "Asynchronous Programming"] },
      { label: "Tooling & Delivery", items: ["Flutter Flavors", "get_it", "Dagger Hilt", "Git", "GitHub", "GitLab", "Azure", "Fastlane", "Codemagic", "ShoreBird", "Unit Testing", "Agile (Scrum)"] },
      { label: "Database", items: ["Sqflite", "Hive", "Room"] },
      { label: "UX", items: ["Animation", "Localization"] },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    tagline: "Modern, responsive React interfaces",
    color: "from-blue-500 to-cyan-500",
    groups: [
      { label: "Frontend", items: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "RESTful APIs"] },
    ],
  },
  {
    id: "gis",
    name: "GIS & Beyond",
    tagline: "Geospatial tech and soft skills",
    color: "from-pink-500 to-rose-500",
    groups: [
      { label: "GIS & Other", items: ["ArcGIS", "QGIS", "Web Mapping", "Spatial Analysis", "Map Visualization", "Geographic Data Management", "Web Scraping", "AI Marketing"] },
      { label: "Soft Skills", items: ["Teamwork", "Problem Solving", "Technical Reporting", "Creative Thinking"] },
    ],
  },
];

export const SUMMARY =
  "Mobile Software developer building high-quality Android and Flutter applications, with foundational knowledge in Swift UI for iOS. Specialized in writing clean, scalable, and performance-oriented code, with strong expertise in state management, geolocation, real-time communication, and enterprise-level payment integrations such as Amazon Payfort. Experienced in integrating Flutter applications with Unity Engine, enabling real-time interaction and customization of 3D models directly within mobile applications. Passionate about delivering innovative, cross-platform solutions with a strong focus on user experience and system scalability.";

export const TECH_SKILLS: string[] = [
  "Dart",
  "OOP",
  "Architectural patterns (MVVM - MVC - MVP)",
  "Google Maps",
  "Payment gateways ( Amazon Payfort - Mada Pay - MISPay - Urway - Tamara - Tabby - Geidea )",
  "State Management (Bloc - Provider - GetX - Riverpod)",
  "Flutter Flavors",
  "Deep links",
  "Mobile Security (SSL Pinning, Root/Jailbreak Detection, App Integrity Checks)",
  "Dependency injection (get_it - Dagger Hilt)",
  "Data structures & Algorithms",
  "S.O.L.I.D Principles",
  "Version Control & Collaboration (Git - Github - Gitlab - Azure)",
  "Cloud Services & Notifications (Firebase , FCM)",
  "Unit Testing",
  "Functional programming (Dart)",
  "API Integration (Dio - Http - Retrofit)",
  "CI/CD (Fastlane - Codemagic)",
  "Animation",
  "Localization",
  "Agile (Scrum)",
  "Navigation Component",
  "Asynchronous Programming (Kotlin Coroutines - RXJava)",
  "Database (Sqflite - Hive - Room)",
  "ShoreBird",
];

export const FRONTEND_SKILLS: string[] = [
  "React.js",
  "Next.js",
  "JavaScript (ES6+)",
  "TypeScript",
  "Tailwind CSS",
  "RESTful APIs",
];
