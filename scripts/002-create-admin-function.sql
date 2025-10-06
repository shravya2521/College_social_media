-- Create a function to check if user is admin (first user or manually set)
CREATE OR REPLACE FUNCTION is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  -- Check if user has admin role in profiles metadata
  RETURN EXISTS (
    SELECT 1 FROM profiles
    WHERE id = user_id
    AND (
      -- First registered user is admin
      created_at = (SELECT MIN(created_at) FROM profiles)
      -- Or has admin flag (you can add this column later)
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Admin policy for profiles - admins can update any profile's approval status
CREATE POLICY "Admins can update any profile"
  ON profiles FOR UPDATE
  USING (is_admin(auth.uid()));
