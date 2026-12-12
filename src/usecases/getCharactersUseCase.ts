import type { Character } from '../db/schema.js';
import { characterRepository } from '../repositories/character-repository.js';

export function getCharactersUseCase(
  sub: string,
  repo = characterRepository,
): Promise<Character[]> {
  return repo.getAll(sub);
}
