"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, FileUp, Loader2, PlusCircle, Upload } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Category } from "@/lib/types";
import { uploadImageToImgBB } from "@/lib/utils";

export default function SellerAddProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [previewImagesText, setPreviewImagesText] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [fileType, setFileType] = useState("ZIP");
  const [fileSize, setFileSize] = useState("");
  const [fileKey, setFileKey] = useState("");
  const [fileName, setFileName] = useState("");
  const [version, setVersion] = useState("1.0.0");

  const [uploadingAsset, setUploadingAsset] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    apiFetch<{ data: Category[] }>("/api/categories")
      .then((res) => {
        setCategories(res.data || []);
        if (res.data?.[0]) setCategory(res.data[0].name);
      })
      .catch(() => {});
  }, []);

  const handleAssetUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAsset(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await apiFetch<{
        data: { fileKey: string; fileName: string; fileSize: string; fileType: string };
      }>("/api/products/upload-asset", {
        method: "POST",
        auth: true,
        body: formData,
      });
      setFileKey(res.data.fileKey);
      setFileName(res.data.fileName);
      setFileSize(res.data.fileSize);
      setFileType(res.data.fileType);
      toast.success(`Uploaded "${res.data.fileName}" to private storage!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "File upload failed");
    } finally {
      setUploadingAsset(false);
    }
  };

  const handleThumbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingThumb(true);
    try {
      const url = await uploadImageToImgBB(file);
      setThumbnail(url);
      toast.success("Thumbnail uploaded!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Thumbnail upload failed");
    } finally {
      setUploadingThumb(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileSize.trim()) {
      toast.error("Please upload a digital product file or specify the file size.");
      return;
    }

    setSubmitting(true);
    try {
      const previewImages = previewImagesText
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.startsWith("http"));
      const tags = tagsText
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      await apiFetch("/api/products", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          name,
          category,
          shortDescription,
          fullDescription,
          thumbnail,
          previewImages,
          price: Number(price),
          discountPrice: discountPrice ? Number(discountPrice) : null,
          tags,
          fileType,
          fileSize,
          fileKey: fileKey || undefined,
          fileName: fileName || undefined,
          version,
        }),
      });

      toast.success("Product submitted! It is now Pending Admin approval.");
      router.push("/dashboard/seller/products");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div>
          <h2 className="font-heading text-xl font-bold text-zinc-950">
            Submit a New Digital Product
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            All new products are saved with <strong>Pending</strong> status until reviewed by an
            Admin. Digital files are stored privately.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Product Name *
            </label>
            <input
              type="text"
              required
              minLength={3}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Horizon SaaS Next.js Kit"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Category *
            </label>
            <select
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat._id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
            Short Description *
          </label>
          <input
            type="text"
            required
            minLength={10}
            maxLength={240}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="One concise sentence highlighting what buyers get..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
            Full Description *
          </label>
          <textarea
            rows={5}
            required
            minLength={30}
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
            placeholder="Describe included files, software compatibility, features, and licensing..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Thumbnail & Previews */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Thumbnail Image URL *
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                required
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                placeholder="https://..."
                className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-50">
                {uploadingThumb ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                <input type="file" accept="image/*" onChange={handleThumbUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Preview Image URLs (Comma-separated)
            </label>
            <input
              type="text"
              value={previewImagesText}
              onChange={(e) => setPreviewImagesText(e.target.value)}
              placeholder="https://img1.jpg, https://img2.jpg"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Regular Price (USD) *
            </label>
            <input
              type="number"
              step="0.01"
              min="1"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="49"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Discount Price (Optional)
            </label>
            <input
              type="number"
              step="0.01"
              min="1"
              value={discountPrice}
              onChange={(e) => setDiscountPrice(e.target.value)}
              placeholder="39"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Version
            </label>
            <input
              type="text"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              placeholder="1.0.0"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Private Digital Asset Upload */}
        <div className="rounded-2xl border border-dashed border-indigo-300 bg-indigo-50/40 p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-zinc-900">Private Digital Product File</p>
              <p className="text-xs text-zinc-500">
                Upload .zip, .pdf, .fig, .sketch, .psd, .pptx, .svg (max 50MB). Stored privately.
              </p>
              {fileKey && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Stored privately: {fileName} ({fileSize})
                </p>
              )}
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-600">
              {uploadingAsset ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileUp className="h-4 w-4" />
              )}
              <span>{uploadingAsset ? "Uploading..." : "Upload Digital File"}</span>
              <input type="file" onChange={handleAssetUpload} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              File Type *
            </label>
            <input
              type="text"
              required
              value={fileType}
              onChange={(e) => setFileType(e.target.value.toUpperCase())}
              placeholder="ZIP, FIG, PDF..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm uppercase focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              File Size *
            </label>
            <input
              type="text"
              required
              value={fileSize}
              onChange={(e) => setFileSize(e.target.value)}
              placeholder="e.g. 24.5 MB"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
              Tags (Comma-separated)
            </label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="nextjs, tailwind, saas"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlusCircle className="h-4 w-4" />}
          <span>Submit Product for Approval</span>
        </button>
      </form>
    </div>
  );
}
