import { eq } from "drizzle-orm";
import { db } from "../db/client.js";
import { characters, type Characters } from "../db/schema.js";

export class CharacterRepository {
  async getAll(sub:string): Promise<Characters[]> {
    try {
      return await db.select().from(characters).where(eq(characters.userSub, sub));
    } catch (err) {
      throw err;
    }
  }
}

export const characterRepository = new CharacterRepository();