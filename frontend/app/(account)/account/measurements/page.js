
"use client";

import { useEffect, useState } from "react";
import {
    Ruler,
    Save,
    RotateCcw,
} from "lucide-react";

const measurementFields = [
    { name: "bust", label: "Bust" },
    { name: "waist", label: "Waist" },
    { name: "hips", label: "Hips" },
    { name: "shoulder", label: "Shoulder" },
    { name: "sleeve", label: "Sleeve Length" },
    { name: "length", label: "Dress Length" },
];

const emptyMeasurements = {
    bust: "",
    waist: "",
    hips: "",
    shoulder: "",
    sleeve: "",
    length: "",
};

export default function MeasurementsPage() {
    const [measurements, setMeasurements] = useState(emptyMeasurements);
    const [isLoaded, setIsLoaded] = useState(false);
    const [message, setMessage] = useState("");

    // Load saved measurements
    useEffect(() => {
        const savedMeasurements = localStorage.getItem(
            "iqma_measurements"
        );

        if (savedMeasurements) {
            try {
                const parsedMeasurements = JSON.parse(savedMeasurements);

                setMeasurements({
                    ...emptyMeasurements,
                    ...parsedMeasurements,
                });
            } catch (error) {
                console.error(
                    "Failed to load measurements:",
                    error
                );
            }
        }

        setIsLoaded(true);
    }, []);

    // Save measurements
    function handleSubmit(event) {
        event.preventDefault();

        localStorage.setItem(
            "iqma_measurements",
            JSON.stringify(measurements)
        );

        setMessage("Measurements saved successfully!");
    }

    // Reset measurements
    function handleReset() {
        const confirmed = window.confirm(
            "Are you sure you want to reset all measurements?"
        );

        if (!confirmed) return;

        setMeasurements(emptyMeasurements);

        localStorage.setItem(
            "iqma_measurements",
            JSON.stringify(emptyMeasurements)
        );

        setMessage("Measurements reset successfully!");
    }

    // Update individual measurements
    function handleChange(event) {
        const { name, value } = event.target;

        setMeasurements((previous) => ({
            ...previous,
            [name]: value,
        }));

        setMessage("");
    }

    if (!isLoaded) {
        return (
            <div className="py-12 text-center text-sm text-charcoal/60">
                Loading measurements...
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
                    <Ruler size={23} />
                </div>

                <div>
                    <h2 className="text-2xl font-semibold text-plum">
                        My Measurements
                    </h2>

                    <p className="mt-1 text-sm text-charcoal/60">
                        Keep your clothing measurements up to date.
                    </p>
                </div>
            </div>

            {/* Measurement Form */}
            <section className="rounded-2xl border border-cream bg-white p-6 sm:p-8">

                <div className="mb-7 border-b border-cream pb-5">
                    <h3 className="font-semibold text-plum">
                        Manage Your Measurements
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-charcoal/60">
                        Enter your measurements to help with your custom
                        clothing orders. All measurements should be in
                        centimetres (cm).
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Input Fields */}
                    <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">

                        {measurementFields.map((field) => (
                            <div key={field.name}>
                                <label
                                    htmlFor={field.name}
                                    className="block text-sm font-medium text-charcoal"
                                >
                                    {field.label} (cm)
                                </label>

                                <input
                                    type="number"
                                    id={field.name}
                                    name={field.name}
                                    min="0"
                                    step="0.1"
                                    value={measurements[field.name]}
                                    onChange={handleChange}
                                    placeholder="Enter cm"
                                    className="mt-2 block w-full rounded-xl border border-cream bg-background px-4 py-3 text-sm text-charcoal outline-none transition focus:border-plum focus:ring-1 focus:ring-plum"
                                />
                            </div>
                        ))}

                    </div>

                    {/* Feedback */}
                    {message && (
                        <p
                            role="status"
                            className="rounded-lg bg-cream/60 px-4 py-3 text-sm text-plum"
                        >
                            {message}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 border-t border-cream pt-5">

                        <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-xl bg-plum px-5 py-3 text-sm font-medium text-white transition hover:bg-mauve"
                        >
                            <Save size={17} />
                            Save Measurements
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-2 rounded-xl border border-cream bg-cream px-5 py-3 text-sm font-medium text-charcoal transition hover:bg-cream/70"
                        >
                            <RotateCcw size={17} />
                            Reset
                        </button>

                    </div>
                </form>
            </section>

            {/* Privacy Note */}
            <div className="rounded-xl border border-cream bg-white p-5">
                <p className="text-sm leading-6 text-charcoal/70">
                    <strong className="text-plum">
                        Privacy reminder:
                    </strong>{" "}
                    Your measurements are currently saved in this browser.
                    They are not yet synced to your customer account or
                    available on other devices.
                </p>
            </div>

        </div>
    );
}
