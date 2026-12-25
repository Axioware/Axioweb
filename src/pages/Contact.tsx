import { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { trackAnalyticsEvent } from "@/lib/analytics";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email").max(255),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
});

type ContactFormData = z.infer<typeof contactSchema>;

const BASE_URL = import.meta.env.VITE_BASE_URL;
const BOOKING_CALENDAR_EMBED_URL = import.meta.env.VITE_BOOKING_CALENDAR_URL ?? "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2TfRZRR7I_uTI6zZg509Az5X8M1BiXooiHdsxSnP3FP6u844Z3ucQxxO9v-Mn2PBkn83juFg9_?gv=true";

const services = [
  { value: "ai-receptionist", label: "AI Receptionist" },
  { value: "ai-lead-generation", label: "AI Lead Generation" },
  { value: "linkedin-bdr", label: "LinkedIn BDR" },
  { value: "automated-follow-ups", label: "Automated Follow-Ups" },
  { value: "outbound-ai-calling", label: "Outbound AI Calling" },
  { value: "whatsapp-and-chat-agents", label: "WhatsApp and Chat Agents" },
  { value: "crm-and-workflow-setup", label: "CRM and Workflow Setup" },
  { value: "web-development", label: "Website build add-on" },
  { value: "other", label: "Other" },
];

export default function Contact() {
  const location = useLocation();
  const calendarSrc = (() => {
    if (!BOOKING_CALENDAR_EMBED_URL) return "";
    try {
      const url = new URL(BOOKING_CALENDAR_EMBED_URL);
      new URLSearchParams(location.search).forEach((value, key) => url.searchParams.set(key, value));
      return url.toString();
    } catch {
      return "";
    }
  })();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Attach the selected service
      const payload = {
        ...data,
        service: selectedService,
        attribution: Object.fromEntries(new URLSearchParams(location.search)),
      };

      const response = await fetch(`${BASE_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message");
      }

      trackAnalyticsEvent("generate_lead", { form_name: "contact" });

      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });

      setIsSubmitted(true);
      reset();
    } catch (error: any) {
      console.error("Error sending contact form:", error);
      toast({
        title: "Failed to send message",
        description: error.message || "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <SEO
        title="Contact Us - Get in Touch"
        description="Contact Axioware about AI receptionists, lead follow-up, LinkedIn outreach, or workflow setup for your service business."
        canonical="/contact"
        structuredData={generateBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ])}
      />
      {/* Hero */}
      <section className="page-hero" id={!calendarSrc ? "book" : undefined}>
        <div className="container-custom relative z-10">
          <SectionHeading
            headingLevel="h1"
            badge="Contact Us"
            title="Book a 15-minute call"
            subtitle="Pick a time that suits you. If you would rather write to us, use the form below."
            light
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          {calendarSrc && (
            <div id="book" className="max-w-4xl mx-auto mb-12 scroll-mt-24 overflow-hidden rounded-2xl border border-border/50 bg-card">
              <iframe title="Book a 15-minute call" src={calendarSrc} className="w-full h-[720px] border-0" loading="lazy" />
              <p className="px-5 pb-5 text-center text-sm text-muted-foreground">
                Having trouble with the booking form?{" "}
                <a href="https://calendar.app.google/QFNXpXe8qq2oUowC8" target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">Open the calendar in a new tab</a>.
              </p>
            </div>
          )}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/20 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <a
                      href="mailto:hello@axioware.com"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      business@axioware.tech
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/20 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                    <a href="tel:+923258988683" className="text-muted-foreground hover:text-accent transition-colors">
                      +923258988683
                    </a>
                  </div>
                </motion.div>

                {/* <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/20 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Location</h3>
                    <p className="text-muted-foreground">Karachi, Pakistan</p>
                  </div>
                </motion.div> */}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-card rounded-2xl p-6 md:p-8 border border-border/50 shadow-soft"
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">Or send us a message</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">Tell us how your team handles calls and appointments.</p>
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground mb-6">Your message has been sent. We'll get back to you soon.</p>
                  <Button onClick={() => setIsSubmitted(false)}>Send Another Message</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        {...register("name")}
                        className={errors.name ? "border-destructive" : ""}
                      />
                      {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        {...register("email")}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone (optional)</Label>
                      <Input id="phone" placeholder="+1 (234) 567-890" {...register("phone")} />
                    </div>

                    <div className="space-y-2">
                      <Label>Service Interest</Label>
                      <Select value={selectedService} onValueChange={setSelectedService}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service.value} value={service.value}>
                              {service.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      rows={5}
                      {...register("message")}
                      className={errors.message ? "border-destructive" : ""}
                    />
                    {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" size="lg" className="w-full group" disabled={isSubmitting}>
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
