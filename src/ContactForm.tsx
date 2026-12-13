
import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-1.5 w-full border-b border-[var(--color-ink)]/20 bg-transparent px-0 py-2.5 font-[var(--font-body)] text-sm text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-ink)]/35 focus:border-[var(--color-trust)]";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/fabulousdallen87@gmail.com",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: data,
        },
      );

      if (!res.ok) {
        throw new Error("Message submission failed");
      }

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <input
        type="hidden"
        name="_subject"
        value="Portfolio contact"
      />

      <input
        type="hidden"
        name="_template"
        value="table"
      />

      {/* Honeypot spam protection */}
      <input
        type="text"
        name="_honey"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {/* Name and email */}
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
        <label className="block">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)]/50 uppercase">
            Name
          </span>

          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            maxLength={100}
            className={fieldClass}
            placeholder="Your name"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)]/50 uppercase">
            Email
          </span>

          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            maxLength={254}
            className={fieldClass}
            placeholder="you@example.com"
          />
        </label>
      </div>

      {/* Message */}
      <label className="mt-5 block">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)]/50 uppercase">
          Message
        </span>

        <textarea
          name="message"
          required
          rows={4}
          maxLength={5000}
          className={`${fieldClass} resize-none`}
          placeholder="Tell me about your project or enquiry..."
        />
      </label>

      {/* Privacy notice */}
      <p className="mt-4 text-xs leading-relaxed text-[var(--color-ink)]/60">
        When you submit this form, your name, email address
        and message will be processed to respond to your
        enquiry. Your submission is handled through
        FormSubmit and used for communication regarding
        your enquiry.

        {" "}Please read our{" "}
        <a
          href="/privacy/"
          className="underline underline-offset-2 transition hover:text-[var(--color-trust)]"
        >
          Privacy Policy
        </a>
        {" "}for more information about how your information
        is handled.
      </p>

      {/* Submit button and feedback */}
      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-[var(--color-ink)] px-5 py-2.5 font-mono text-[11px] font-medium tracking-wide text-[var(--color-panel)] transition hover:bg-[var(--color-trust)] disabled:opacity-50"
        >
          {status === "sending"
            ? "sending..."
            : "send message"}
        </button>

        {status === "sent" && (
          <p
            role="status"
            className="font-mono text-[11px] text-[var(--color-live)]"
          >
            sent — I'll get back to you.
          </p>
        )}

        {status === "error" && (
          <p
            role="alert"
            className="font-mono text-[11px] text-[#a33c3c]"
          >
            failed — please try again.
          </p>
        )}
      </div>
    </form>
  );
}


