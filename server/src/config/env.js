import "dotenv/config";

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  mongoUri: process.env.MONGODB_URI || "",
  jwtSecret: process.env.JWT_SECRET || "local-development-secret-change-me",
  credentialEncryptionKey: process.env.CREDENTIAL_ENCRYPTION_KEY || "",
  redisUrl: process.env.REDIS_URL || "",
  openRouterApiKey: process.env.OPENROUTER_API_KEY || "",
  geminiApiKey: process.env.GEMINI_API_KEY || "",
  oauthCallbackBaseUrl: process.env.OAUTH_CALLBACK_BASE_URL || "http://localhost:5000/api/integrations/oauth",
  oauth: {
    gmail: { clientId: process.env.GMAIL_CLIENT_ID || "", clientSecret: process.env.GMAIL_CLIENT_SECRET || "" },
    slack: { clientId: process.env.SLACK_CLIENT_ID || "", clientSecret: process.env.SLACK_CLIENT_SECRET || "" },
    discord: { clientId: process.env.DISCORD_CLIENT_ID || "", clientSecret: process.env.DISCORD_CLIENT_SECRET || "" },
    "google-sheets": { clientId: process.env.GOOGLE_SHEETS_CLIENT_ID || "", clientSecret: process.env.GOOGLE_SHEETS_CLIENT_SECRET || "" },
  },
};
