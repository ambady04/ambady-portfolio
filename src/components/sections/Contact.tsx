"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "@/components/effects/Reveal";
import SectionLabel from "@/components/effects/SectionLabel";
import CountryCodeSelect from "@/components/ui/CountryCodeSelect";
import { portfolioData } from "@/data/portfolio";

const labelClass = "text-xs uppercase tracking-widest text-muted-foreground";

const whatsappMessage =
    "Hi Ambady, I came across your portfolio and really liked your work. "
    + "I need to connect with you to discuss something I am working on and see how you can help with it. "
    + "Please let me know a good time to talk. Looking forward to hearing from you.";
// wa.me expects the number with country code and digits only.
const whatsappUrl = `https://wa.me/${portfolioData.phone.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;

const Contact = () => {
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("sending");
        const form = e.currentTarget;

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const autoReplyId = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID || 'template_3bmk2ob';
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            const missing = [];
            if (!serviceId) missing.push('NEXT_PUBLIC_EMAILJS_SERVICE_ID');
            if (!templateId) missing.push('NEXT_PUBLIC_EMAILJS_TEMPLATE_ID');
            if (!publicKey) missing.push('NEXT_PUBLIC_EMAILJS_PUBLIC_KEY');

            console.error('Email service is not configured. Missing variables:', missing.join(', '));
            setStatus("error");
            // Optionally provide a more specific error state or message here
            setTimeout(() => setStatus("idle"), 5000);
            return;
        }

        try {
            // Send Notification to you
            await emailjs.sendForm(
                serviceId,
                templateId,
                form,
                publicKey
            );

            // Send Auto-reply to sender
            await emailjs.sendForm(
                serviceId,
                autoReplyId,
                form,
                publicKey
            );

            setStatus("success");
            form.reset();

            // Reset status after 5 seconds
            setTimeout(() => setStatus("idle"), 5000);
        } catch (error) {
            console.error('EmailJS Error:', error);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 5000);
        }
    };

    return (
        <section id="contact">
            <SectionLabel>Contact</SectionLabel>

            <div className="border-t bg-[radial-gradient(ellipse_at_50%_0%,rgb(255_42_31/0.22),transparent_65%)] px-4 py-16 md:px-8 md:py-24">
                <Reveal>
                    <p className="text-center font-display text-[7vw] uppercase leading-tight md:text-5xl">
                        &ldquo;Let&rsquo;s build something<br />that holds up&rdquo;
                    </p>
                </Reveal>

                <div className="mx-auto mt-16 grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.3fr]">
                    <dl className="space-y-8 text-sm">
                        <div>
                            <dt className={labelClass}>Email</dt>
                            <dd className="mt-2 break-all">
                                <a href={`mailto:${portfolioData.email}`} className="hover:text-primary">{portfolioData.email}</a>
                            </dd>
                        </div>
                        <div>
                            <dt className={labelClass}>Phone</dt>
                            <dd className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
                                <a href={`tel:${portfolioData.phone}`} className="hover:text-primary">{portfolioData.phone}</a>
                                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bracket-link">
                                    WhatsApp
                                </a>
                            </dd>
                        </div>
                        <div>
                            <dt className={labelClass}>Location</dt>
                            <dd className="mt-2">{portfolioData.location}</dd>
                        </div>
                    </dl>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid gap-8 md:grid-cols-2">
                            <label className="block">
                                <span className={labelClass}>Name <span className="text-primary">*</span></span>
                                <input name="name" type="text" required placeholder="John Doe" className="field" />
                            </label>
                            <label className="block">
                                <span className={labelClass}>Email <span className="text-primary">*</span></span>
                                <input name="email" type="email" required placeholder="john@example.com" className="field" />
                            </label>
                        </div>
                        <div>
                            <label htmlFor="phone" className={labelClass}>Phone</label>
                            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
                                <CountryCodeSelect name="countryCode" defaultValue="+91" />
                                <input id="phone" name="phone" type="tel" placeholder="123 456 7890" className="field sm:flex-1" />
                            </div>
                        </div>
                        <label className="block">
                            <span className={labelClass}>Message <span className="text-primary">*</span></span>
                            <textarea name="message" required rows={4} placeholder="Tell me about your project..." className="field resize-none" />
                        </label>

                        <button
                            disabled={status === "sending" || status === "success"}
                            className="w-full cursor-pointer bg-[#b3140c] py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#c2160d] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {status === "sending" ? "Sending..." : status === "success" ? "Sent successfully" : "Send message"}
                        </button>

                        <p role="status" className="min-h-5 text-sm">
                            {status === "success" && "Thanks for reaching out! I'll get back to you soon."}
                            {status === "error" && <span className="text-primary">Something went wrong. Please try again.</span>}
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
