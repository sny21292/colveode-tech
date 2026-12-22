export type ContactValues = { name: string; email: string; company: string; budget: string; message: string };

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so the form keeps what the visitor typed after a failed submit. */
  values?: ContactValues;
};
