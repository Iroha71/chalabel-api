import { serve } from "@hono/node-server";
import { Hono } from "hono";
import type { AppEnv } from "./types/app.js";
import { requireAuth } from "./middleware/auth.js";
import { db } from "./db/client.js";
import { characters } from "./db/schema.js";

const app = new Hono<AppEnv>();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.use(requireAuth).get("/me", (c) => {
  return c.text(c.get("auth").sub);
});

app.use(requireAuth).get("/characters", async (c) => {
  const { sub } = c.get("auth");
  try {
    const charas = await db.select().from(characters);

    return c.json(charas);
  } catch (err) {
    return c.json({ message: String(err) }, 500);
  }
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
