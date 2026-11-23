
"use client";

import { useEffect, useState } from "react"; import {
    MapPin,
    Plus,
    Pencil,
    Trash2,
    Star,
    X,
    Save,
} from "lucide-react";

const emptyAddress = {
    fullName: "",
    phone: "",
    state: "",
    city: "",
    street: "",
    directions: "",
};

export default function AddressesPage() {
    const [addresses, setAddresses] = useState([]);
    const [form, setForm] = useState(emptyAddress);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    useEffect(() => {
        const savedAddresses = localStorage.getItem("iqma_addresses");

        if (savedAddresses) {
            try {
                setAddresses(JSON.parse(savedAddresses));
            } catch (error) {
                console.error("Failed to load addresses:", error);
            }
        }

        setIsLoaded(true);
    }, []);

    function saveAddresses(updatedAddresses) {
        setAddresses(updatedAddresses);

        localStorage.setItem(
            "iqma_addresses",
            JSON.stringify(updatedAddresses)
        );
    }

    function handleSubmit(event) {
        event.preventDefault();

        let updatedAddresses;

        if (editingId) {
            updatedAddresses = addresses.map((address) =>
                address.id === editingId
                    ? { ...address, ...form }
                    : address
            );
        } else {
            const newAddress = {
                ...form,
                id: crypto.randomUUID(),
                isDefault: addresses.length === 0,
            };

            updatedAddresses = [...addresses, newAddress];
        }

        saveAddresses(updatedAddresses);
        closeForm();
    }

    function closeForm() {
        setForm(emptyAddress);
        setEditingId(null);
        setShowForm(false);
    }

    function handleEdit(address) {
        setForm({
            fullName: address.fullName,
            phone: address.phone,
            state: address.state,
            city: address.city,
            street: address.street,
            directions: address.directions,
        });

        setEditingId(address.id);
        setShowForm(true);
    }

    function handleDelete(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this address?"
        );

        if (!confirmed) return;

        let updatedAddresses = addresses.filter(
            (address) => address.id !== id
        );

        if (
            !updatedAddresses.some((address) => address.isDefault) &&
            updatedAddresses.length > 0
        ) {
            updatedAddresses = updatedAddresses.map((address, index) => ({
                ...address,
                isDefault: index === 0,
            }));
        }

        saveAddresses(updatedAddresses);
    }

    function handleSetDefault(id) {
        const updatedAddresses = addresses.map((address) => ({
            ...address,
            isDefault: address.id === id,
        }));

        saveAddresses(updatedAddresses);
    }

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
                        <MapPin size={23} />
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-plum">
                            Saved Addresses
                        </h2>

                        <p className="mt-1 text-sm text-charcoal/60">
                            Manage your delivery addresses.
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-plum px-5 py-3 text-sm font-medium text-white transition hover:bg-mauve"
                >
                    <Plus size={18} />
                    Add Address
                </button>
            </div>

            {/* Address Form */}
            {showForm && (
                <section className="rounded-2xl border border-cream bg-white p-6 sm:p-8">
                    <div className="mb-6 flex items-center justify-between border-b border-cream pb-5">
                        <h3 className="font-semibold text-plum">
                            {editingId ? "Edit Address" : "Add New Address"}
                        </h3>

                        <button
                            type="button"
                            onClick={closeForm}
                            className="text-charcoal/60 hover:text-plum"
                            aria-label="Close form"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">

                            {[
                                { name: "fullName", label: "Full Name" },
                                { name: "phone", label: "Phone Number" },
                                { name: "state", label: "State" },
                                { name: "city", label: "City / Town" },
                            ].map((field) => (
                                <div key={field.name}>
                                    <label
                                        htmlFor={field.name}
                                        className="mb-2 block text-sm font-medium text-charcoal"
                                    >
                                        {field.label}
                                    </label>

                                    <input
                                        id={field.name}
                                        name={field.name}
                                        value={form[field.name]}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-xl border border-cream bg-background px-4 py-3 text-sm outline-none transition focus:border-plum"
                                    />
                                </div>
                            ))}

                        </div>

                        <div>
                            <label
                                htmlFor="street"
                                className="mb-2 block text-sm font-medium text-charcoal"
                            >
                                Street Address
                            </label>

                            <input
                                id="street"
                                name="street"
                                value={form.street}
                                onChange={handleChange}
                                placeholder="House number, street name..."
                                required
                                className="w-full rounded-xl border border-cream bg-background px-4 py-3 text-sm outline-none transition focus:border-plum"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="directions"
                                className="mb-2 block text-sm font-medium text-charcoal"
                            >
                                Additional Directions (Optional)
                            </label>

                            <textarea
                                id="directions"
                                name="directions"
                                value={form.directions}
                                onChange={handleChange}
                                rows={3}
                                placeholder="Nearby landmarks or delivery instructions..."
                                className="w-full resize-none rounded-xl border border-cream bg-background px-4 py-3 text-sm outline-none transition focus:border-plum"
                            />
                        </div>

                        <div className="flex flex-wrap justify-end gap-3 border-t border-cream pt-5">
                            <button
                                type="button"
                                onClick={closeForm}
                                className="rounded-xl border border-cream px-5 py-3 text-sm text-charcoal transition hover:bg-cream/50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-xl bg-plum px-6 py-3 text-sm font-medium text-white transition hover:bg-mauve"
                            >
                                <Save size={17} />
                                {editingId ? "Update Address" : "Save Address"}
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {/* Address List */}
            <section className="space-y-4">
                {addresses.length === 0 ? (
                    <div className="rounded-2xl border border-cream bg-white px-5 py-12 text-center">
                        <MapPin size={34} className="mx-auto text-mauve" />

                        <h3 className="mt-4 font-semibold text-plum">
                            No saved addresses
                        </h3>

                        <p className="mt-2 text-sm text-charcoal/60">
                            Add a delivery address to make your future orders easier.
                        </p>
                    </div>
                ) : (
                    addresses.map((address) => (
                        <article
                            key={address.id}
                            className="rounded-2xl border border-cream bg-white p-6"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold text-plum">
                                            {address.fullName}
                                        </h3>

                                        {address.isDefault && (
                                            <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-plum">
                                                Default Address
                                            </span>
                                        )}
                                    </div>

                                    <p className="mt-3 text-sm text-charcoal/70">
                                        {address.phone}
                                    </p>

                                    <p className="mt-2 text-sm leading-6 text-charcoal/70">
                                        {address.street}, {address.city}, {address.state}, Nigeria
                                    </p>

                                    {address.directions && (
                                        <p className="mt-2 text-sm text-charcoal/60">
                                            Directions: {address.directions}
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleEdit(address)}
                                        aria-label="Edit address"
                                        className="rounded-lg border border-cream p-2 text-plum transition hover:bg-cream/50"
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        onClick={() => handleDelete(address.id)}
                                        aria-label="Delete address"
                                        className="rounded-lg border border-cream p-2 text-red-600 transition hover:bg-red-50"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>

                            {!address.isDefault && (
                                <button
                                    onClick={() => handleSetDefault(address.id)}
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-mauve transition hover:text-plum"
                                >
                                    <Star size={16} />
                                    Set as default
                                </button>
                            )}
                        </article>
                    ))
                )}
            </section>
        </div>
    );
}
