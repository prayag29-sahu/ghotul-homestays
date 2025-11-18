/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import PopupMessage from "./PopupMessage";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function RoomEditor({ roomId }: { roomId: string }) {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [room, setRoom] = useState<any>(null);
    const [newFeature, setNewFeature] = useState("");
    const [newFreeService, setNewFreeService] = useState("");
    const [newPaidService, setNewPaidService] = useState("");
    const [newRule, setNewRule] = useState("");
    const [popup, setPopup] = useState<{ msg: string; type: "success" | "error" } | null>(null);

    useEffect(() => {
        fetchRoom();
    }, []);

    const fetchRoom = async () => {
        try {
            const res = await axios.get(`${baseUrl}/api/room-details/${roomId}`);
            setRoom(res.data.data);
        } catch (err) {
            console.error("FETCH ROOM FAILED:", err);
        } finally {
            setLoading(false);
        }
    };

    const updateRoom = async () => {
        setSaving(true);
        try {
            await axios.patch(`${baseUrl}/api/room-details/${roomId}`, room);
            setPopup({ msg: "Room updated successfully!", type: "success" });
        } catch (err) {
            console.error(err);
            setPopup({ msg: "Failed to update room", type: "error" });
        }
        setSaving(false);
    };

    const uploadImages = async (e: any) => {
        const files = e.target.files;
        const formData = new FormData();

        Array.from(files).forEach((file: any) => {
            formData.append("images", file);
        });

        const res = await fetch(`${baseUrl}/api/rooms/upload`, {
            method: "POST",
            body: formData,
        });

        const json = await res.json();
        if (json.urls?.length) {
            setRoom((prev: any) => ({
                ...prev,
                photos: [...prev.photos, ...json.urls],
            }));
        }
    };

    if (loading) return <p className="text-center py-10">Loading...</p>;

    return (
        <div className="max-w-5xl text-black mx-auto px-4 py-10">

            {/* PAGE TITLE */}
            <h1 className="text-3xl font-bold text-[#8B3B0F] mb-6">
                Edit Room Details
            </h1>

            {/* GENERAL INFO */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">General Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                        { label: "Title", key: "title" },
                        { label: "Price (₹)", key: "price" },
                        { label: "Adults", key: "adults" },
                        { label: "Size", key: "size" },
                    ].map((item) => (
                        <div key={item.key}>
                            <label className="font-medium">{item.label}</label>
                            <input
                                type="text"
                                value={room[item.key]}
                                onChange={(e) =>
                                    setRoom({ ...room, [item.key]: e.target.value })
                                }
                                className="mt-1 w-full border rounded-md p-2"
                            />
                        </div>
                    ))}
                </div>

                {/* Description */}
                <div className="mt-4">
                    <label className="font-medium">Description-1</label>
                    <textarea
                        value={room.description}
                        onChange={(e) =>
                            setRoom({ ...room, description: e.target.value })
                        }
                        className="mt-1 w-full border rounded-md p-2 h-32"
                    />
                </div>
                {/* MoreDescription */}
                <div className="mt-4">
                    <label className="font-medium">Description-2</label>
                    <textarea
                        value={room.Moredescription}
                        onChange={(e) =>
                            setRoom({ ...room, description: e.target.value })
                        }
                        className="mt-1 w-full border rounded-md p-2 h-32"
                    />
                </div>
            </div>

            {/* PHOTOS */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Room Photos</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {room.photos.map((url: string, i: number) => (
                        <div key={i} className="relative">
                            <img
                                src={url}
                                className="rounded-lg object-cover w-full h-32 border"
                            />
                            <button
                                onClick={() =>
                                    setRoom({
                                        ...room,
                                        photos: room.photos.filter((_: any, idx: number) => idx !== i),
                                    })
                                }
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-7 h-7 text-sm"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>

                <input
                    type="file"
                    multiple
                    onChange={uploadImages}
                    className="mt-4"
                />
            </div>

            {/* FEATURES */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Key Features</h2>

                <div className="flex flex-wrap gap-2">
                    {room.features.map((f: string, i: number) => (
                        <span
                            key={i}
                            className="bg-brown-100 px-3 py-1 rounded-full border flex items-center gap-2"
                        >
                            {f}
                            <button
                                className="text-red-600"
                                onClick={() =>
                                    setRoom({
                                        ...room,
                                        features: room.features.filter(
                                            (_: any, idx: number) => idx !== i
                                        ),
                                    })
                                }
                            >
                                ✕
                            </button>
                        </span>
                    ))}
                </div>

                <div className="flex gap-3 mt-3">
                    <input
                        type="text"
                        placeholder="Add new feature"
                        className="border p-2 rounded-md w-full"
                        value={newFeature}
                        onChange={(e) => setNewFeature(e.target.value)}
                    />
                    <button
                        onClick={() => {
                            if (!newFeature.trim()) return;
                            setRoom({
                                ...room,
                                features: [...room.features, newFeature],
                            });
                            setNewFeature("");
                        }}
                        className="px-4 py-2 bg-[#8B3B0F] text-white rounded-md"
                    >
                        Add
                    </button>
                </div>
            </div>

            {/* SERVICES */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* FREE SERVICES */}
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Free Services</h2>

                    <ul className="mb-4 flex flex-col gap-2">
                        {room.services.free.map((s: string, i: number) => (
                            <li key={i} className="flex justify-between items-center">
                                {s}
                                <button
                                    className="text-red-500"
                                    onClick={() =>
                                        setRoom({
                                            ...room,
                                            services: {
                                                ...room.services,
                                                free: room.services.free.filter(
                                                    (_: any, idx: number) => idx !== i
                                                ),
                                            },
                                        })
                                    }
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-3">
                        <input
                            type="text"
                            placeholder="Add Free Service"
                            className="border p-2 rounded-md w-full"
                            value={newFreeService}
                            onChange={(e) => setNewFreeService(e.target.value)}
                        />
                        <button
                            onClick={() => {
                                if (!newFreeService.trim()) return;
                                setRoom({
                                    ...room,
                                    services: {
                                        ...room.services,
                                        free: [...room.services.free, newFreeService],
                                    },
                                });
                                setNewFreeService("");
                            }}
                            className="px-4 py-2 bg-[#8B3B0F] text-white rounded-md"
                        >
                            Add
                        </button>
                    </div>
                </div>

                {/* PAID SERVICES */}
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Paid Services</h2>

                    <ul className="mb-4 flex flex-col gap-2">
                        {room.services.paid.map((s: string, i: number) => (
                            <li key={i} className="flex justify-between items-center">
                                {s}
                                <button
                                    className="text-red-500"
                                    onClick={() =>
                                        setRoom({
                                            ...room,
                                            services: {
                                                ...room.services,
                                                paid: room.services.paid.filter(
                                                    (_: any, idx: number) => idx !== i
                                                ),
                                            },
                                        })
                                    }
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-3">
                        <input
                            type="text"
                            placeholder="Add Paid Service"
                            className="border p-2 rounded-md w-full"
                            value={newPaidService}
                            onChange={(e) => setNewPaidService(e.target.value)}
                        />
                        <button
                            onClick={() => {
                                if (!newPaidService.trim()) return;
                                setRoom({
                                    ...room,
                                    services: {
                                        ...room.services,
                                        paid: [...room.services.paid, newPaidService],
                                    },
                                });
                                setNewPaidService("");
                            }}
                            className="px-4 py-2 bg-[#8B3B0F] text-white rounded-md"
                        >
                            Add
                        </button>
                    </div>
                </div>
            </div>

            {/* RULES */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Room Rules</h2>

                <ul className="mb-4 flex flex-col gap-2">
                    {room.rules.general.map((r: string, i: number) => (
                        <li key={i} className="flex justify-between items-center">
                            {r}
                            <button
                                className="text-red-500"
                                onClick={() =>
                                    setRoom({
                                        ...room,
                                        rules: {
                                            ...room.rules,
                                            general: room.rules.general.filter(
                                                (_: any, idx: number) => idx !== i
                                            ),
                                        },
                                    })
                                }
                            >
                                ✕
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder="Add Rule"
                        className="border p-2 rounded-md w-full"
                        value={newRule}
                        onChange={(e) => setNewRule(e.target.value)}
                    />
                    <button
                        onClick={() => {
                            if (!newRule.trim()) return;
                            setRoom({
                                ...room,
                                rules: {
                                    ...room.rules,
                                    general: [...room.rules.general, newRule],
                                },
                            });
                            setNewRule("");
                        }}
                        className="px-4 py-2 bg-[#8B3B0F] text-white rounded-md"
                    >
                        Add
                    </button>
                </div>
            </div>


            {/* Cancellation  */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Cancellation  Rules</h2>

                <ul className="mb-4 flex flex-col gap-2">
                    {room.rules.cancellation.map((r: string, i: number) => (
                        <li key={i} className="flex justify-between items-center">
                            {r}
                            <button
                                className="text-red-500"
                                onClick={() =>
                                    setRoom({
                                        ...room,
                                        rules: {
                                            ...room.rules,
                                            general: room.rules.cancellation.filter(
                                                (_: any, idx: number) => idx !== i
                                            ),
                                        },
                                    })
                                }
                            >
                                ✕
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder="Add Rule"
                        className="border p-2 rounded-md w-full"
                        value={newRule}
                        onChange={(e) => setNewRule(e.target.value)}
                    />
                    <button
                        onClick={() => {
                            if (!newRule.trim()) return;
                            setRoom({
                                ...room,
                                rules: {
                                    ...room.rules,
                                    general: [...room.rules.cancellation, newRule],
                                },
                            });
                            setNewRule("");
                        }}
                        className="px-4 py-2 bg-[#8B3B0F] text-white rounded-md"
                    >
                        Add
                    </button>
                </div>
            </div>

            {/* EXTRA SETTINGS */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Extra Options</h2>

                {/* Mattress Toggle */}
                <div className="flex items-center gap-3 mb-4">
                    <input
                        type="checkbox"
                        checked={room.extraMattressEnabled}
                        onChange={(e) =>
                            setRoom({
                                ...room,
                                extraMattressEnabled: e.target.checked,
                            })
                        }
                        className="w-5 h-5"
                    />
                    <label className="font-medium text-lg">Enable Extra Mattress</label>
                </div>

                {room.extraMattressEnabled && (
                    <div className="mt-2">
                        <label className="font-medium">Extra Mattress Price</label>
                        <input
                            type="number"
                            className="border w-full mt-1 p-2 rounded-md"
                            value={room.extraMattressPrice}
                            onChange={(e) =>
                                setRoom({
                                    ...room,
                                    extraMattressPrice: Number(e.target.value),
                                })
                            }
                        />
                    </div>
                )}

                {/* Suite Extras */}
                <div className="mt-6">
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            className="w-5 h-5"
                            checked={room.suiteExtra.enable}
                            onChange={(e) =>
                                setRoom({
                                    ...room,
                                    suiteExtra: {
                                        ...room.suiteExtra,
                                        enable: e.target.checked,
                                    },
                                })
                            }
                        />
                        <label className="font-medium text-lg">Enable Suite Extra Adults</label>
                    </div>

                    {room.suiteExtra.enable && (
                        <div className="grid grid-cols-2 gap-5 mt-4">
                            <div>
                                <label>1 Extra Adult Price</label>
                                <input
                                    type="number"
                                    className="border p-2 rounded-md w-full mt-1"
                                    value={room.suiteExtra.priceFor1}
                                    onChange={(e) =>
                                        setRoom({
                                            ...room,
                                            suiteExtra: {
                                                ...room.suiteExtra,
                                                priceFor1: Number(e.target.value),
                                            },
                                        })
                                    }
                                />
                            </div>
                            <div>
                                <label>2 Extra Adults Price</label>
                                <input
                                    type="number"
                                    className="border p-2 rounded-md w-full mt-1"
                                    value={room.suiteExtra.priceFor2}
                                    onChange={(e) =>
                                        setRoom({
                                            ...room,
                                            suiteExtra: {
                                                ...room.suiteExtra,
                                                priceFor2: Number(e.target.value),
                                            },
                                        })
                                    }
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* SAVE BUTTON */}

            {popup && (
                <><PopupMessage
                    message={popup.msg}
                    type={popup.type}
                    onClose={() => setPopup(null)} />
                    <button
                        onClick={updateRoom}
                        disabled={saving}
                        className="w-full py-3 bg-[#8B3B0F] text-white text-lg rounded-xl shadow-md hover:bg-[#72300c] transition"
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </>
            )}

        </div>
    );
}
