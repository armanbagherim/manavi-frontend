/** Password-recovery payloads (contract: account/auth/reset-password/*). */
export interface ResetRequestPayload {
  email: string;
}

export interface ResetConfirmPayload {
  email: string;
  code: string;
}

export interface ResetSetPasswordPayload {
  token: string;
  password: string;
}

export interface StatusResponse {
  status: "ok";
}

export interface ResetTokenResponse {
  reset_token: string;
}
