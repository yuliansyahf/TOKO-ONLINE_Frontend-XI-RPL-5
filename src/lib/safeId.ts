export function safeId(obj: any): number | null {
  return obj?.id ?? null;
}