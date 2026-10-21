import { useEffect, useRef, useState } from "react";

import Button from "./ui/Button";

export default function GameForm({
    onSubmit,
    initialData = null,
}) {

    const fileInputRef = useRef(null);

    const [form, setForm] = useState({
        title: "",
        description: "",
    });

    const [imageFile, setImageFile] = useState(null);

    const [preview, setPreview] = useState("");

    const [error, setError] = useState("");

    const [submitting, setSubmitting] = useState(false);

    // =========================
    // INITIAL DATA
    // =========================

    useEffect(() => {

        if (initialData) {

            setForm({
                title: initialData.title || "",
                description:
                    initialData.description || "",
            });

            /*
             * Game lama mungkin sudah mempunyai
             * image_url dari backend.
             */

            if (initialData.image_url) {

                setPreview(
                    `${import.meta.env.VITE_API_URL || "http://localhost:3000"}${initialData.image_url}`
                );

            } else {

                setPreview("");

            }

        } else {

            setForm({
                title: "",
                description: "",
            });

            setImageFile(null);
            setPreview("");

        }

        setError("");

    }, [initialData]);

    // =========================
    // CLEANUP PREVIEW
    // =========================

    useEffect(() => {

        return () => {

            if (
                preview &&
                preview.startsWith("blob:")
            ) {

                URL.revokeObjectURL(preview);

            }

        };

    }, [preview]);

    // =========================
    // INPUT CHANGE
    // =========================

    function handleChange(e) {

        const {
            name,
            value,
        } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    }

    // =========================
    // IMAGE CHANGE
    // =========================

    function handleImageChange(e) {

        const file =
            e.target.files?.[0];

        setError("");

        if (!file) {

            return;

        }

        // =========================
        // TYPE VALIDATION
        // =========================

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (
            !allowedTypes.includes(
                file.type
            )
        ) {

            setError(
                "Only JPG, PNG, and WEBP images are allowed."
            );

            e.target.value = "";

            return;

        }

        // =========================
        // SIZE VALIDATION
        // =========================

        const maxSize =
            5 * 1024 * 1024;

        if (file.size > maxSize) {

            setError(
                "Image size must not exceed 5 MB."
            );

            e.target.value = "";

            return;

        }

        // =========================
        // SET FILE
        // =========================

        setImageFile(file);

        // =========================
        // PREVIEW
        // =========================

        const objectUrl =
            URL.createObjectURL(file);

        setPreview(objectUrl);

    }

    // =========================
    // REMOVE IMAGE
    // =========================

    function removeImage() {

        setImageFile(null);

        setPreview(
            initialData?.image_url
                ? `${import.meta.env.VITE_API_URL || "http://localhost:3000"}${initialData.image_url}`
                : ""
        );

        if (fileInputRef.current) {

            fileInputRef.current.value = "";

        }

        setError("");

    }

    // =========================
    // SUBMIT
    // =========================

    async function handleSubmit(e) {

        e.preventDefault();

        setError("");

        // =========================
        // BASIC VALIDATION
        // =========================

        if (!form.title.trim()) {

            setError(
                "Game title is required."
            );

            return;

        }

        if (!form.description.trim()) {

            setError(
                "Game description is required."
            );

            return;

        }

        try {

            setSubmitting(true);

            await onSubmit({

                title: form.title.trim(),

                description:
                    form.description.trim(),

                image: imageFile,

            });

        } catch (err) {

            console.error(err);

        } finally {

            setSubmitting(false);

        }

    }

    // =========================
    // OPEN FILE PICKER
    // =========================

    function openFilePicker() {

        fileInputRef.current?.click();

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >

            {/* =========================
                ERROR
            ========================= */}

            {error && (

                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">

                    {error}

                </div>

            )}

            {/* =========================
                TITLE
            ========================= */}

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Game Name

                </label>

                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Example: Minecraft"
                    className="input w-full"
                    maxLength={100}
                    disabled={submitting}
                    required
                />

            </div>

            {/* =========================
                DESCRIPTION
            ========================= */}

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Description

                </label>

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe the game..."
                    className="input w-full min-h-[140px] resize-none"
                    maxLength={1000}
                    disabled={submitting}
                    required
                />

                <div className="text-right text-xs text-slate-500 mt-2">

                    {form.description.length}/1000

                </div>

            </div>

            {/* =========================
                IMAGE
            ========================= */}

            <div>

                <label className="block mb-2 text-sm font-semibold text-slate-300">

                    Game Image

                </label>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                    disabled={submitting}
                />

                {/* =========================
                    IMAGE PREVIEW
                ========================= */}

                {preview ? (

                    <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-[#1e1f22]">

                        <img
                            src={preview}
                            alt="Game preview"
                            className="w-full h-56 object-cover"
                        />

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 pt-12">

                            <div className="flex items-end justify-between gap-4">

                                <div className="min-w-0">

                                    <p className="text-sm font-semibold text-white truncate">

                                        {imageFile
                                            ? imageFile.name
                                            : "Current game image"}

                                    </p>

                                    {imageFile && (

                                        <p className="text-xs text-slate-400 mt-1">

                                            {(
                                                imageFile.size /
                                                1024 /
                                                1024
                                            ).toFixed(2)}{" "}
                                            MB

                                        </p>

                                    )}

                                </div>

                                <button
                                    type="button"
                                    onClick={removeImage}
                                    disabled={submitting}
                                    className="shrink-0 rounded-lg bg-red-500/20 border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/30 transition"
                                >

                                    Remove

                                </button>

                            </div>

                        </div>

                    </div>

                ) : (

                    /* =========================
                       UPLOAD AREA
                    ========================= */

                    <button
                        type="button"
                        onClick={openFilePicker}
                        disabled={submitting}
                        className="w-full rounded-2xl border-2 border-dashed border-slate-700 bg-[#1e1f22]/70 px-6 py-12 text-center transition hover:border-[#5865F2] hover:bg-[#5865F2]/5 group"
                    >

                        <div className="flex flex-col items-center">

                            <div className="w-16 h-16 rounded-2xl bg-[#5865F2]/10 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">

                                🖼️

                            </div>

                            <p className="text-white font-semibold">

                                Choose an image

                            </p>

                            <p className="text-sm text-slate-400 mt-2">

                                Click to browse files from your computer

                            </p>

                            <p className="text-xs text-slate-500 mt-3">

                                JPG, PNG, or WEBP • Maximum 5 MB

                            </p>

                        </div>

                    </button>

                )}

                {/* =========================
                    CHANGE IMAGE BUTTON
                ========================= */}

                {preview && (

                    <button
                        type="button"
                        onClick={openFilePicker}
                        disabled={submitting}
                        className="mt-3 w-full rounded-xl border border-slate-700 bg-[#313338] py-3 text-sm font-semibold text-slate-300 hover:bg-[#3b3d44] hover:text-white transition"
                    >

                        Change Image

                    </button>

                )}

            </div>

            {/* =========================
                SUBMIT
            ========================= */}

            <div className="pt-2">

                <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 text-base"
                >

                    {submitting
                        ? "Saving..."
                        : initialData
                            ? "Update Game"
                            : "Create Game"}

                </Button>

            </div>

        </form>

    );

}