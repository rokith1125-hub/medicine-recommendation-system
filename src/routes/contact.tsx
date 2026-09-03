import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MediSense AI" },
      { name: "description", content: "Get in touch with the MediSense AI team for questions, feedback, or collaboration." },
      { property: "og:title", content: "Contact — MediSense AI" },
      { property: "og:description", content: "Get in touch with the MediSense AI team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent — we'll get back to you soon.");
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-12">
      <section className="text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Get in touch
        </span>
        <h1 className="mt-5 text-4xl font-bold md:text-5xl">Contact us</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Have questions about the project, the model, or how to integrate it? Send us a message.
        </p>
      </section>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <form onSubmit={submit} className="card-3d space-y-5 p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input required placeholder="Your name" className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input required type="email" placeholder="you@example.com" className="bg-background/50" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Message</label>
            <Textarea required rows={5} placeholder="How can we help?" className="bg-background/50" />
          </div>
          <Button type="submit" disabled={sending} className="w-full rounded-full">
            <Send className="mr-2 h-4 w-4" />
            {sending ? "Sending…" : "Send message"}
          </Button>
        </form>

        <div className="space-y-5">
          {[
            { icon: Mail, label: "Email", value: "hello@medisense.ai" },
            { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
            { icon: MapPin, label: "Office", value: "123 Health Tech Blvd, San Francisco, CA" },
          ].map((item) => (
            <div key={item.label} className="card-3d flex items-start gap-4 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
                <div className="font-medium">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
