import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { resolveSignInGateState, shouldAbandonSessionWait, AUTH_RESOLVE_TIMEOUT_MS } from "./sign-in-gate.ts";

describe("resolveSignInGateState", () => {
  it("is pending while the session check is in flight, user or not", () => {
    assert.equal(
      resolveSignInGateState({ isPending: true, hasUser: false }),
      "pending",
    );
    assert.equal(
      resolveSignInGateState({ isPending: true, hasUser: true }),
      "pending",
    );
  });

  it("is signed_in once a user is present", () => {
    assert.equal(
      resolveSignInGateState({ isPending: false, hasUser: true }),
      "signed_in",
    );
  });

  it("is signed_out only after the check resolved with no user", () => {
    assert.equal(
      resolveSignInGateState({ isPending: false, hasUser: false }),
      "signed_out",
    );
  });
});

describe("shouldAbandonSessionWait", () => {
  it("keeps waiting while the auth event may still arrive", () => {
    assert.equal(shouldAbandonSessionWait(false, 0), false);
    assert.equal(shouldAbandonSessionWait(false, AUTH_RESOLVE_TIMEOUT_MS - 1), false);
  });

  it("gives up once the timeout passes with no auth event", () => {
    assert.equal(shouldAbandonSessionWait(false, AUTH_RESOLVE_TIMEOUT_MS), true);
    assert.equal(shouldAbandonSessionWait(false, AUTH_RESOLVE_TIMEOUT_MS * 3), true);
  });

  it("never overrides an auth event that already arrived", () => {
    assert.equal(shouldAbandonSessionWait(true, AUTH_RESOLVE_TIMEOUT_MS * 2), false);
  });
});
