-- ============================================================
-- Sakthi Forge Tools — Database Setup
-- Run this in Supabase SQL Editor (Dashboard > SQL > New Query)
-- ============================================================

-- ============================================================
-- 1. CREATE TABLES (if they don't exist)
-- ============================================================

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_name text NOT NULL,
  product_description text NOT NULL,
  product_image text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name text NOT NULL,
  service_description text NOT NULL,
  service_icon text,
  service_group text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  image_label text NOT NULL,
  image_description text,
  image_category text,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  email text NOT NULL,
  phone text NOT NULL,
  service text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- ============================================================
-- 2. GRANT PERMISSIONS (required for RLS to work)
-- ============================================================

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON products TO authenticated;
GRANT USAGE, SELECT ON seq_products_id_seq TO anon, authenticated;

GRANT SELECT ON services TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON services TO authenticated;
GRANT USAGE, SELECT ON seq_services_id_seq TO anon, authenticated;

GRANT SELECT ON gallery_images TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON gallery_images TO authenticated;
GRANT USAGE, SELECT ON seq_gallery_images_id_seq TO anon, authenticated;

GRANT INSERT ON contact_enquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON contact_enquiries TO authenticated;
GRANT USAGE, SELECT ON seq_contact_enquiries_id_seq TO anon, authenticated;

-- ============================================================
-- 3. ENABLE ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- 4. CREATE RLS POLICIES
-- ============================================================

-- Products: public read, authenticated write
DROP POLICY IF EXISTS "select_products" ON products;
CREATE POLICY "select_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_products" ON products;
CREATE POLICY "insert_products" ON products FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_products" ON products;
CREATE POLICY "update_products" ON products FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_products" ON products;
CREATE POLICY "delete_products" ON products FOR DELETE
  TO authenticated USING (true);

-- Services: public read, authenticated write
DROP POLICY IF EXISTS "select_services" ON services;
CREATE POLICY "select_services" ON services FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_services" ON services;
CREATE POLICY "insert_services" ON services FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_services" ON services;
CREATE POLICY "update_services" ON services FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_services" ON services;
CREATE POLICY "delete_services" ON services FOR DELETE
  TO authenticated USING (true);

-- Gallery: public read, authenticated write
DROP POLICY IF EXISTS "select_gallery" ON gallery_images;
CREATE POLICY "select_gallery" ON gallery_images FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_gallery" ON gallery_images;
CREATE POLICY "insert_gallery" ON gallery_images FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_gallery" ON gallery_images;
CREATE POLICY "update_gallery" ON gallery_images FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_gallery" ON gallery_images;
CREATE POLICY "delete_gallery" ON gallery_images FOR DELETE
  TO authenticated USING (true);

-- Enquiries: public insert, authenticated read/update/delete
DROP POLICY IF EXISTS "select_enquiries" ON contact_enquiries;
CREATE POLICY "select_enquiries" ON contact_enquiries FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "insert_enquiries" ON contact_enquiries;
CREATE POLICY "insert_enquiries" ON contact_enquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_enquiries" ON contact_enquiries;
CREATE POLICY "update_enquiries" ON contact_enquiries FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_enquiries" ON contact_enquiries;
CREATE POLICY "delete_enquiries" ON contact_enquiries FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- 5. SEED DATA
-- ============================================================

INSERT INTO products (product_name, product_description, product_image) VALUES
  ('Complex Carbide Die', 'High-precision complex carbide die engineered for intricate cold forging profiles. Manufactured from premium tungsten carbide grades with superior wear resistance for extended production runs.', '/images/products/Complex_carbide_die.jpg.jpeg'),
  ('Our Tool Designs for End Products', 'Custom tool designs tailored for specific fastener end products. From concept to production-ready tooling, our engineered dies deliver dimensional accuracy and consistent quality.', '/images/products/Dies_for_end_products.jpg.jpeg'),
  ('Carbide Inserts', 'Precision-ground tungsten carbide inserts for cold heading and thread rolling applications. Optimized geometry ensures maximum tool life and surface finish on finished fasteners.', '/images/products/Carbide_inserts.jpg.jpeg'),
  ('Precision Punch', 'High-tensile precision punches ground to tight tolerances for cold forging and cold heading machines. Engineered for repeatability and long service life under high cyclic loads.', '/images/products/Precision_punch.jpg.jpeg'),
  ('Carbide Tools', 'Complete range of tungsten carbide tooling including dies, punches, and inserts. Purpose-built for cold forging, thread rolling, and high-speed fastener manufacturing environments.', '/images/products/Carbide_tool_set.jpg.jpeg'),
  ('Spindle Die', 'Precisely engineered spindle dies for cold forging machines. Crafted from premium carbide grades with tight dimensional control to deliver consistent forging accuracy.', '/images/tool-design-services/WhatsApp_Image_2026-06-25_at_9.16.24_PM.jpeg'),
  ('Special Profile Die', 'Custom-profiled carbide dies for non-standard fastener geometries. Designed using advanced CAD/CAM systems to achieve exact profiles with exceptional surface finish.', '/images/tool-design-gallery/5.jpg.jpg'),
  ('Punch and Die Assembly', 'Complete punch and die assemblies for multi-stage cold forging. Each assembly is precision-matched and inspected to guarantee accurate progressive forming operations.', '/images/carbide.jpg.jpeg'),
  ('Slot Die', 'Precision slot dies for fasteners requiring slotted or cross-recessed heads. Manufactured to exacting tolerances for clean, burr-free slot formation on high-speed formers.', '/images/featured-products/WhatsApp_Image_2026-06-25_at_8.07.37_PM copy.jpeg')
ON CONFLICT DO NOTHING;

INSERT INTO services (service_name, service_description, service_icon, service_group) VALUES
  ('Tungsten Carbide Dies', 'Premium tungsten carbide dies for cold forging and fastener manufacturing with superior wear resistance.', 'Cog', 'Tooling Solutions'),
  ('Cold Forging Dies', 'Specialized cold forging dies engineered for high-volume production with consistent dimensional accuracy.', 'Cog', 'Tooling Solutions'),
  ('Header Dies', 'Precision header dies for cold heading machines, optimized for fastener head forming.', 'Cog', 'Tooling Solutions'),
  ('Extrusion Dies', 'Custom extrusion dies for metal forming processes with tight tolerance control.', 'Cog', 'Tooling Solutions'),
  ('Trim Dies', 'High-performance trim dies for clean edge cutting in fastener manufacturing.', 'Cog', 'Tooling Solutions'),
  ('Punches & Pins', 'Precision punches and pins manufactured to exact specifications for cold forging operations.', 'Cog', 'Tooling Solutions'),
  ('Thread Rolling Dies', 'Thread rolling dies for producing accurate threads on bolts, screws, and fasteners.', 'Cog', 'Tooling Solutions'),
  ('Customized Tooling', 'Bespoke tooling solutions designed and manufactured for non-standard fastener profiles.', 'Cog', 'Tooling Solutions'),
  ('CAD Tool Design', 'Advanced CAD-based tool design for precision engineering and manufacturing optimization.', 'PenTool', 'Design & Engineering'),
  ('Die Design', 'Expert die design services from concept through to production-ready tooling.', 'PenTool', 'Design & Engineering'),
  ('Simulation Support', 'Finite element analysis and simulation support for tooling performance validation.', 'PenTool', 'Design & Engineering'),
  ('Reverse Engineering', 'Reverse engineering of existing tooling to replicate or improve performance.', 'PenTool', 'Design & Engineering'),
  ('Tool Optimization', 'Performance optimization of existing tooling for extended life and improved output.', 'PenTool', 'Design & Engineering'),
  ('Fastener Product Development', 'End-to-end fastener product development from prototype to full-scale production.', 'FlaskConical', 'Product Development'),
  ('Prototype Development', 'Rapid prototype development and testing for new fastener designs.', 'FlaskConical', 'Product Development'),
  ('Production Support', 'Ongoing production support to ensure tooling performance and minimize downtime.', 'FlaskConical', 'Product Development'),
  ('Quality Validation', 'Comprehensive quality validation and inspection of tooling and finished products.', 'FlaskConical', 'Product Development')
ON CONFLICT DO NOTHING;

INSERT INTO gallery_images (image_url, image_label, image_description, image_category, display_order) VALUES
  ('/images/tool-design-services/1.jpg.jpg', 'Tool Design Solutions', 'Comprehensive tool design solutions engineered for precision fastener manufacturing.', 'tool-design', 1),
  ('/images/engineering-solutions/3.jpg.jpg', 'Engineering Design Components', 'High-precision engineering design components for cold forging applications.', 'engineering', 2),
  ('/images/carbide.jpg.jpeg', 'Fastener Tooling Development', 'Specialized fastener tooling development from concept to production.', 'tooling', 3),
  ('/images/featured-products/2.jpg.jpg', 'Precision Tooling Products', 'Premium precision tooling products manufactured to exact specifications.', 'products', 4),
  ('/images/product-showcase/4.jpg.jpg', 'Product Showcase Component', 'Showcasing precision tooling components for industrial fastener applications.', 'showcase', 5),
  ('/images/tool-design-gallery/5.jpg.jpg', 'Tool Design Gallery Component', 'Advanced tool design gallery featuring engineering design excellence.', 'tool-design', 6)
ON CONFLICT DO NOTHING;

-- ============================================================
-- 6. CREATE INDEXES
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_products_created_at ON products (created_at);
CREATE INDEX IF NOT EXISTS idx_services_group ON services (service_group);
CREATE INDEX IF NOT EXISTS idx_gallery_display_order ON gallery_images (display_order);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON contact_enquiries (status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON contact_enquiries (created_at DESC);

-- ============================================================
-- DONE!
-- Now create an admin user:
-- 1. Go to Dashboard > Authentication > Users > Add User
-- 2. Enter email: admin@sakthiforgetools.com
-- 3. Set a strong password
-- 4. Check "Auto Confirm User"
-- 5. Click "Create User"
-- ============================================================
