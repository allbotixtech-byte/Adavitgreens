"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Upload, X, Image as ImageIcon } from "lucide-react";
import { getAdminGallery, uploadGalleryImage, deleteGalleryImage } from "@/lib/adminApi";
import {
  PageHeader, StatChips, SkeletonBlock, EmptyState, labelClass, fileInputClass, pillPrimary, iconBtn,
} from "@/components/admin/AdminUI";

const categories = ["Facility", "Operations", "Team", "Sustainability"];

export default function AdminGalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadForm, setUploadForm] = useState({ title: "", category: "Facility", description: "" });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const fetchImages = async () => {
    try {
      const data = await getAdminGallery();
      setImages(data.images || []);
    } catch {} finally { setLoading(false); }
  };

  // Initial load: loading already starts true, so only the async result sets state.
  useEffect(() => {
    getAdminGallery()
      .then((data) => setImages(data.images || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      fd.append("title", uploadForm.title);
      fd.append("category", uploadForm.category);
      fd.append("description", uploadForm.description);
      await uploadGalleryImage(fd);
      setShowUpload(false);
      setFile(null);
      setUploadForm({ title: "", category: "Facility", description: "" });
      fetchImages();
    } catch {} finally { setUploading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this image?")) return;
    try {
      await deleteGalleryImage(id);
      setImages(images.filter((i) => i.id !== id));
    } catch {}
  };

  const uploadButton = (label) => (
    <button onClick={() => setShowUpload(true)} className={pillPrimary}>
      <Plus size={16} /> {label}
    </button>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content"
        title="Gallery"
        description="Photos shown on the website's Gallery page."
        actions={uploadButton("Upload Image")}
      />

      {!loading && images.length > 0 && (
        <StatChips
          items={[
            { label: "Images", value: images.length },
            ...categories
              .map((c) => ({ label: c, value: images.filter((i) => i.category === c).length, tone: "primary" }))
              .filter((c) => c.value > 0),
          ]}
        />
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-primary-950/60 z-50 flex items-center justify-center p-4" onClick={() => setShowUpload(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-upload-title"
            className="bg-white rounded-2xl w-full max-w-md border border-secondary-200 shadow-card-hover overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 px-6 pt-6 pb-4 border-b border-secondary-100">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-700">Gallery</p>
                <h3 id="gallery-upload-title" className="font-heading font-bold text-primary-800 mt-0.5" style={{ fontSize: "1.125rem" }}>
                  Upload Image
                </h3>
              </div>
              <button
                onClick={() => setShowUpload(false)}
                aria-label="Close upload dialog"
                title="Close"
                className={`${iconBtn} hover:bg-secondary-100 hover:text-primary-800`}
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleUpload} className="px-6 py-5 space-y-4">
              <div>
                <label className={labelClass}>Image File *</label>
                <div className="rounded-xl border border-dashed border-secondary-300 bg-secondary-50 px-4 py-4">
                  <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} required className={fileInputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Title</label>
                <input type="text" value={uploadForm.title} onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })} placeholder="Image title" />
              </div>
              <div>
                <label className={labelClass}>Category</label>
                <select value={uploadForm.category} onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button type="submit" disabled={uploading} className={`${pillPrimary} w-full py-3`}>
                <Upload size={16} /> {uploading ? "Uploading..." : "Upload"}
              </button>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonBlock key={i} className="aspect-square" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No images uploaded yet"
          text="Upload facility and team photos to fill the Gallery page."
          action={uploadButton("Upload First Image")}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="group relative bg-white rounded-2xl border border-secondary-200 shadow-card overflow-hidden aspect-square transition-shadow hover:shadow-card-hover"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.imageUrl} alt={img.title || ""} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              {img.category && (
                <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-primary-800 shadow-sm">
                  {img.category}
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/0 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity flex items-end">
                <div className="w-full p-3 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-white text-xs font-semibold line-clamp-1">{img.title || "Untitled"}</p>
                    <p className="text-white/65 text-[10px]">{img.category}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(img.id)}
                    aria-label={`Delete image ${img.title || "Untitled"}`}
                    title="Delete"
                    className="shrink-0 p-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
