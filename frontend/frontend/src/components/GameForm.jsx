import { useEffect, useRef, useState } from "react";
import { FaImage, FaTrash } from "react-icons/fa";
import Button from "./ui/Button";

export default function GameForm({
    onSubmit,
    initialData = null,
}) {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
    const fileInputRef = useRef(null);

    const [form, setForm] = useState({
        title: initialData?.title || "",
        description: initialData?.description || "",
    });
    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(
        initialData?.image_url ? `${apiUrl}${initialData.image_url}` : ""
    );
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        return () => {
            if (preview && preview.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function handleImageChange(e) {
        const file = e.target.files?.[0];
        setError("");

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            setError("Only JPG, PNG, and WEBP images are allowed.");
            e.target.value = "";
            return;
        }

        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            setError("Image size must not exceed 5 MB.");
            e.target.value = "";
            return;
        }

        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    }

    function removeImage() {
        setImageFile(null);
        setPreview(initialData?.image_url ? `${apiUrl}${initialData.image_url}` : "");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
        setError("");
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!form.title.trim()) {
            setError("Game title is required.");
            return;
        }

        if (!form.description.trim()) {
            setError("Game description is required.");
            return;
        }

        try {
            setSubmitting(true);
            await onSubmit({
                title: form.title.trim(),
                description: form.description.trim(),
                image: imageFile,
            });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to save game.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
                <div className="rounded-[8px] border border-[#FF5A5F]/60 bg-[#FF5A5F]/15 px-4 py-3 text-[14px] text-[#FFFFFF]">
                    {error}
                </div>
            )}

            <div>
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
                    Game Name
                </label>
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Example: Celeste"
                    className="input"
                    maxLength={100}
                    disabled={submitting}
                    required
                />
            </div>

            <div>
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
                    Description
                </label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe the game..."
                    className="input min-h-[110px] resize-none"
                    maxLength={1000}
                    disabled={submitting}
                    required
                />
                <div className="text-right text-[12px] text-[#A1A1AA] mt-1">
                    {form.description.length}/1000
                </div>
            </div>

            <div>
                <label className="block mb-1.5 text-[14px] font-medium text-[#FFFFFF]">
                    Game Cover Image
                </label>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                    disabled={submitting}
                />

                {preview ? (
                    <div className="relative overflow-hidden rounded-[8px] border border-[#374151] bg-[#101014]">
                        <img
                            src={preview}
                            alt="Game preview"
                            className="w-full h-44 object-cover"
                        />

                        <div className="p-3 bg-[#101014] border-t border-[#374151] flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <p className="text-[13px] font-medium text-[#FFFFFF] truncate">
                                    {imageFile ? imageFile.name : "Current game image"}
                                </p>
                                {imageFile && (
                                    <p className="text-[12px] text-[#A1A1AA]">
                                        {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="surface"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={submitting}
                                >
                                    Change
                                </Button>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="danger"
                                    onClick={removeImage}
                                    disabled={submitting}
                                >
                                    <FaTrash className="text-xs" />
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={submitting}
                        className="w-full rounded-[8px] border border-dashed border-[#374151] bg-[#101014] px-6 py-8 text-center transition-colors hover:border-[#33BFFF] cursor-pointer"
                    >
                        <div className="flex flex-col items-center">
                            <div className="w-10 h-10 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center text-base text-[#33BFFF] mb-2.5">
                                <FaImage />
                            </div>
                            <p className="text-[#FFFFFF] text-[14px] font-medium">
                                Choose an image
                            </p>
                            <p className="text-[12px] text-[#A1A1AA] mt-1">
                                JPG, PNG, or WEBP • Maximum 5 MB
                            </p>
                        </div>
                    </button>
                )}
            </div>

            <div className="pt-2">
                <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="w-full"
                >
                    {submitting
                        ? "Saving..."
                        : initialData?.game_id
                            ? "Update Game"
                            : "Create Game"}
                </Button>
            </div>
        </form>
    );
}
