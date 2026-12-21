const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DIGITS = "23456789";

export function normalizeInviteCode(code: string): string {
  return code.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function isValidInviteCode(code: string): boolean {
  return /^[A-Z0-9]{6}$/.test(normalizeInviteCode(code));
}

export function generateInviteCode(existing: Iterable<string> = []): string {
  const taken = new Set(Array.from(existing, (code) => code.toUpperCase()));
  for (let attempt = 0; attempt < 40; attempt += 1) {
    let code = "";
    for (let i = 0; i < 3; i += 1) {
      code += LETTERS[Math.floor(Math.random() * LETTERS.length)];
    }
    for (let i = 0; i < 3; i += 1) {
      code += DIGITS[Math.floor(Math.random() * DIGITS.length)];
    }
    if (!taken.has(code)) return code;
  }
  return `WIN${String(Math.floor(Math.random() * 900) + 100)}`;
}

export function inviteLink(code: string, origin?: string): string {
  const base =
    origin ??
    (typeof window !== "undefined"
      ? window.location.origin
      : "https://togetherwin.vercel.app");
  return `${base}/?join=${normalizeInviteCode(code)}`;
}

export function whatsappTextUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function inviteShareText(
  groupName: string,
  code: string,
  origin?: string,
  template?: string,
): string {
  const link = inviteLink(code, origin);
  if (template) {
    return template
      .replaceAll("{group}", groupName)
      .replaceAll("{code}", code)
      .replaceAll("{link}", link);
  }
  return `Join our ${groupName} on TogetherWin! Small daily health wins, together. Use invite code ${code} or open ${link}.`;
}

export function whatsappShareUrl(
  groupName: string,
  code: string,
  origin?: string,
  template?: string,
): string {
  return `https://wa.me/?text=${encodeURIComponent(inviteShareText(groupName, code, origin, template))}`;
}
