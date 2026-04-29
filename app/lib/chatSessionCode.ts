const LS_KEY = "nilesh.ai.chatSession.counter.v1";
const SS_KEY = "nilesh.ai.chatSession.activeId.v1";

type CounterState = {
  day: string;
  seq: number;
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/** Local-calendar YYYY-MM-DD (user's machine). */
export function formatYYYYMMDD(d: Date): string {
  const y = d.getFullYear();
  const m = pad2(d.getMonth() + 1);
  const day = pad2(d.getDate());
  return `${y}-${m}-${day}`;
}

function readCounter(): CounterState {
  if (typeof window === "undefined") {
    return { day: "", seq: 0 };
  }
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) {
      return { day: "", seq: 0 };
    }
    const p = JSON.parse(raw) as Partial<CounterState>;
    if (typeof p.day === "string" && typeof p.seq === "number") {
      return { day: p.day, seq: p.seq };
    }
  } catch {
    /* ignore */
  }
  return { day: "", seq: 0 };
}

function writeCounter(s: CounterState): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(LS_KEY, JSON.stringify(s));
  } catch {
    /* quota / privacy mode — still return a code below */
  }
}

/**
 * One stable session code per browser tab lifecycle.
 * Uses sessionStorage so navigating away/back on the same tab keeps the ID;
 * allocates the next `-XX` for the calendar day via localStorage.
 */
export function getOrCreateChatSessionCode(): string {
  if (typeof window === "undefined") {
    return "";
  }

  try {
    const cached = window.sessionStorage.getItem(SS_KEY);
    if (cached) {
      return cached;
    }
  } catch {
    /* Safari private browsing */
  }

  const today = formatYYYYMMDD(new Date());
  let c = readCounter();
  if (c.day !== today) {
    c = { day: today, seq: 0 };
  }
  c.seq += 1;
  writeCounter(c);

  const code = `${today}-${pad2(c.seq)}`;

  try {
    window.sessionStorage.setItem(SS_KEY, code);
  } catch {
    /* ignore — code still usable this render */
  }

  return code;
}
