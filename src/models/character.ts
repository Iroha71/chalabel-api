import { z } from 'zod';
import type { Character } from '../db/schema.js';

export const characterModel = z.object({
  id: z.number().int(),
  name: z
    .string()
    .min(1, { message: '名前は必須です' })
    .max(50, { message: '名前は50文字以内で入力してください' }),
  description: z
    .string()
    .max(255, { message: '説明は255文字以内で入力してください' })
    .nullable(),
  attributes: z
    .string()
    .min(1, { message: '属性は必須です' })
    .max(50, { message: '属性は50文字以内で入力してください' })
    .default('属性なし'),
  imagePath: z
    .string()
    .max(255, { message: '画像パスは255文字以内で設定してください' })
    .nullable(),
});

export type CharacterModel = z.infer<typeof characterModel>;

export const toCharacterModel = (c: Character) => {
  return characterModel.parse(c);
};

export const toCharacterModelCollection = (c: Character[]) => {
  return c.map(toCharacterModel);
};
