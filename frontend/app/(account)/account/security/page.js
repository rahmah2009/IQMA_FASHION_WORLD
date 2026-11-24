
"use client";

import { useState } from "react";
import {
    LockKeyhole,
    ShieldCheck,
    Eye,
    EyeOff,
    KeyRound,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

export default function SecurityPage() {
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showPasswords, setShowPasswords] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false,
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setMessage("");
        setError("");
    };

    const togglePassword = (field) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (
            !formData.currentPassword ||
            !formData.newPassword ||
            !formData.confirmPassword
        ) {
            setError("Please complete all password fields.");
            return;
        }

        if (formData.newPassword.length < 8) {
            setError("Your new password must contain at least 8 characters.");
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            setError("Your new passwords do not match.");
            return;
        }

        if (formData.currentPassword === formData.newPassword) {
            setError("Your new password must be different from your current password.");
            return;
        }

        // Frontend demonstration only.
        setMessage(
            "Your form has passed validation. Password updates will be available when account authentication is connected."
        );

        setFormData({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        });
    };

    const passwordFields = [
        {
            label: "Current Password",
            name: "currentPassword",
            placeholder: "Enter your current password",
        },
        {
            label: "New Password",
            name: "newPassword",
            placeholder: "Enter your new password",
        },
        {
            label: "Confirm New Password",
            name: "confirmPassword",
            placeholder: "Confirm your new password",
        },
    ];

    return (
        <div className="space-y-8">

            {/* Page Heading */}
            <section>
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
                        <LockKeyhole size={23} />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold text-plum sm:text-2xl">
                            Security Settings
                        </h2>

                        <p className="mt-1 text-sm text-charcoal/60">
                            Manage your password and account security.
                        </p>
                    </div>
                </div>
            </section>

            {/* Security Information */}
            <section className="rounded-2xl border border-cream bg-white p-5 sm:p-6">
                <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream/60 text-plum">
                        <ShieldCheck size={22} />
                    </div>

                    <div>
                        <h3 className="font-semibold text-plum">
                            Keep Your Account Secure
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-charcoal/60">
                            Use a strong, unique password to help protect your
                            personal information and shopping activity.
                        </p>
                    </div>
                </div>
            </section>

            {/* Change Password */}
            <section className="rounded-2xl border border-cream bg-white p-5 sm:p-7">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream/60 text-plum">
                        <KeyRound size={20} />
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-plum">
                            Change Password
                        </h3>

                        <p className="mt-1 text-sm text-charcoal/60">
                            Update your account password.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">

                    {passwordFields.map((field) => (
                        <div key={field.name}>
                            <label
                                htmlFor={field.name}
                                className="mb-2 block text-sm font-medium text-charcoal"
                            >
                                {field.label}
                            </label>

                            <div className="relative">
                                <input
                                    id={field.name}
                                    name={field.name}
                                    type={
                                        showPasswords[field.name]
                                            ? "text"
                                            : "password"
                                    }
                                    value={formData[field.name]}
                                    onChange={handleChange}
                                    placeholder={field.placeholder}
                                    autoComplete="off"
                                    className="w-full rounded-xl border border-cream bg-background px-4 py-3 pr-12 text-sm text-charcoal outline-none transition focus:border-mauve focus:ring-2 focus:ring-mauve/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => togglePassword(field.name)}
                                    aria-label={
                                        showPasswords[field.name]
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/50 transition hover:text-plum"
                                >
                                    {showPasswords[field.name] ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Password Requirements */}
                    <div className="rounded-xl bg-background p-4">
                        <p className="text-sm font-medium text-plum">
                            Password requirements
                        </p>

                        <ul className="mt-3 space-y-2 text-xs text-charcoal/60">
                            <li className="flex items-center gap-2">
                                <CheckCircle2 size={15} />
                                At least 8 characters
                            </li>

                            <li className="flex items-center gap-2">
                                <CheckCircle2 size={15} />
                                Use a unique password
                            </li>
                        </ul>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div
                            role="alert"
                            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        >
                            <AlertCircle size={18} className="shrink-0" />
                            {error}
                        </div>
                    )}

                    {/* Success Message */}
                    {message && (
                        <div
                            role="status"
                            className="flex items-start gap-2 rounded-xl border border-cream bg-cream/40 p-4 text-sm text-plum"
                        >
                            <CheckCircle2 size={18} className="shrink-0" />
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full rounded-full bg-plum px-6 py-3 text-sm font-medium text-white transition hover:bg-mauve sm:w-auto"
                    >
                        Update Password
                    </button>
                </form>
            </section>

            {/* Privacy Notice */}
            <section className="rounded-2xl border border-cream bg-background p-5 sm:p-6">
                <div className="flex items-start gap-3">
                    <ShieldCheck
                        size={21}
                        className="mt-0.5 shrink-0 text-plum"
                    />

                    <div>
                        <h3 className="font-semibold text-plum">
                            Your Privacy Matters
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-charcoal/60">
                            Never share your password with anyone. IQMA
                            Fashion World will never ask you to disclose
                            your password through an unsolicited message.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
}
