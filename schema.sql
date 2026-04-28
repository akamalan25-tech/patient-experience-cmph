-- Patient Experience CMPH - Supabase Schema

-- Custom Types
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'viewer');
CREATE TYPE response_status AS ENUM ('open', 'in_progress', 'resolved');
CREATE TYPE alert_severity AS ENUM ('critical', 'warning', 'info');

-- 1. Profiles Table (extends auth.users)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    full_name TEXT,
    role user_role DEFAULT 'viewer',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Units Table (Hospital units)
CREATE TABLE units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Questions Table (Form Builder)
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    domain TEXT NOT NULL, -- e.g., 'Communication', 'Empathy', 'Wait Times'
    question_text TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Responses Table (Patient Feedback)
CREATE TABLE responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    unit_id UUID REFERENCES units(id) ON DELETE SET NULL,
    patient_name TEXT, -- Optional
    patient_mobile TEXT, -- Optional
    nps_score INTEGER CHECK (nps_score >= 0 AND nps_score <= 10),
    domain_scores JSONB, -- Stores scores per domain, e.g., {"Communication": 5, "Empathy": 4}
    capture_channel TEXT, -- e.g., 'QR', 'SMS', 'Kiosk'
    status response_status DEFAULT 'open',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Alerts Table (Governance Engine)
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    response_id UUID REFERENCES responses(id) ON DELETE CASCADE,
    severity alert_severity NOT NULL,
    message TEXT NOT NULL,
    status response_status DEFAULT 'open',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS) Policies

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view their own profile. Admins can view/edit all.
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
-- Note: A real app needs a more complex setup to avoid recursion if admins are defined in profiles.

-- Units: Anyone can read units. Only admins can edit.
CREATE POLICY "Public can read units" ON units FOR SELECT USING (true);
CREATE POLICY "Admins can manage units" ON units FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Questions: Anyone can read active questions. Admins can manage.
CREATE POLICY "Public can read active questions" ON questions FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage questions" ON questions FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Responses: Anyone can insert (patients). Authenticated users can view.
CREATE POLICY "Patients can insert responses" ON responses FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated users can view responses" ON responses FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Managers and Admins can update responses" ON responses FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'manager'))
);

-- Alerts: Authenticated users can view. Managers and Admins can update.
CREATE POLICY "Authenticated users can view alerts" ON alerts FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Managers and Admins can update alerts" ON alerts FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'manager'))
);
