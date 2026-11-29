import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const PROJECT_TYPES = [
  "Internship / PFE",
  "Data engineering",
  "AI / ML",
  "Analytics & BI",
  "Other",
];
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
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10)
      next.message = "Tell me a little more — at least 10 characters.";
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    const subject = `[Portfolio] ${form.projectType} — ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Topic: ${form.projectType}`,
      `Timeline: ${form.timeline}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="label mb-1 block">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            className="field"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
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
          <label htmlFor="cf-email" className="label mb-1 block">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            className="field"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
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
          <label htmlFor="cf-type" className="label mb-1 block">
            Topic
          </label>
          <select
            id="cf-type"
            name="projectType"
            className="field"
            value={form.projectType}
            onChange={(event) => setForm({ ...form, projectType: event.target.value })}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cf-timeline" className="label mb-1 block">
            Timeline
          </label>
          <select
            id="cf-timeline"
            name="timeline"
            className="field"
            value={form.timeline}
            onChange={(event) => setForm({ ...form, timeline: event.target.value })}
          >
            {TIMELINES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="cf-message" className="label mb-1 block">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          className="field resize-y"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
          placeholder="What are you building, and what is the hard part?"
        />
        {errors.message && (
          <p id="cf-message-error" role="alert" className="mt-1 text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button type="submit" className="btn-solid">
          Send message
        </button>
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          Opens your email client. Nothing is stored on this site.
        </p>
      </div>

      {sent && (
        <p role="status" className="mt-5 border-l-2 border-primary pl-3 text-sm">
          Your draft is ready. If nothing opened, write to{" "}
          <a href={`mailto:${SITE.email}`} className="link">
            {SITE.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
