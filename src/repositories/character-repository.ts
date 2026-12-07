import { eq } from 'drizzle-orm';
import { db } from '../db/client.js';
import { characters, type Character } from '../db/schema.js';

export class CharacterRepository {
  async getAll(sub: string): Promise<Omit<Character, 'userSub'>[]> {
    return await db
      .select({
        id: characters.id,
        name: characters.name,
        description: characters.description,
        attributes: characters.attributes,
        imagePath: characters.imagePath,
      })
      .from(characters)
      .where(eq(characters.userSub, sub));
  }
}

export const characterRepository = new CharacterRepository();
