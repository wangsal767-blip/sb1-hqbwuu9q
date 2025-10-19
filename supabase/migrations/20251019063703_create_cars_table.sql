/*
  # Create cars table for Suzuki vehicle inventory

  1. New Tables
    - `cars`
      - `id` (uuid, primary key) - Unique identifier for each car
      - `name` (text) - Car model name (e.g., "Ertiga Hybrid", "XL7")
      - `type` (text) - Car type/variant (e.g., "Hybrid", "Smart Hybrid")
      - `price` (bigint) - Price in IDR
      - `image_url` (text) - URL to car image
      - `description` (text) - Car description
      - `features` (text[]) - Array of car features
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `cars` table
    - Add policy for public read access (all users can view cars)
    - Only authenticated users can modify data (for admin purposes)

  3. Important Notes
    - Prices stored as bigint for IDR currency (no decimal needed)
    - Public read access allows the car catalog to be viewable by all visitors
    - Features stored as array for flexible feature listing
*/

CREATE TABLE IF NOT EXISTS cars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  price bigint NOT NULL,
  image_url text NOT NULL,
  description text DEFAULT '',
  features text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE cars ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read cars (public catalog)
CREATE POLICY "Anyone can view cars"
  ON cars FOR SELECT
  TO anon, authenticated
  USING (true);

-- Only authenticated users can insert cars
CREATE POLICY "Authenticated users can insert cars"
  ON cars FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Only authenticated users can update cars
CREATE POLICY "Authenticated users can update cars"
  ON cars FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Only authenticated users can delete cars
CREATE POLICY "Authenticated users can delete cars"
  ON cars FOR DELETE
  TO authenticated
  USING (true);