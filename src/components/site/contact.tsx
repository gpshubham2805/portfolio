
"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/UI/Button";
import { Card } from "@/components/UI/Card";
import { Input } from "@/components/UI/input";
import { Textarea } from "@/components/UI/textarea";
import { SectionHeading } from "@/components/site/section-heading";
import { contactItems } from "@/data/portfolio";

export function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setStatus({
        type: "error",
        message: "Please fill in all fields before sending.",
      });
      setIsSending(false);
      return;
    }

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name,
          email,
          subject,
          message,
        },
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully! Thank you for reaching out.",
      });

      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);

      setStatus({
        type: "error",
        message: "Sorry, your message could not be sent. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect and collaborate"
          description={
            <>
              Have a project idea, opportunity, or just want to connect?
              <br />
              Let&apos;s Connect and Grow together!
            </>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <Card className="rounded-[2rem] p-6">
              <h3 className="text-2xl font-semibold tracking-tight text-card-foreground">
                Let's start a conversation and get connected!
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Contact information.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex min-w-0 items-center gap-3 rounded-[1.25rem] border border-border bg-background/70 p-4 transition hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition group-hover:scale-105">
                      <item.icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-foreground">
                        {item.label}
                      </div>
                      <div className="break-words text-xs text-muted-foreground">
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </Card>
          </div>

          <Card className="rounded-[2rem] p-6 md:p-8">
            <h3 className="text-2xl font-semibold tracking-tight text-card-foreground">
              Contact Form
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Send me a message directly through this form.
            </p>

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  name="name"
                  placeholder="Your name"
                  required
                  maxLength={100}
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Your email"
                  required
                  maxLength={254}
                />
              </div>

              <Input
                name="subject"
                placeholder="Subject"
                required
                maxLength={150}
              />

              <Textarea
                name="message"
                placeholder="Write your message here"
                required
                maxLength={5000}
              />

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-3 text-sm ${
                    status.type === "success"
                      ? "border-green-500/30 bg-green-500/10 text-green-600"
                      : "border-red-500/30 bg-red-500/10 text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={isSending}
              >
                {isSending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
