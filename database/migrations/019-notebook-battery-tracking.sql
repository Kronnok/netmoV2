-- Registra manualmente la carga y acelera la exclusión de notebooks usadas recientemente.
BEGIN;

ALTER TABLE notebooks ADD COLUMN IF NOT EXISTS battery_percent SMALLINT;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'notebooks'::regclass
      AND conname = 'notebooks_battery_percent_check'
  ) THEN
    ALTER TABLE notebooks ADD CONSTRAINT notebooks_battery_percent_check
      CHECK (battery_percent BETWEEN 0 AND 100);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS loans_notebook_retirada_at_idx
  ON loans(notebook_id, retirada_at DESC);

COMMIT;
