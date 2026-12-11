// Colegio Patria en Línea — PIN del creador y códigos de acceso.
// El PIN nunca se guarda en claro: se guarda su hash scrypt con sal.
// Los códigos de acceso son de 6 dígitos (como en Ejercicio y Nutrición).
import { randomBytes, randomInt, scryptSync, timingSafeEqual } from "node:crypto";

export function hashPin(pin: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pin, salt, 64).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

export function verifyPin(pin: string, stored: string | null): boolean {
  if (!stored) return false;
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const hash = scryptSync(pin, parts[1], 64);
  const expected = Buffer.from(parts[2], "hex");
  if (hash.length !== expected.length) return false;
  return timingSafeEqual(hash, expected);
}

export function newAccessCode(): string {
  return String(randomInt(100000, 1000000));
}

export function newFolio(): string {
  const d = new Date();
  const y = String(d.getFullYear()).slice(2);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `PTR-${y}${m}${day}-${randomInt(1000, 10000)}`;
}
