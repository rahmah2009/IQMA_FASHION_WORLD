
"use client";

import { useState } from "react";
import { UserRound, Save } from "lucide-react";

export default function ProfilePage() {
    const [profile, setProfile] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });

    const [message, setMessage] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value,
        }));

        setMessage("");
    }

    function handleSubmit(event) {
        event.preventDefault();

        setMessage("Profile preview updated successfully.");
    }

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div>
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
                        <UserRound size={23} />
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-plum">
                            My Profile
                        </h2>

                        <p className="mt-1 text-sm text-charcoal/60">
                            Manage your personal information.
                        </p>
                    </div>
                </div>
            </div>

            {/* Profile form */}
            <section className="rounded-2xl border border-cream bg-white p-6 sm:p-8">

                <div className="mb-7 border-b border-cream pb-5">
                    <h3 className="font-semibold text-plum">
                        Personal Information
                    </h3>

                    <p className="mt-1 text-sm text-charcoal/60">
                        Keep your contact details up to date.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div className="grid gap-5 sm:grid-cols-2">

                        {/* First name */}
                        <div>
                            <label
                                htmlFor="firstName"
                                className="mb-2 block text-sm font-medium text-charcoal"
                            >
                                First Name
                            </label>

                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                value={profile.firstName}
                                onChange={handleChange}
                                placeholder="Enter your first name"
                                required
                                className="w-full rounded-xl border border-cream bg-background px-4 py-3 text-sm outline-none transition focus:border-plum"
                            />
                        </div>

                        {/* Last name */}
                        <div>
                            <label
                                htmlFor="lastName"
                                className="mb-2 block text-sm font-medium text-charcoal"
                            >
                                Last Name
                            </label>

                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                value={profile.lastName}
                                onChange={handleChange}
                                placeholder="Enter your last name"
                                required
                                className="w-full rounded-xl border border-cream bg-background px-4 py-3 text-sm outline-none transition focus:border-plum"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-charcoal"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={profile.email}
                                onChange={handleChange}
                                placeholder="Enter your email address"
                                required
                                className="w-full rounded-xl border border-cream bg-background px-4 py-3 text-sm outline-none transition focus:border-plum"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-2 block text-sm font-medium text-charcoal"
                            >
                                Phone Number
                            </label>

                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={profile.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                required
                                className="w-full rounded-xl border border-cream bg-background px-4 py-3 text-sm outline-none transition focus:border-plum"
                            />
                        </div>

                    </div>

                    {/* Feedback */}
                    {message && (
                        <p className="text-sm text-green-700">
                            {message}
                        </p>
                    )}

                    {/* Submit */}
                    <div className="flex justify-end border-t border-cream pt-5">
                        <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-xl bg-plum px-6 py-3 text-sm font-medium text-white transition hover:bg-mauve"
                        >
                            <Save size={17} />
                            Save Changes
                        </button>
                    </div>

                </form>
            </section>
        </div>
    );
}
