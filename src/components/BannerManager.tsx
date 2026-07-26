"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Edit3, Plus, X, Image as ImageIcon } from "lucide-react";

interface Banner {
  id: string;
  title: string | null;
  image: string;
  link: string | null;
  active: boolean;
  sortOrder: number;
  createdAt: string;
}

interface BannerManagerProps {
  banners: Banner[];
}

export default function BannerManager({ banners }: BannerManagerProps) {
  const router = useRouter();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form fields
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [link, setLink] = useState("");
  const [active, setActive] = useState(true);
  const [sortOrder, setSortOrder] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const handleOpenCreate = () => {
    clearMessages();
    setEditingId(null);
    setTitle("");
    setImage("");
    setLink("");
    setActive(true);
    setSortOrder(0);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (banner: Banner) => {
    clearMessages();
    setEditingId(banner.id);
    setTitle(banner.title || "");
    setImage(banner.image);
    setLink(banner.link || "");
    setActive(banner.active);
    setSortOrder(banner.sortOrder);
    setIsFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    setLoading(true);

    const payload = {
      id: editingId,
      title,
      image,
      link,
      active,
      sortOrder,
    };

    try {
      const method = editingId ? "PUT" : "POST";
      const res = await fetch("/api/banners", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess(editingId ? "Banner updated successfully!" : "Banner created successfully!");
        setIsFormOpen(false);
        router.refresh();
      } else {
        setError(data.error || "An error occurred while saving.");
      }
    } catch (err) {
      setError("A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    clearMessages();
    setLoading(true);

    try {
      const res = await fetch(`/api/banners?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("Banner deleted successfully!");
        router.refresh();
      } else {
        setError(data.error || "An error occurred during deletion.");
      }
    } catch (err) {
      setError("A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-thai">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Banner Slides</h2>
          <p className="text-slate-500 text-sm mt-1">Manage slide banners displayed at the top of your landing page. Set sorting orders and redirect links.</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-700 active:scale-[0.98] transition-all"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Add New Banner</span>
          </button>
        )}
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-100 p-4 text-sm text-rose-600 flex items-start gap-2.5">
          <span className="font-medium flex-1">{error}</span>
          <button onClick={clearMessages} className="text-rose-400 hover:text-rose-600">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {success && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-600 flex items-start gap-2.5">
          <span className="font-medium flex-1">{success}</span>
          <button onClick={clearMessages} className="text-emerald-400 hover:text-emerald-600">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Editor Banner Form */}
      {isFormOpen ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
            <h3 className="font-bold text-slate-800 text-lg">
              {editingId ? "Edit Banner" : "Add New Banner"}
            </h3>
            <button
              onClick={() => setIsFormOpen(false)}
              className="rounded-xl border border-slate-200 p-2 text-slate-400 hover:text-slate-650 hover:text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Banner Title (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Welcome to our news portal"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Banner Image URL</label>
                  <input
                    type="url"
                    required
                    placeholder="e.g. https://images.unsplash.com/photo-..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Redirect Link URL (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. /about or https://..."
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Sort Order</label>
                    <input
                      type="number"
                      required
                      value={sortOrder}
                      onChange={(e) => setSortOrder(parseInt(e.target.value) || 0)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-mono"
                    />
                  </div>
                  <div className="flex items-end pb-3 pl-2">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="active"
                        checked={active}
                        onChange={(e) => setActive(e.target.checked)}
                        className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label htmlFor="active" className="text-sm font-semibold text-slate-700 select-none">
                        Show this banner
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cover Preview */}
              <div className="flex flex-col justify-center items-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-6 min-h-[220px]">
                {image ? (
                  <div className="relative w-full h-full max-h-[220px] rounded-2xl overflow-hidden shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt="Banner Preview" className="w-full h-full max-h-[220px] object-cover" />
                    <button
                      type="button"
                      onClick={() => setImage("")}
                      className="absolute top-2.5 right-2.5 rounded-full bg-slate-900/60 p-1.5 text-white hover:bg-slate-900 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="text-center text-slate-400">
                    <ImageIcon className="mx-auto h-10 w-10 mb-2 stroke-[1.5]" />
                    <p className="text-xs font-semibold">Banner Preview</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Fill in the image URL on the left panel to preview</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all active:scale-[0.98]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Banner"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Banners list */
        <div className="grid gap-6 md:grid-cols-2">
          {banners.map((banner) => (
            <div key={banner.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="relative aspect-[3/1] w-full rounded-2xl overflow-hidden border border-slate-100 mb-4 bg-slate-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={banner.image} alt={banner.title || "Banner"} className="w-full h-full object-cover" />
                  <span className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                    banner.active
                      ? "bg-emerald-500/80 border-emerald-400 text-white"
                      : "bg-slate-500/80 border-slate-400 text-white"
                  }`}>
                    {banner.active ? "Active" : "Inactive"}
                  </span>
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-slate-950/60 border border-slate-700 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    Order: {banner.sortOrder}
                  </span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm">{banner.title || "(No Title)"}</h4>
                {banner.link && (
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    Redirect Link: <span className="font-mono">{banner.link}</span>
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3.5 flex justify-end gap-2">
                <button
                  onClick={() => handleOpenEdit(banner)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-all flex items-center gap-1.5"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(banner.id)}
                  disabled={loading}
                  className="rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:border-rose-300 transition-all flex items-center gap-1.5"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
          {banners.length === 0 && (
            <div className="md:col-span-2 rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-400">
              <ImageIcon className="mx-auto h-12 w-12 text-slate-300 mb-2 stroke-[1.5]" />
              <p className="text-sm font-semibold">No banners found.</p>
              <button
                onClick={handleOpenCreate}
                className="mt-2 text-xs font-bold text-indigo-600 hover:underline"
              >
                Add your first banner slide here
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
