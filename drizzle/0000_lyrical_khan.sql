CREATE TABLE "characters" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_sub" text NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" varchar(255),
	"attributes" varchar(255) DEFAULT '属性なし' NOT NULL,
	"image_path" text
);
--> statement-breakpoint
CREATE INDEX "characters_user_idx" ON "characters" USING btree ("user_sub","id");