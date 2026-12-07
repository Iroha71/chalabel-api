import type { Character } from '../db/schema.js';
import { characterRepository } from '../repositories/character-repository.js';

export async function getCharactersUseCase(
  sub: string,
  repo = characterRepository,
): Promise<Omit<Character, 'userSub'>[]> {
  return await repo.getAll(sub);
}
