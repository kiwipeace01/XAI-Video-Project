export function buildCompletionCode(workerId: string) {
  const suffix = workerId ? workerId.slice(-6).toUpperCase() : crypto.randomUUID().slice(0, 6).toUpperCase();

  return `XAI-${suffix}-${Date.now().toString(36).toUpperCase()}`;
}
