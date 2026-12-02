export const SCALE = ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si", "Do'"];

export const NOTE_CLASS = {
  Do: "c1",
  Re: "c2",
  Mi: "c3",
  Fa: "c4",
  Sol: "c5",
  La: "c6",
  Si: "c7",
  "Do'": "c8"
};

const TOKEN = /^((?:Do'|Do|Re|Mi|Fa|Sol|La|Si)|-)(?:\/(\d+(?:\.\d+)?))?$/;

export function parseMelody(source) {
  const phrases = [];

  for (const line of String(source).split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const events = [];
    for (const token of trimmed.split(/\s+/)) {
      const match = TOKEN.exec(token);
      if (!match) throw new Error(`Nota no reconocida: ${token}`);

      const duration = match[2] ? Number(match[2]) : 1;
      if (!Number.isFinite(duration) || duration <= 0) {
        throw new Error(`Duración inválida: ${token}`);
      }

      events.push(match[1] === "-" ? { n: null, d: duration } : { n: match[1], d: duration });
    }

    if (events.length) phrases.push(events);
  }

  if (!phrases.length) throw new Error("Melodía vacía");
  return phrases;
}

export function flattenMelody(source) {
  const events = [];
  let index = 0;

  for (const phrase of parseMelody(source)) {
    for (const event of phrase) {
      if (event.n) events.push({ n: event.n, d: event.d, i: index++ });
      else events.push({ n: null, d: event.d });
    }
  }

  return events;
}

export function noteNames(source) {
  return flattenMelody(source).filter((event) => event.n).map((event) => event.n);
}
