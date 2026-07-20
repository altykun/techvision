export const USER_PROFILE = {
  name: "Амир Касымов",
  initials: "АК",
  role: "Backend Developer",
  location: "Астана, Казахстан",
  bio: "Студент 3 курса CS. Увлекаюсь системным программированием, алгоритмами и распределёнными системами.",
  xp: 2450,
  level: 5,
  nextLevelXp: 3000,
  tasksCompleted: 12,
  successRate: 87,
  skills: [
    "Go", "Python", "TypeScript", "PostgreSQL",
    "Docker", "Kafka", "Redis", "Git",
    "Linux", "REST API", "gRPC", "React",
  ],
  languages: [
    { name: "Казахский", level: "родной" },
    { name: "Русский", level: "свободный" },
    { name: "English", level: "B2" },
  ],
};

export const CP_PROFILES = [
  {
    platform: "LeetCode",
    handle: "amir_dev",
    rating: 1847,
    solved: 312,
    rank: "Knight",
    color: "#FFA116",
    icon: "LC",
    contests: 24,
  },
  {
    platform: "Codeforces",
    handle: "amir_cf",
    rating: 1523,
    solved: 189,
    rank: "Specialist",
    color: "#318CE7",
    icon: "CF",
    contests: 37,
  },
  {
    platform: "AtCoder",
    handle: "amir_at",
    rating: 1102,
    solved: 94,
    rank: "5 Kyu",
    color: "#7B68EE",
    icon: "AC",
    contests: 15,
  },
];

export const SKILL_RADAR_DATA = [
  { name: "Algo", value: 78 },
  { name: "Backend", value: 85 },
  { name: "Frontend", value: 62 },
  { name: "DB", value: 71 },
  { name: "DevOps", value: 45 },
  { name: "Design", value: 58 },
];

export const EXPERIENCE = [
  {
    role: "Backend Developer Intern",
    company: "Kolesa Group",
    period: "Июнь — Авг 2025",
    desc: "Разработка микросервисов на Go, оптимизация SQL запросов.",
  },
  {
    role: "Frontend Developer",
    company: "Freelance",
    period: "Янв — Май 2025",
    desc: "3 коммерческих лендинга на Next.js с SSR и SEO оптимизацией.",
  },
];

export const EDUCATION = [
  {
    degree: "BS Computer Science",
    school: "Назарбаев Университет",
    period: "2022 — 2026",
    gpa: "3.7 / 4.0",
  },
];

export const ACHIEVEMENTS = [
  { emoji: "🔥", title: "Серия из 5", desc: "5 задач подряд", unlocked: true },
  { emoji: "⚡", title: "Быстрый старт", desc: "Первая задача за 24ч", unlocked: true },
  { emoji: "🎯", title: "Снайпер", desc: "100% с первой попытки", unlocked: true },
  { emoji: "💎", title: "Уровень 10", desc: "Набрать 5000 XP", unlocked: false },
  { emoji: "🏆", title: "Топ-10", desc: "Войти в топ", unlocked: false },
  { emoji: "🌟", title: "Full Stack", desc: "Все типы задач", unlocked: false },
  { emoji: "🤝", title: "Командный", desc: "5 совместных", unlocked: false },
  { emoji: "📚", title: "Полиглот", desc: "5+ языков", unlocked: false },
];

export const LEADERBOARD = [
  { name: "Данияр Серик", xp: "4,820", tasks: 28, level: 8, me: false },
  { name: "Айгерим Нурлан", xp: "4,210", tasks: 24, level: 7, me: false },
  { name: "Тимур Жанбыров", xp: "3,690", tasks: 21, level: 7, me: false },
  { name: "Алия Бекмурат", xp: "3,100", tasks: 18, level: 6, me: false },
  { name: "Амир Касымов", xp: "2,450", tasks: 12, level: 5, me: true },
  { name: "Нуржан Ахмет", xp: "2,200", tasks: 11, level: 5, me: false },
  { name: "Камила Ерлан", xp: "1,800", tasks: 9, level: 4, me: false },
  { name: "Арман Досымбек", xp: "1,550", tasks: 8, level: 4, me: false },
];
