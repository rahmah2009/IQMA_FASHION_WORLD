
"use client";

import { useState } from "react";
import { apiRequest } from "@/services/api";

const contactOptions = [
    {
        title: "WhatsApp",
        description:
            "Reach out to us directly for enquiries and assistance with your orders.",
        label: "+234 911 277 3600",
        href: "https://wa.me/2349112773600",
        action: "Chat with us",
    },
    {
        title: "Instagram",
        description:
            "Follow IQMA Fashion World for new styles, fashion inspiration and updates.",
        label: "@iqmafashionworld",
        href: "https://www.instagram.com/iqmafashionworld/",
        action: "Follow us",
    },
    {
        title: "TikTok",
        description:
            "Discover our latest fashion pieces, styles and behind-the-scenes content.",
        label: "@iqmafashionworld",
        href: "https://www.tiktok.com/@iqmafashionworld",
        action: "Watch our videos",
    },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [whatsappUrl, setWhatsappUrl] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        setSubmitted(false);
        setWhatsappUrl("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setSubmitting(true);
        setError("");
        setSubmitted(false);
        setWhatsappUrl("");

        try {
            const enquiry = { ...formData };
            await apiRequest("/api/orders/contact/", {
                method: "POST",
                body: JSON.stringify({
                    full_name: formData.fullName,
                    email: formData.email,
                    phone: formData.phone,
                    subject: formData.subject,
                    message: formData.message,
                }),
            });
            setSubmitted(true);
            const whatsappMessage = [
                "Hello IQMA Fashion World, I just submitted an enquiry through your website.",
                "",
                `Name: ${enquiry.fullName}`,
                `Email: ${enquiry.email || "Not provided"}`,
                `Phone: ${enquiry.phone || "Not provided"}`,
                `Subject: ${enquiry.subject}`,
                "",
                enquiry.message,
            ].join("\\n");
            setWhatsappUrl(`https://wa.me/2349112773600?text=${encodeURIComponent(whatsappMessage)}`);
            setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
        } catch (err) {
            setError(err.message || "Your message could not be sent. Please contact us on WhatsApp.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="bg-background px-6 py-20 md:py-28">
            <div className="mx-auto max-w-6xl">

                {/* Page Heading */}
                <div className="text-center">
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
                        Get In Touch
                    </p>

                    <h1 className="mt-4 text-4xl font-semibold text-plum md:text-5xl">
                        We&apos;d Love to Hear From You
                    </h1>

                    <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-charcoal/70">
                        Have a question about our collections or need help
                        with an order? We&apos;d be happy to hear from you.
                    </p>
                </div>

                {/* Contact Options */}
                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {contactOptions.map((contact) => (
                        <div
                            key={contact.title}
                            className="bg-cream p-8"
                        >
                            <h2 className="text-xl font-semibold text-plum">
                                {contact.title}
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-charcoal/70">
                                {contact.description}
                            </p>

                            <p className="mt-5 text-sm font-medium text-mauve">
                                {contact.label}
                            </p>

                            <a
                                href={contact.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 inline-block text-sm font-semibold text-plum underline underline-offset-4 transition-colors hover:text-mauve"
                            >
                                {contact.action} →
                            </a>
                        </div>
                    ))}
                </div>

                {/* Contact Form */}
                <div className="mt-20 grid gap-12 md:grid-cols-2">

                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
                            Send Us a Message
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold leading-tight text-plum md:text-4xl">
                            Let&apos;s Talk About Your Next Favourite Style.
                        </h2>

                        <p className="mt-6 text-base leading-8 text-charcoal/70">
                            Whether you have a question about a product,
                            need assistance with an order or simply want
                            to make an enquiry, send us a message.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 bg-cream p-8 md:p-10"
                    >
                        {/* Full Name */}
                        <div>
                            <label
                                htmlFor="fullName"
                                className="mb-2 block text-sm font-medium text-plum"
                            >
                                Full Name
                            </label>

                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-plum"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-plum"
                            >
                                Email Address (Optional)
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email address"
                                className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-plum"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-2 block text-sm font-medium text-plum"
                            >
                                Phone Number
                            </label>

                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-plum"
                            />
                        </div>

                        {/* Subject */}
                        <div>
                            <label
                                htmlFor="subject"
                                className="mb-2 block text-sm font-medium text-plum"
                            >
                                Subject
                            </label>

                            <input
                                id="subject"
                                name="subject"
                                type="text"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="What is your enquiry about?"
                                required
                                className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-plum"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="message"
                                className="mb-2 block text-sm font-medium text-plum"
                            >
                                Message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message here..."
                                required
                                className="w-full resize-none border border-plum/20 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-plum"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-plum px-8 py-4 text-sm font-medium text-cream transition-colors hover:bg-mauve disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {submitting ? "Sending..." : "Send Message"}
                        </button>

                        {error && (
                            <p role="alert" className="text-sm text-red-700">
                                {error}
                            </p>
                        )}

                        {submitted && (
                            <div role="status" aria-live="polite" className="space-y-3">
                                <p className="text-sm font-medium text-plum">
                                    Thank you! Your enquiry has been saved and is available in the admin dashboard.
                                </p>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-full items-center justify-center bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1fb85a]"
                                >
                                    Continue to WhatsApp
                                </a>
                                <p className="text-xs leading-5 text-charcoal/60">
                                    Your message is ready in WhatsApp. Tap Send there to deliver it.
                                </p>
                            </div>
                        )}
                    </form>
                </div>

            </div>
        </section>
    );
}
