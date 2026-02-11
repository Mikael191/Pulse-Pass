type LogMeta = Record<string, string | number | boolean | null | undefined>;

export function logServerError(scope: string, error: unknown, meta?: LogMeta) {
  const safeMessage = error instanceof Error ? error.message : "Erro desconhecido";

  console.error(`[${scope}] ${safeMessage}`, {
    ...meta,
    timestamp: new Date().toISOString(),
  });
}
