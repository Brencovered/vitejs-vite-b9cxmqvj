/*
  # Create recipes and cookbooks tables for Creator Dashboard

  1. New Tables
    - `recipes` - Stores recipe data created by users
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `title` (text, unique per user)
      - `description` (text)
      - `ingredients` (jsonb array)
      - `instructions` (jsonb array)
      - `prep_time` (integer, minutes)
      - `cook_time` (integer, minutes)
      - `servings` (integer)
      - `difficulty` (text: easy, medium, hard)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `cookbooks` - Stores collections of recipes
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `title` (text, unique per user)
      - `description` (text)
      - `is_published` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `cookbook_recipes` - Join table for recipes in cookbooks
      - `id` (uuid, primary key)
      - `cookbook_id` (uuid, foreign key)
      - `recipe_id` (uuid, foreign key)
      - `order` (integer)

  2. Security
    - Enable RLS on all tables
    - Users can only access their own recipes and cookbooks
    - Delete cascades from cookbooks to cookbook_recipes

  3. Indexes
    - Index on user_id for faster lookups
    - Index on cookbook_id for cookbook_recipes
*/

CREATE TABLE IF NOT EXISTS recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  ingredients jsonb DEFAULT '[]'::jsonb,
  instructions jsonb DEFAULT '[]'::jsonb,
  prep_time integer DEFAULT 0,
  cook_time integer DEFAULT 0,
  servings integer DEFAULT 1,
  difficulty text DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, title)
);

CREATE TABLE IF NOT EXISTS cookbooks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, title)
);

CREATE TABLE IF NOT EXISTS cookbook_recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cookbook_id uuid NOT NULL REFERENCES cookbooks(id) ON DELETE CASCADE,
  recipe_id uuid NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  "order" integer DEFAULT 0,
  UNIQUE(cookbook_id, recipe_id)
);

CREATE INDEX IF NOT EXISTS idx_recipes_user_id ON recipes(user_id);
CREATE INDEX IF NOT EXISTS idx_cookbooks_user_id ON cookbooks(user_id);
CREATE INDEX IF NOT EXISTS idx_cookbook_recipes_cookbook_id ON cookbook_recipes(cookbook_id);
CREATE INDEX IF NOT EXISTS idx_cookbook_recipes_recipe_id ON cookbook_recipes(recipe_id);

ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE cookbooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE cookbook_recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own recipes"
  ON recipes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own recipes"
  ON recipes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own recipes"
  ON recipes FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own recipes"
  ON recipes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own cookbooks"
  ON cookbooks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cookbooks"
  ON cookbooks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cookbooks"
  ON cookbooks FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own cookbooks"
  ON cookbooks FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own cookbook recipes"
  ON cookbook_recipes FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cookbooks
      WHERE cookbooks.id = cookbook_recipes.cookbook_id
      AND cookbooks.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert into own cookbooks"
  ON cookbook_recipes FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM cookbooks
      WHERE cookbooks.id = cookbook_recipes.cookbook_id
      AND cookbooks.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own cookbook recipes"
  ON cookbook_recipes FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cookbooks
      WHERE cookbooks.id = cookbook_recipes.cookbook_id
      AND cookbooks.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM cookbooks
      WHERE cookbooks.id = cookbook_recipes.cookbook_id
      AND cookbooks.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete from own cookbooks"
  ON cookbook_recipes FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM cookbooks
      WHERE cookbooks.id = cookbook_recipes.cookbook_id
      AND cookbooks.user_id = auth.uid()
    )
  );
