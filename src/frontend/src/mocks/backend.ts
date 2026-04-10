import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  getContact: async () => ({
    phone: "+1 555 000 0000",
    email: "contact@example.com",
  }),
  sendAlert: async () => ({ __kind__: "ok", ok: null }),
  setContact: async (_phone: string, _email: string) => undefined,
};
