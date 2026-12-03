export function isPendingDictionaryReceipt(status: number, payload: unknown): boolean {
  if (status !== 202 || !payload || typeof payload !== "object") return false;
  const receipt = payload as Record<string, unknown>;
  return receipt.success === true &&
    receipt.status === "pending" &&
    typeof receipt.submissionId === "string" &&
    receipt.submissionId.trim().length > 0;
}
