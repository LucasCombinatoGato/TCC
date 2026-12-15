export function extractErrorMessage(err: any, fallback: string): string {
  const body = err?.error;
  if (!body) return fallback;

  const detalhes = body.detalhes;
  if (detalhes && typeof detalhes === 'object') {
    const msgs = Object.values(detalhes)
      .filter((v): v is string => typeof v === 'string' && v.trim().length > 0);
    if (msgs.length > 0) {
      return msgs.join(' | ');
    }
  }

  return body.mensagem || fallback;
}
