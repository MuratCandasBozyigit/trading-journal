-- Trading Journal Database Schema
-- Soft delete: trades.deleted_at IS NOT NULL means hidden from user, kept for AI

-- Profiles (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  consent_given_at TIMESTAMPTZ,
  consent_version TEXT DEFAULT '1.0',
  data_sharing_enabled BOOLEAN DEFAULT true,
  currency TEXT DEFAULT 'TRY',
  timezone TEXT DEFAULT 'Europe/Istanbul',
  locale TEXT DEFAULT 'tr',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Trades (soft delete — user sees deleted as gone, data stays in DB)
CREATE TABLE IF NOT EXISTS trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  symbol TEXT NOT NULL,
  direction TEXT NOT NULL CHECK (direction IN ('long', 'short')),
  market_type TEXT DEFAULT 'forex' CHECK (market_type IN ('forex', 'crypto', 'stock', 'futures', 'other')),
  account_type TEXT DEFAULT 'real' CHECK (account_type IN ('demo', 'real')),
  entry_price DECIMAL(18, 8) NOT NULL,
  exit_price DECIMAL(18, 8),
  quantity DECIMAL(18, 8) NOT NULL DEFAULT 1,
  leverage INTEGER DEFAULT 1,
  stop_loss DECIMAL(18, 8),
  take_profit DECIMAL(18, 8),
  commission DECIMAL(18, 8) DEFAULT 0,
  swap DECIMAL(18, 8) DEFAULT 0,
  pnl DECIMAL(18, 8),
  pnl_percent DECIMAL(10, 4),
  timeframe TEXT,
  strategy_tag TEXT,
  setup_type TEXT,
  emotion TEXT,
  notes TEXT,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  opened_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  closed_at TIMESTAMPTZ,
  -- Soft delete fields
  deleted_at TIMESTAMPTZ,
  deleted_by_user BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- User custom themes
CREATE TABLE IF NOT EXISTS user_themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  colors JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Consent logs
CREATE TABLE IF NOT EXISTS consent_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  consent_text_version TEXT NOT NULL DEFAULT '1.0',
  accepted_at TIMESTAMPTZ DEFAULT now(),
  ip_hash TEXT
);

-- Donations (PayTR — no card data stored)
CREATE TABLE IF NOT EXISTS donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  amount DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'TRY',
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed')),
  paytr_transaction_id TEXT,
  merchant_oid TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_trades_user_id ON trades(user_id);
CREATE INDEX IF NOT EXISTS idx_trades_user_active ON trades(user_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_trades_symbol ON trades(symbol);
CREATE INDEX IF NOT EXISTS idx_trades_opened_at ON trades(opened_at);
CREATE INDEX IF NOT EXISTS idx_user_themes_user_id ON user_themes(user_id);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE trades ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_themes ENABLE ROW LEVEL SECURITY;
ALTER TABLE consent_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Trades policies (users only see non-deleted trades)
CREATE POLICY "Users view own active trades" ON trades FOR SELECT
  USING (auth.uid() = user_id AND deleted_at IS NULL);
CREATE POLICY "Users insert own trades" ON trades FOR INSERT
  WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own active trades" ON trades FOR UPDATE
  USING (auth.uid() = user_id AND deleted_at IS NULL);
-- Soft delete via UPDATE (set deleted_at), not actual DELETE
CREATE POLICY "Users soft-delete own trades" ON trades FOR UPDATE
  USING (auth.uid() = user_id);

-- Themes policies
CREATE POLICY "Users manage own themes" ON user_themes FOR ALL USING (auth.uid() = user_id);

-- Consent policies
CREATE POLICY "Users view own consent" ON consent_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own consent" ON consent_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Donations policies
CREATE POLICY "Users view own donations" ON donations FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "Anyone can insert donations" ON donations FOR INSERT WITH CHECK (true);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trades_updated_at BEFORE UPDATE ON trades
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
