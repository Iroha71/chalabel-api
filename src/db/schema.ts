import { index, pgTable, serial, text, varchar } from 'drizzle-orm/pg-core';

export const characters = pgTable(
  'characters',
  {
    id: serial('id').primaryKey(),
    userSub: text('user_sub').notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: varchar('description', { length: 255 }),
    attributes: varchar('attributes', { length: 255 })
      .notNull()
      .default('属性なし'),
    imagePath: text('image_path'),
  },
  (table) => [index('characters_user_idx').on(table.userSub, table.id)],
);

export type Character = typeof characters.$inferSelect;
