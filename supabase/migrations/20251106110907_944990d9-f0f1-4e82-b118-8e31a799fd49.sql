-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum for roles
CREATE TYPE app_role AS ENUM ('admin', 'user');

-- User roles table (security definer pattern for role checking)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

-- Security definer function to check admin status
CREATE OR REPLACE FUNCTION public.is_admin(user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_roles.user_id = is_admin.user_id
    AND role = 'admin'
  )
$$;

-- Theme settings table
CREATE TABLE public.theme_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  primary_color TEXT NOT NULL DEFAULT '#9EF3EE',
  secondary_color TEXT,
  background_color TEXT,
  text_color TEXT,
  logo_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.theme_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view theme"
  ON public.theme_settings FOR SELECT
  USING (true);

CREATE POLICY "Only admins can update theme"
  ON public.theme_settings FOR UPDATE
  USING (public.is_admin(auth.uid()));

-- Insert default theme
INSERT INTO public.theme_settings (id) VALUES (uuid_generate_v4());

-- Assets table
CREATE TABLE public.assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- 'image' or 'video'
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view assets"
  ON public.assets FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage assets"
  ON public.assets FOR ALL
  USING (public.is_admin(auth.uid()));

-- Robot metrics table
CREATE TABLE public.robot_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  video_url TEXT NOT NULL,
  productivity_increase TEXT NOT NULL,
  time_saving TEXT NOT NULL,
  cost_saving TEXT NOT NULL,
  display_order INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.robot_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view robot metrics"
  ON public.robot_metrics FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage robot metrics"
  ON public.robot_metrics FOR ALL
  USING (public.is_admin(auth.uid()));

-- Insert current robot metrics
INSERT INTO public.robot_metrics (name, video_url, productivity_increase, time_saving, cost_saving, display_order) VALUES
('Indoor Putty, Sanding & Paint Robot', 'https://res.cloudinary.com/debbvreyw/video/upload/v1762315452/Final_2-Indoor_Putty_Sanding_Paint_Robot_mvzwb8.mp4', '3 Times', '67%', '71%', 1),
('Wall Cement Plaster Robot', 'https://res.cloudinary.com/debbvreyw/video/upload/v1762315488/Final_3-Wall_Cement_Plaster_Robot_xlli80.mp4', '10 Times', '90%', '72%', 2),
('Concrete Levelling Robot', 'https://res.cloudinary.com/debbvreyw/video/upload/v1762317204/Final_4-Concrete_Levelling_Robot_n84kpk.mp4', '3 Times', '90%', '61%', 3),
('Concrete Trowelling Robot', 'https://res.cloudinary.com/debbvreyw/video/upload/v1762317212/Final_5-Concrete_Trowelling_Robot_ftkyhr.mp4', '4 Times', '75%', '70%', 4),
('Concrete Walls Grinding Robot', 'https://res.cloudinary.com/debbvreyw/video/upload/v1762317197/Final_6-Concrete_Walls_Grinding_Robot_o0bdl9.mp4', '2 Times', '55%', '45%', 5),
('Rebar Tying Robot', 'https://res.cloudinary.com/debbvreyw/video/upload/v1762317200/Final_7-Rebar_Tying_Robot_y2cr9z.mp4', '1.25 Times', '20%', '0%', 6),
('Intelligent Marking Robot', 'https://res.cloudinary.com/debbvreyw/video/upload/v1762317204/final_8-Intelligent_Marking_Robot_lumkfp.mp4', '3.5 Times', '71%', '72%', 7);

-- Slides content table
CREATE TABLE public.slides_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slide_key TEXT NOT NULL UNIQUE, -- e.g., 'hero', 'executive_summary', etc.
  title TEXT,
  content JSONB NOT NULL DEFAULT '{}', -- flexible JSON for different slide types
  is_visible BOOLEAN NOT NULL DEFAULT true,
  display_order INT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.slides_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view slides"
  ON public.slides_content FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage slides"
  ON public.slides_content FOR ALL
  USING (public.is_admin(auth.uid()));

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_robot_metrics_updated_at BEFORE UPDATE ON public.robot_metrics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON public.assets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_slides_content_updated_at BEFORE UPDATE ON public.slides_content
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_theme_settings_updated_at BEFORE UPDATE ON public.theme_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();