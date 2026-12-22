"use client";

import { useActionState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ContactState } from "@/lib/domain/contact";
import { sendEnquiry } from "./actions";
import { site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

const BUDGETS = ["Under $5k", "$5k to $15k", "$15k to $50k", "$50k+"];

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const v = state.values;

  // Count sent enquiries as leads, and failed submits as form errors, in Google Analytics.
  useEffect(() => {
    if (state.status === "success") trackEvent("generate_lead", { form: "contact" });
    if (state.status === "error") {
      trackEvent("form_error", {
        form: "contact",
        reason: state.errors ? `invalid: ${Object.keys(state.errors).join(",")}` : "send_failed",
      });
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="border-t border-foreground pt-8"
        role="status"
      >
        <h2 className="text-title">Message sent.</h2>
        <p className="text-copy mt-3 max-w-[40ch]">
          Thanks for getting in touch. We read every enquiry and reply within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form action={action} noValidate>
      <FieldGroup className="gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField label="Name" name="name" defaultValue={v?.name} error={state.errors?.name} autoComplete="name" required placeholder="Your name" />
          <TextField label="Email" name="email" type="email" defaultValue={v?.email} error={state.errors?.email} autoComplete="email" required placeholder="you@company.com" />
          <TextField label="Company (optional)" name="company" defaultValue={v?.company} autoComplete="organization" placeholder="Your company" />
          <Field>
            <FieldLabel htmlFor="budget">Budget (optional)</FieldLabel>
            <Select name="budget" defaultValue={v?.budget || undefined}>
              <SelectTrigger id="budget" className="h-13! w-full px-4 text-base">
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent position="popper" sideOffset={6} className="w-(--radix-select-trigger-width) p-1">
                {BUDGETS.map((b) => (
                  <SelectItem key={b} value={b} className="px-3 py-2.5 text-base">
                    {b}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
        <Field data-invalid={!!state.errors?.message}>
          <FieldLabel htmlFor="message">
            What are you working on? <Required />
          </FieldLabel>
          <Textarea
            id="message"
            name="message"
            rows={5}
            required
            defaultValue={v?.message}
            aria-invalid={!!state.errors?.message}
            aria-describedby={state.errors?.message ? "message-error" : undefined}
            placeholder="A few sentences about the project, the timeline and what success looks like."
          />
          <FieldError id="message-error">{state.errors?.message}</FieldError>
        </Field>
        {/* honeypot */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "Sending…" : "Send message"} <ArrowRight />
          </Button>
          <p className="text-fine max-w-[34ch] text-muted-foreground">
            <Lock className="mr-1.5 inline size-3.5 -translate-y-px" aria-hidden />
            Or email us directly at{" "}
            <a className="font-medium whitespace-nowrap text-foreground underline underline-offset-4" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>

        <AnimatePresence>
          {state.status === "error" && state.message && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="alert"
              className="text-copy border-l-2 border-destructive py-1 pl-5"
            >
              {state.message}
            </motion.p>
          )}
        </AnimatePresence>
      </FieldGroup>
    </form>
  );
}

function Required() {
  return <span className="text-destructive">*</span>;
}

function TextField({
  label,
  name,
  error,
  ...rest
}: { label: string; name: string; error?: string } & React.ComponentProps<typeof Input>) {
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={name}>
        {label} {rest.required && <Required />}
      </FieldLabel>
      <Input id={name} name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} {...rest} />
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </Field>
  );
}
