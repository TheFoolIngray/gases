// Validación y lectura de números escritos por el usuario.

export class InputError extends Error {
  // `fields`: claves de los campos a resaltar en la interfaz.
  constructor(message, fields = []) {
    super(message);
    this.name = "InputError";
    this.fields = [...fields];
  }
}

// Limpia lo que se escribe en un campo numérico: quita letras y símbolos que no
// sirven. Deja dígitos, un solo separador decimal, notación científica (e) y,
// si `allowNegative`, un signo menos al inicio (temperaturas en °C o °F).
export function sanitizeNumericText(text, allowNegative = false) {
  let out = "";
  let seenSep = false;
  let seenExp = false;
  for (const ch of String(text ?? "")) {
    const prev = out[out.length - 1];
    if (ch >= "0" && ch <= "9") {
      out += ch;
    } else if ((ch === "." || ch === ",") && !seenSep && !seenExp) {
      seenSep = true;
      out += ch;
    } else if ((ch === "e" || ch === "E") && !seenExp && prev !== undefined && /[\d.,]/.test(prev)) {
      seenExp = true;
      out += "e";
    } else if ((ch === "-" || ch === "+") && (out === "" ? (ch === "+" || allowNegative) : prev === "e")) {
      out += ch;
    }
  }
  return out;
}

const NUMBER_RE = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

export function parseNumber(text, label) {
  let cleaned = String(text ?? "").trim().replace(/\s+/g, "");
  if (!cleaned) throw new InputError(`El campo «${label}» está vacío.`);
  // Acepta "1,5" y "1.5"
  if ((cleaned.match(/,/g) || []).length === 1 && !cleaned.includes(".")) {
    cleaned = cleaned.replace(",", ".");
  }
  if (!NUMBER_RE.test(cleaned)) {
    throw new InputError(
      `«${label}» debe ser un número (ej. 2.5). Recibí: «${String(text).trim()}».`
    );
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    throw new InputError(`«${label}» debe ser un número finito.`);
  }
  return value;
}

export function checkPhysical(kind, baseValue, label) {
  if (kind === "temperature") {
    if (baseValue <= 0) {
      throw new InputError(
        `«${label}» es ${baseValue.toFixed(2)} K: la temperatura absoluta debe ` +
          "ser mayor que 0 K (−273.15 °C)."
      );
    }
  } else if (kind === "pressure" || kind === "volume" || kind === "moles") {
    const names = { pressure: "presión", volume: "volumen", moles: "cantidad de gas" };
    if (baseValue <= 0) {
      throw new InputError(`«${label}»: la ${names[kind]} debe ser mayor que cero.`);
    }
  } else if (kind === "vdw_a" || kind === "vdw_b") {
    if (baseValue < 0) throw new InputError(`«${label}» no puede ser negativa.`);
  }
}
