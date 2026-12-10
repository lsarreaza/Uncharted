
-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    github_id BIGINT UNIQUE NOT NULL,
    username VARCHAR(50) NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Destinations table
CREATE TABLE IF NOT EXISTS destinations (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    country_code VARCHAR(3) NOT NULL,
    country_name VARCHAR(150) NOT NULL,
    flag_url TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'want_to_visit',
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    CHECK (status IN ('want_to_visit', 'visited')),
    UNIQUE (user_id, country_code)
);
