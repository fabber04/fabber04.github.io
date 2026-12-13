
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">

        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-4 font-mono text-[10px] tracking-[0.18em] text-[var(--color-trust)] uppercase">
            05 / Get in touch
          </p>

          <h2
            id="contact-heading"
            className="font-[var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-6xl"
          >
            Let's work
            <span className="text-[var(--color-trust)]">.</span>
          </h2>

          <p className="mt-5 max-w-xl font-[var(--font-body)] text-sm leading-relaxed text-[var(--color-ink)]/65 sm:text-base">
            Have an idea, a project, or an opportunity?
            I'd love to hear what you're working on.
            Send me a message and let's explore what
            we can build together.
          </p>
        </div>

        {/* Contact form */}
        <div className="max-w-2xl">
          <ContactForm />
        </div>

        {/* Alternative contact */}
        <div className="mt-14 border-t border-[var(--color-ink)]/10 pt-6">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)]/45 uppercase">
            Prefer email?
          </p>

          <a
            href="mailto:fabulousdallen87@gmail.com"
            className="mt-2 inline-block text-sm text-[var(--color-ink)] underline underline-offset-4 transition hover:text-[var(--color-trust)]"
          >
            fabulousdallen87@gmail.com
          </a>
        </div>

      </div>
    </section>
  );
}
