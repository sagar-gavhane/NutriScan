-- User accounts
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    membership_type VARCHAR(50) DEFAULT 'free', -- free, premium
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Ingredients master table
CREATE TABLE ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) UNIQUE NOT NULL,
    health_status VARCHAR(20) NOT NULL CHECK (health_status IN ('good', 'moderate', 'bad')),
    allergen_warning VARCHAR(255),
    fda_warning TEXT,
    controversial_flag BOOLEAN DEFAULT false,
    daily_limit TEXT,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Ingredient health information
CREATE TABLE ingredient_health_info (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('benefit', 'side_effect', 'interaction')),
    description TEXT NOT NULL
);

-- Scientific citations for ingredients
CREATE TABLE ingredient_citations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
    citation_text TEXT NOT NULL,
    publication_date DATE,
    source_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Alternative ingredients suggestions
CREATE TABLE ingredient_alternatives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
    alternative_name VARCHAR(255) NOT NULL,
    nutritional_comparison TEXT,
    taste_profile TEXT,
    cooking_properties TEXT,
    availability TEXT,
    cost_comparison TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- User scans/analysis sessions
CREATE TABLE scans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    scan_type VARCHAR(20) NOT NULL CHECK (scan_type IN ('manual', 'image')),
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Detected ingredients in scans
CREATE TABLE scan_ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scan_id UUID REFERENCES scans(id) ON DELETE CASCADE,
    ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
    confidence_score INTEGER CHECK (confidence_score BETWEEN 0 AND 100),
    user_edited BOOLEAN DEFAULT false,
    original_text TEXT, -- Raw OCR text before matching
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(scan_id, ingredient_id)
);

-- Indexes for performance
CREATE INDEX idx_ingredients_name ON ingredients(name);
CREATE INDEX idx_scan_ingredients_scan_id ON scan_ingredients(scan_id);
CREATE INDEX idx_ingredient_health_info_ingredient_id ON ingredient_health_info(ingredient_id);
CREATE INDEX idx_scans_user_id ON scans(user_id);
