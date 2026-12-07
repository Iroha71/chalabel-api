import type { Characters } from "../db/schema.js";
import { characterRepository } from "../repositories/character-repository.js";

export async function getCharactersUseCase(sub:string, repo=characterRepository): Promise<Characters[] | null> {
  try {
    return await repo.getAll(sub);
  } catch (err) {
    throw err;
  }
}