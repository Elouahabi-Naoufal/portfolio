import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SITE } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const PROJECT_TYPES = ["Data engineering", "AI / ML", "Analytics & BI", "Full-stack", "Other"];
const TIMELINES = ["Immediately", "Within 1 month", "1–3 months", "Just exploring"];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: PROJECT_TYPES[0]!,
    timeline: TIMELINES[1]!,
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10)
      e.message = "Tell me a little more — at least 10 characters.";
    return e;
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    const subject = `[Portfolio] ${form.projectType} — ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project type: ${form.projectType}`,
      `Timeline: ${form.timeline}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            className={field}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
          />
          {errors.name && (
            <p id="cf-name-error" role="alert" className="mt-1 text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
          />
          {errors.email && (
            <p id="cf-email-error" role="alert" className="mt-1 text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-type" className="mb-1.5 block text-sm font-medium">
            Project type
          </label>
          <select
            id="cf-type"
            name="projectType"
            className={field}
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
          >
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cf-timeline" className="mb-1.5 block text-sm font-medium">
            Timeline
          </label>
          <select
            id="cf-timeline"
            name="timeline"
            className={field}
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
          >
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          className={field}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
          placeholder="What are you building, and what's the hard part?"
        />
        {errors.message && (
          <p id="cf-message-error" role="alert" className="mt-1 text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn bg-primary text-primary-foreground">
          <Send className="h-4 w-4" /> Send message
        </button>
        <p className="text-xs text-muted-foreground">
          Opens your email client — no data is stored on this site.
        </p>
      </div>

      {sent && (
        <p role="status" className="mt-4 flex items-center gap-2 text-sm text-primary">
          <CheckCircle2 className="h-4 w-4" /> Your email draft is ready. If nothing opened, write
          to {SITE.email}.
        </p>
      )}
    </form>
  );
}
