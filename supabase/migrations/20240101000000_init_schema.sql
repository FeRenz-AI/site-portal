-- ==========================================
-- Portal Publicidade - Institucional
-- Schema Setup: Clients & Testimonials
-- ==========================================

-- Clientes da agência
CREATE TABLE IF NOT EXISTS clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  logo_url text NOT NULL,
  is_featured boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Depoimentos vinculados a clientes
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES clients(id) ON DELETE SET NULL,
  quote text NOT NULL,
  author_name text NOT NULL,
  author_role text,
  author_avatar_url text,
  is_featured boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Habilitar RLS em ambas as tabelas
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Política de Leitura Pública
-- Permite que o Next.js (mesmo cliente anon) possa buscar os dados da Home.
CREATE POLICY "public_read_clients" ON clients FOR SELECT USING (true);
CREATE POLICY "public_read_testimonials" ON testimonials FOR SELECT USING (true);

-- (Nota: Inserções, Deleções e Updates deverão ser feitos apenas via 
-- Dashboard do Supabase ou service role autenticada)
