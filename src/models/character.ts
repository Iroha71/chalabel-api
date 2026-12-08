import z, { number, string } from 'zod';
import type { Character } from '../db/schema.js';

export const characterModel = z.object({
  id: number().int(),
  name: string()
    .min(1, { error: '名前は必須です' })
    .max(50, { error: '名前は50文字以内で入力してください' }),
  description: string()
    .max(255, { error: '説明は255文字以内で入力してください' })
    .nullable(),
  attributes: string()
    .min(1, { error: '属性は必須です' })
    .max(50, { error: '属性は50文字以内で入力してください' })
    .default('属性なし'),
  imagePath: string()
    .max(255, { error: '画像パスは255文字以内で設定してください' })
    .nullable(),
});

export type CharacterModel = z.infer<typeof characterModel>;

export const toCharacterModel = (c: Character) => {
  return characterModel.parse(c);
};

export const toCharacterModelCollection = (c: Character[]) => {
  return c.map(toCharacterModel);
};
