import { serve } from "@hono/node-server";
import { Hono } from "hono";
import type { AppEnv } from "./types/app.js";
import { requireAuth } from "./middleware/auth.js";

const app = new Hono<AppEnv>();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.use(requireAuth).get("/me", (c) => {
  return c.text(c.get("auth").sub);
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
