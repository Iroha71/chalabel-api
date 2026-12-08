import type { Character } from '../db/schema.js';
import { characterRepository } from '../repositories/character-repository.js';

export async function getCharactersUseCase(
  sub: string,
  repo = characterRepository,
): Promise<Character[]> {
  return await repo.getAll(sub);
}
