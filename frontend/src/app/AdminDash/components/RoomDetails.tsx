/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function RoomDetails({ roomId }: { roomId: string }) {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [room, setRoom] = useState<any>(null);

    const [newFeature, setNewFeature] = useState("");
    const [newFreeService, setNewFreeService] = useState("");
    const [newPaidService, setNewPaidService] = useState("");
    const [newRule, setNewRule] = useState("");
    const [newCancelRule, setNewCancelRule] = useState("");

    // Fetch room data
    const fetchRoom = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/room-details/${roomId}`);
            const json = await res.json();
            setRoom(json.data);
        } catch (err) {
            console.error("Error loading room:", err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchRoom();
    }, []);

    // Save Room
    const saveRoom = async () => {
        setSaving(true);

        try {
            await fetch(`${BASE_URL}/api/room-details/${roomId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(room),
            });
            alert("Room updated successfully!");
        } catch (err) {
            console.error("Error saving room:", err);
            alert("Failed to save changes");
        }

        setSaving(false);
    };

    // Upload images
    const handleUpload = async (e: any) => {
        const files = e.target.files;
        const fd = new FormData();

        Array.from(files).forEach((file: any) => fd.append("images", file));

        const res = await fetch(`${BASE_URL}/api/rooms/upload`, { method: "POST", body: fd });
        const json = await res.json();

        if (json.urls) {
            setRoom((prev: any) => ({ ...prev, photos: [...prev.photos, ...json.urls] }));
        }
    };

    if (loading) return <p className="text-center py-10">Loading...</p>;

    return (
        <div className="max-w-6xl mx-auto text-black">
            <h1 className="text-3xl font-bold text-[#8B3B0F] mb-6">Edit Room Details</h1>

            {/* ---------------------- GENERAL INFO ------------------------- */}
            <Section title="General Information">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Input label="Title" value={room.title}
                        onChange={(v: any) => setRoom({ ...room, title: v })} />

                    <Input label="Price (₹)" value={room.price}
                        onChange={(v:any) => setRoom({ ...room, price: Number(v) })} />

                    <Input label="Adults" value={room.adults}
                        onChange={(v:any) => setRoom({ ...room, adults: Number(v) })} />

                    <Input label="Room Size" value={room.size}
                        onChange={(v:any) => setRoom({ ...room, size: v })} />
                </div>

                <Textarea label="Short Description" value={room.description}
                    onChange={(v:any) => setRoom({ ...room, description: v })} />

                <Textarea label="Additional Description" value={room.Moredescription}
                    onChange={(v:any) => setRoom({ ...room, Moredescription: v })} />
            </Section>

            {/* ---------------------- PHOTOS ------------------------- */}
            <Section title="Room Photos">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {room.photos.map((url: string, i: number) => (
                        <div key={i} className="relative">
                            <img src={url} className="w-full h-32 object-cover rounded border" />
                            <button
                                className="absolute top-1 right-1 bg-red-600 text-white rounded-full px-2 py-1"
                                onClick={() =>
                                    setRoom({
                                        ...room,
                                        photos: room.photos.filter((_: any, idx: number) => idx !== i),
                                    })
                                }
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>

                <input type="file" multiple onChange={handleUpload} className="mt-3" />
            </Section>

            {/* ---------------------- FEATURES ------------------------- */}
            <ChipSection
                title="Key Features"
                list={room.features}
                newItem={newFeature}
                setNewItem={setNewFeature}
                onAdd={() =>
                    setRoom({ ...room, features: [...room.features, newFeature] })
                }
                onRemove={(i: number) =>
                    setRoom({ ...room, features: room.features.filter((_: any, idx: number) => idx !== i) })
                }
            />

            {/* ---------------------- FREE SERVICES ------------------------- */}
            <ChipSection
                title="Free Services"
                list={room.services.free}
                newItem={newFreeService}
                setNewItem={setNewFreeService}
                onAdd={() =>
                    setRoom({
                        ...room,
                        services: {
                            ...room.services,
                            free: [...room.services.free, newFreeService],
                        },
                    })
                }
                onRemove={(i:number) =>
                    setRoom({
                        ...room,
                        services: {
                            ...room.services,
                            free: room.services.free.filter((_: any, idx: number) => idx !== i),
                        },
                    })
                }
            />

            {/* ---------------------- PAID SERVICES ------------------------- */}
            <ChipSection
                title="Paid Services"
                list={room.services.paid}
                newItem={newPaidService}
                setNewItem={setNewPaidService}
                onAdd={() =>
                    setRoom({
                        ...room,
                        services: {
                            ...room.services,
                            paid: [...room.services.paid, newPaidService],
                        },
                    })
                }
                onRemove={(i:number) =>
                    setRoom({
                        ...room,
                        services: {
                            ...room.services,
                            paid: room.services.paid.filter((_: any, idx: number) => idx !== i),
                        },
                    })
                }
            />

            {/* ---------------------- GENERAL RULES ------------------------- */}
            <ChipSection
                title="Room Rules"
                list={room.rules.general}
                newItem={newRule}
                setNewItem={setNewRule}
                onAdd={() =>
                    setRoom({
                        ...room,
                        rules: {
                            ...room.rules,
                            general: [...room.rules.general, newRule],
                        },
                    })
                }
                onRemove={(i:number) =>
                    setRoom({
                        ...room,
                        rules: {
                            ...room.rules,
                            general: room.rules.general.filter((_: any, idx: number) => idx !== i),
                        },
                    })
                }
            />

            {/* ---------------------- CANCELLATION RULES ------------------------- */}
            <ChipSection
                title="Cancellation Rules"
                list={room.rules.cancellation}
                newItem={newCancelRule}
                setNewItem={setNewCancelRule}
                onAdd={() =>
                    setRoom({
                        ...room,
                        rules: {
                            ...room.rules,
                            cancellation: [...room.rules.cancellation, newCancelRule],
                        },
                    })
                }
                onRemove={(i:number) =>
                    setRoom({
                        ...room,
                        rules: {
                            ...room.rules,
                            cancellation: room.rules.cancellation.filter((_: any, idx: number) => idx !== i),
                        },
                    })
                }
            />

            {/* ---------------------- EXTRA OPTIONS ------------------------- */}
            <Section title="Extra Options">
                <Checkbox
                    label="Enable Extra Mattress"
                    checked={room.extraMattressEnabled}
                    onChange={(v:any) =>
                        setRoom({ ...room, extraMattressEnabled: v })
                    }
                />

                {room.extraMattressEnabled && (
                    <Input
                        label="Extra Mattress Price"
                        type="number"
                        value={room.extraMattressPrice}
                        onChange={(v:any) =>
                            setRoom({ ...room, extraMattressPrice: Number(v) })
                        }
                    />
                )}

                <Checkbox
                    label="Suite Extra Adult Charges"
                    checked={room.suiteExtra.enable}
                    onChange={(v:any) =>
                        setRoom({ ...room, suiteExtra: { ...room.suiteExtra, enable: v } })
                    }
                />

                {room.suiteExtra.enable && (
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="1 Extra Adult"
                            type="number"
                            value={room.suiteExtra.priceFor1}
                            onChange={(v:any) =>
                                setRoom({
                                    ...room,
                                    suiteExtra: { ...room.suiteExtra, priceFor1: Number(v) },
                                })
                            }
                        />

                        <Input label="2 Extra Adults"
                            type="number"
                            value={room.suiteExtra.priceFor2}
                            onChange={(v:any) =>
                                setRoom({
                                    ...room,
                                    suiteExtra: { ...room.suiteExtra, priceFor2: Number(v) },
                                })
                            }
                        />
                    </div>
                )}
            </Section>

            {/* SAVE BUTTON */}
            <button
                onClick={saveRoom}
                disabled={saving}
                className="w-full mt-10 py-3 bg-[#8B3B0F] text-white rounded-xl text-lg shadow-lg hover:bg-[#6c2e0b]"
            >
                {saving ? "Saving..." : "Save Changes"}
            </button>
        </div>
    );
}

/* ----------------------------------------------------
   REUSABLE UI COMPONENTS (CLEAN + CONSISTENT)
------------------------------------------------------ */

function Section({ title, children }: any) {
    return (
        <div className="bg-white p-6 rounded-xl shadow mb-8 border border-gray-100">
            <h2 className="text-xl font-bold text-[#8B3B0F] mb-4">{title}</h2>
            {children}
        </div>
    );
}

function Input({ label, value, onChange, type = "text" }: any) {
    return (
        <div>
            <label className="font-medium">{label}</label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-1 w-full border rounded-md p-2"
            />
        </div>
    );
}

function Textarea({ label, value, onChange }: any) {
    return (
        <div className="mt-4">
            <label className="font-medium">{label}</label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-1 w-full border rounded-md p-2 h-32"
            />
        </div>
    );
}

function Checkbox({ label, checked, onChange }: any) {
    return (
        <label className="flex items-center gap-3 my-2">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="w-5 h-5"
            />
            <span className="text-lg">{label}</span>
        </label>
    );
}

function ChipSection({ title, list, newItem, setNewItem, onAdd, onRemove }: any) {
    return (
        <Section title={title}>
            <div className="flex flex-wrap gap-2 mb-3">
                {list.map((item: string, i: number) => (
                    <span
                        key={i}
                        className="bg-[#f4ece5] border border-[#8B3B0F]/30 px-3 py-1 rounded-full flex items-center gap-2"
                    >
                        {item}
                        <button
                            className="text-red-600"
                            onClick={() => onRemove(i)}
                        >
                            ✕
                        </button>
                    </span>
                ))}
            </div>

            <div className="flex gap-3">
                <input
                    className="border p-2 rounded w-full"
                    placeholder={`Add new ${title.slice(0, -1)}`}
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                />
                <button
                    onClick={() => {
                        if (!newItem.trim()) return;
                        onAdd();
                        setNewItem("");
                    }}
                    className="px-4 py-2 bg-[#8B3B0F] text-white rounded-lg"
                >
                    Add
                </button>
            </div>
        </Section>
    );
}
