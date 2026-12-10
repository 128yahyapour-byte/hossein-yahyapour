"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { contact } from "@/lib/data";
import { MailIcon, PhoneIcon, SendIcon, InstagramIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(fields: Fields, t: ReturnType<typeof useI18n>["t"]): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = t.contact.errName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = t.contact.errEmail;
  if (!fields.message.trim()) errors.message = t.contact.errMsg;
  return errors;
}

/**
 * Static-hosting contact form: validates inline, then composes the message
 * in the visitor's own email client (mailto:) — no server required.
 */
export function ContactForm() {
  const { t } = useI18n();
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [toast, setToast] = useState(false);

  const set = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(fields, t);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const subject = encodeURIComponent(`[Website] ${fields.name}`);
    const body = encodeURIComponent(`${fields.message}\n\n${fields.name}\n${fields.email}`);
    window.location.href = `${contact.emailHref}?subject=${subject}&body=${body}`;
    setToast(true);
    window.setTimeout(() => setToast(false), 4000);
  };

  const inputClass = (hasError?: string) =>
    cn(
      "w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition-colors",
      "placeholder:text-muted-foreground/50",
      hasError
        ? "border-red-500 focus:border-red-500"
        : "border-border focus:border-accent"
    );

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-semibold">
            {t.contact.name}
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={set("name")}
            placeholder={t.contact.namePlaceholder}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "cf-name-err" : undefined}
            className={inputClass(errors.name)}
          />
          {errors.name ? (
            <p id="cf-name-err" role="alert" className="mt-1 text-xs text-red-500">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-semibold">
            {t.contact.email}
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            value={fields.email}
            onChange={set("email")}
            placeholder={t.contact.emailPlaceholder}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
            className={cn(inputClass(errors.email), "text-left")}
          />
          {errors.email ? (
            <p id="cf-email-err" role="alert" className="mt-1 text-xs text-red-500">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="cf-message" className="mb-1.5 block text-sm font-semibold">
            {t.contact.message}
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            value={fields.message}
            onChange={set("message")}
            placeholder={t.contact.messagePlaceholder}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "cf-message-err" : undefined}
            className={cn(inputClass(errors.message), "resize-y")}
          />
          {errors.message ? (
            <p id="cf-message-err" role="alert" className="mt-1 text-xs text-red-500">
              {errors.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className={cn(
            "inline-flex h-12 select-none items-center justify-center gap-2 rounded-lg px-7",
            "bg-accent text-base font-semibold text-accent-foreground shadow-card",
            "transition-[opacity,transform] duration-200 hover:-translate-y-0.5 hover:opacity-90",
            "active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"
          )}
        >
          <SendIcon width={17} height={17} />
          {t.contact.send}
        </button>
      </form>

      <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-card">
        <p className="text-sm font-semibold text-muted-foreground">{t.contact.or}</p>
        <a
          href={contact.phoneHref}
          className="mt-4 flex items-center gap-3 rounded-xl border border-border p-4 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
        >
          <PhoneIcon width={18} height={18} />
          <span dir="ltr">{contact.phoneDisplay.fa}</span>
        </a>
        <a
          href={contact.emailHref}
          className="mt-3 flex items-center gap-3 rounded-xl border border-border p-4 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
        >
          <MailIcon width={18} height={18} />
          <span dir="ltr">{contact.email}</span>
        </a>
        <a
          href={contact.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center gap-3 rounded-xl border border-border p-4 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
        >
          <SendIcon width={18} height={18} />
          <span dir="ltr">{`@${contact.telegramHandle}`}</span>
        </a>
        <a
          href={contact.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center gap-3 rounded-xl border border-border p-4 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
        >
          <InstagramIcon width={18} height={18} />
          <span dir="ltr">{`@${contact.instagramHandle}`}</span>
        </a>
      </aside>

      {/* Toast */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 start-1/2 z-50 -translate-x-1/2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold shadow-lift"
          >
            {t.contact.toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
