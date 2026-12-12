import { eq } from 'drizzle-orm';
import { db } from '../db/client.js';
import { characters, type Character } from '../db/schema.js';

export class CharacterRepository {
  async getAll(sub: string): Promise<Character[]> {
    return await db
      .select()
      .from(characters)
      .where(eq(characters.userSub, sub));
  }
}

export const characterRepository = new CharacterRepository();
