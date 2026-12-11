-- Colegio Patria en Línea — migración 0002: avisos SPEI de Gmail.
-- Un aviso por mensaje de correo (message_id único); processed = false
-- hasta que el barrido lo case con un pago pendiente (o lo decida el creador).

CREATE TABLE IF NOT EXISTS bank_notifications (
  id SERIAL PRIMARY KEY,
  message_id TEXT NOT NULL UNIQUE,
  amount_mxn INTEGER NOT NULL,
  concept TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  bank_reference TEXT NOT NULL DEFAULT '',
  tracking_key TEXT NOT NULL DEFAULT '',
  movement_id TEXT NOT NULL DEFAULT '',
  processed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
