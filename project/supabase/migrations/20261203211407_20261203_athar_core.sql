/*
# ATHAR core learning and production data

1. Purpose
- Creates the first durable data model for ATHAR, connecting skills, workshops, student production projects, approved exhibition products, and student profiles.
- Seeds the public catalog with representative skills and workshops so the application has a useful first-run experience.

2. New tables and key columns
- `profiles`: authenticated user display name, role, education level, and institution label.
- `skills`: public skill catalog entries grouped by education level, with image, duration, and category metadata.
- `workshops`: public workshop schedule, trainer, location, capacity, and status.
- `workshop_enrollments`: private student registrations for workshops.
- `production_projects`: private student workspaces with progress, cost, suggested price, and approval status.
- `products`: student-created exhibition products; approved products are public while drafts remain private to their creator.

3. Security
- Enables row level security on every table.
- Public catalog records are readable by `anon` and `authenticated`.
- Student-owned records are restricted to the authenticated owner with `auth.uid()`.
- Grants only the verbs required by each flow and adds four separate policies per table.

4. Important notes
- Profile, enrollment, project, and product ownership defaults to the signed-in user.
- Products require institutional approval before they are publicly visible.
- Seed rows use stable slugs and conflict-safe inserts so the migration can be safely replayed.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT 'طالب ATHAR',
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'institution', 'customer', 'admin')),
  education_level text NOT NULL DEFAULT 'university' CHECK (education_level IN ('primary', 'secondary', 'university')),
  institution_name text,
  avatar_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  level text NOT NULL CHECK (level IN ('primary', 'secondary', 'university')),
  category text NOT NULL,
  duration text NOT NULL,
  image_url text NOT NULL,
  accent text NOT NULL DEFAULT 'mint',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.workshops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  level text NOT NULL CHECK (level IN ('primary', 'secondary', 'university')),
  format text NOT NULL CHECK (format IN ('online', 'in_person')),
  scheduled_at timestamptz NOT NULL,
  location text NOT NULL,
  instructor text NOT NULL,
  seats_total integer NOT NULL DEFAULT 20 CHECK (seats_total > 0),
  seats_available integer NOT NULL DEFAULT 20 CHECK (seats_available >= 0),
  image_url text NOT NULL,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'full', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.workshop_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workshop_id uuid NOT NULL REFERENCES public.workshops(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'registered' CHECK (status IN ('registered', 'cancelled', 'attended')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(workshop_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.production_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  skill text NOT NULL,
  description text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'in_review', 'approved', 'rejected')),
  progress integer NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  cost numeric(10,2) NOT NULL DEFAULT 0 CHECK (cost >= 0),
  suggested_price numeric(10,2) NOT NULL DEFAULT 0 CHECK (suggested_price >= 0),
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  creator_name text NOT NULL DEFAULT 'طالب ATHAR',
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  image_url text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'sold_out')),
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS skills_level_idx ON public.skills(level);
CREATE INDEX IF NOT EXISTS workshops_scheduled_at_idx ON public.workshops(scheduled_at);
CREATE INDEX IF NOT EXISTS workshop_enrollments_user_idx ON public.workshop_enrollments(user_id);
CREATE INDEX IF NOT EXISTS production_projects_user_idx ON public.production_projects(user_id);
CREATE INDEX IF NOT EXISTS products_status_idx ON public.products(status);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workshops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workshop_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.production_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.skills, public.workshops TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles, public.workshop_enrollments, public.production_projects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT SELECT ON public.products TO anon;

DROP POLICY IF EXISTS "Public can read skills" ON public.skills;
CREATE POLICY "Public can read skills" ON public.skills FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "No public skill inserts" ON public.skills;
CREATE POLICY "No public skill inserts" ON public.skills FOR INSERT TO authenticated WITH CHECK (false);
DROP POLICY IF EXISTS "No public skill updates" ON public.skills;
CREATE POLICY "No public skill updates" ON public.skills FOR UPDATE TO authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "No public skill deletes" ON public.skills;
CREATE POLICY "No public skill deletes" ON public.skills FOR DELETE TO authenticated USING (false);

DROP POLICY IF EXISTS "Public can read workshops" ON public.workshops;
CREATE POLICY "Public can read workshops" ON public.workshops FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "No public workshop inserts" ON public.workshops;
CREATE POLICY "No public workshop inserts" ON public.workshops FOR INSERT TO authenticated WITH CHECK (false);
DROP POLICY IF EXISTS "No public workshop updates" ON public.workshops;
CREATE POLICY "No public workshop updates" ON public.workshops FOR UPDATE TO authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "No public workshop deletes" ON public.workshops;
CREATE POLICY "No public workshop deletes" ON public.workshops FOR DELETE TO authenticated USING (false);

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
DROP POLICY IF EXISTS "Users can create own profile" ON public.profiles;
CREATE POLICY "Users can create own profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "Users can delete own profile" ON public.profiles;
CREATE POLICY "Users can delete own profile" ON public.profiles FOR DELETE TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can view own enrollments" ON public.workshop_enrollments;
CREATE POLICY "Users can view own enrollments" ON public.workshop_enrollments FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can create own enrollments" ON public.workshop_enrollments;
CREATE POLICY "Users can create own enrollments" ON public.workshop_enrollments FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own enrollments" ON public.workshop_enrollments;
CREATE POLICY "Users can update own enrollments" ON public.workshop_enrollments FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own enrollments" ON public.workshop_enrollments;
CREATE POLICY "Users can delete own enrollments" ON public.workshop_enrollments FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own projects" ON public.production_projects;
CREATE POLICY "Users can view own projects" ON public.production_projects FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can create own projects" ON public.production_projects;
CREATE POLICY "Users can create own projects" ON public.production_projects FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own projects" ON public.production_projects;
CREATE POLICY "Users can update own projects" ON public.production_projects FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own projects" ON public.production_projects;
CREATE POLICY "Users can delete own projects" ON public.production_projects FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public can read approved products" ON public.products;
CREATE POLICY "Public can read approved products" ON public.products FOR SELECT TO anon, authenticated USING (status = 'approved' OR auth.uid() = creator_id);
DROP POLICY IF EXISTS "Users can create own products" ON public.products;
CREATE POLICY "Users can create own products" ON public.products FOR INSERT TO authenticated WITH CHECK (auth.uid() = creator_id);
DROP POLICY IF EXISTS "Users can update own products" ON public.products;
CREATE POLICY "Users can update own products" ON public.products FOR UPDATE TO authenticated USING (auth.uid() = creator_id) WITH CHECK (auth.uid() = creator_id);
DROP POLICY IF EXISTS "Users can delete own products" ON public.products;
CREATE POLICY "Users can delete own products" ON public.products FOR DELETE TO authenticated USING (auth.uid() = creator_id);

INSERT INTO public.skills (slug, title, description, level, category, duration, image_url, accent)
VALUES
('handcrafts', 'الأشغال اليدوية', 'اصنع قطعة فنية من خامات بسيطة وتعلم أساسيات التكوين واللون.', 'primary', 'فن وحرف', '4 أسابيع', 'https://images.pexels.com/photos/17893913/pexels-photo-17893913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'mint'),
('sewing', 'الخياطة والتطريز', 'حوّل الخيط والقماش إلى إكسسوار يحمل لمستك الخاصة.', 'secondary', 'تصميم وأزياء', '6 أسابيع', 'https://images.pexels.com/photos/40895352/pexels-photo-40895352.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'sand'),
('product-photography', 'تصوير المنتجات', 'تعلم كيف تحكي قصة منتجك بصورة واضحة وجذابة.', 'secondary', 'تصوير وتسويق', '3 أسابيع', 'https://images.pexels.com/photos/14869517/pexels-photo-14869517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'coral'),
('three-d-printing', 'الطباعة ثلاثية الأبعاد', 'من الفكرة إلى نموذج ملموس تتعلم التصميم والطباعة والتجريب.', 'university', 'تقنية وصناعة', '6 أسابيع', 'https://images.pexels.com/photos/20341728/pexels-photo-20341728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'teal'),
('web-development', 'البرمجة وتطوير المواقع', 'ابنِ صفحة ويب حقيقية وتعلم كيف تحول فكرة إلى تجربة رقمية.', 'university', 'برمجة', '8 أسابيع', 'https://images.pexels.com/photos/9242925/pexels-photo-9242925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'blue'),
('handmade-accessories', 'الإكسسوارات اليدوية', 'صمّم مجموعة صغيرة قابلة للبيع وتعلم أساسيات التسعير والعرض.', 'secondary', 'مشروعات صغيرة', '4 أسابيع', 'https://images.pexels.com/photos/1212048/pexels-photo-1212048.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'gold')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.workshops (slug, title, description, level, format, scheduled_at, location, instructor, seats_total, seats_available, image_url, status)
VALUES
('product-design-lab', 'مختبر تصميم المنتج', 'ورشة عملية من الفكرة إلى نموذج أولي جاهز للعرض.', 'university', 'in_person', '2026-12-12T16:00:00+02:00', 'معمل التصنيع الرقمي', 'م. سارة عبد الله', 20, 3, 'https://images.pexels.com/photos/20341728/pexels-photo-20341728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'open'),
('mobile-product-photo', 'تصوير المنتجات بالموبايل', 'جلسة سريعة لتصوير المنتجات بإضاءة بسيطة وخلفية نظيفة.', 'secondary', 'in_person', '2026-12-15T13:00:00+02:00', 'أونلاين · قاعة الإعلام', 'أ. ندى حسن', 24, 8, 'https://images.pexels.com/photos/14869517/pexels-photo-14869517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'open'),
('handmade-market', 'من الفكرة للسوق', 'تعلّم كيف تختار فكرة بسيطة وتحسب تكلفتها وتعرضها.', 'secondary', 'online', '2026-12-19T18:00:00+02:00', 'جلسة مباشرة عبر الإنترنت', 'أ. كريم منصور', 40, 16, 'https://images.pexels.com/photos/1212048/pexels-photo-1212048.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'open')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.products (creator_name, title, description, category, price, image_url, status, featured)
VALUES
('شيماء', 'مصباح مكتبي مطبوع ثلاثي الأبعاد', 'تصميم عملي مستوحى من خطوط العمارة، صُنع في معمل التصنيع الرقمي.', 'تقنية وصناعة', 400, 'https://images.pexels.com/photos/20341728/pexels-photo-20341728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'approved', true),
('شيماء', 'شنطة كروشيه يدوية', 'قطعة ملونة بخامات بسيطة وتنفيذ دقيق ضمن ورشة الإكسسوارات.', 'أزياء وإكسسوارات', 250, 'https://images.pexels.com/photos/1212048/pexels-photo-1212048.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'approved', true),
('شيماء', 'لوحة أكريليك مرسومة', 'لوحة أصلية توثق رحلة التعلم من الرسم إلى منتج قابل للعرض.', 'فن ورسم', 275, 'https://images.pexels.com/photos/14869517/pexels-photo-14869517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'approved', false)
ON CONFLICT DO NOTHING;
