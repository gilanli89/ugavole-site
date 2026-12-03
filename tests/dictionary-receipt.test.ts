import assert from "node:assert/strict";
import test from "node:test";
import { isPendingDictionaryReceipt } from "../src/lib/dictionary/receipt";

test("the contribution form only confirms a stored pending receipt", () => {
  assert.equal(isPendingDictionaryReceipt(202, { success: true, status: "pending", submissionId: "entry-1" }), true);
  assert.equal(isPendingDictionaryReceipt(200, { success: true, status: "pending", submissionId: "entry-1" }), false);
  assert.equal(isPendingDictionaryReceipt(202, { success: true, status: "published", submissionId: "entry-1" }), false);
  assert.equal(isPendingDictionaryReceipt(202, { success: true, status: "pending", submissionId: "" }), false);
  assert.equal(isPendingDictionaryReceipt(202, { success: true }), false);
  assert.equal(isPendingDictionaryReceipt(202, null), false);
});
