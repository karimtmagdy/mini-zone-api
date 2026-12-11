declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: "development" | "production" | "test";
    PORT: number;
    DB_LOCAL: string;
    MONGODB_URI: string;
    JWT_ACCESS_SECRET: string;
    JWT_ACCESS_TTL: string;
    JWT_REFRESH_SECRET: string;
    JWT_REFRESH_TTL: string;
    ROUND_SALT: number;
    CLIENT_URL: string;
    UI_URL: string;
  }
}
