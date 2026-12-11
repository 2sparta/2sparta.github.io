export type SignInGateState = "pending" | "signed_in" | "signed_out";

export type SignInGateInput = {
  isPending: boolean;
  hasUser: boolean;
};

export function resolveSignInGateState(
  input: SignInGateInput,
): SignInGateState {
  if (input.isPending) return "pending";
  return input.hasUser ? "signed_in" : "signed_out";
}

/** How long the app waits for the first auth event before giving up on it. */
export const AUTH_RESOLVE_TIMEOUT_MS = 2500;

/**
 * Firebase Auth can stall forever on a filtered or very slow network (its
 * redirect probe reaches out to `*.firebaseapp.com`). An unresolved wait must
 * not keep the splash up, so after the timeout the visitor counts as signed
 * out and the normal sign-in path takes over.
 */
export function shouldAbandonSessionWait(settled: boolean, elapsedMs: number): boolean {
  return !settled && elapsedMs >= AUTH_RESOLVE_TIMEOUT_MS;
}
