import type { AuthUser } from "./auth.js";

export type AppEnv = {
  Variables: {
    auth: AuthUser;
  };
};
