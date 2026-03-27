export const appConfig = {
  name: "AI Job Match Tracker",
  shortName: "JobMatchAI",
  description: "AI-powered career copilot for tech job seekers",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
} as const;
