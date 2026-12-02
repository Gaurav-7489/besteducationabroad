/**
 * Placeholder form handlers. No endpoint is connected yet.
 * To go live, replace the bodies with a real request (API route, Formspree,
 * CRM webhook, etc). The OTP step mirrors the current site's flow.
 */
export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  country: string;
  programme: string;
  message: string;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function requestOtp(_target: string): Promise<void> {
  await wait(900);
}

export async function verifyOtpAndSubmit(_payload: Partial<Enquiry> & { otp: string; source: string }): Promise<void> {
  await wait(1100);
}
