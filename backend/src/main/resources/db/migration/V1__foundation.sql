CREATE TABLE schema_foundation (
    id SMALLINT PRIMARY KEY,
    initialized_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT schema_foundation_single_row CHECK (id = 1)
);

INSERT INTO schema_foundation (id) VALUES (1);
