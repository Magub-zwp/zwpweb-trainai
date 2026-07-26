"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Edit3, Plus, X, BookOpen } from "lucide-react";

interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  published: boolean;
  createdAt: string;
}

interface PageManagerProps {
  pages: Page[];
}

export default function PageManager({ pages }: PageManagerProps) {
  const router = useRouter();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(false);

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
    setSlug("");
    setContent("");
    setPublished(false);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (page: Page) => {
    clearMessages();
    setEditingId(page.id);
    setTitle(page.title);
    setSlug(page.slug);
    setContent(page.content);
    setPublished(page.published);
    setIsFormOpen(true);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    setSlug(val.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    setLoading(true);

    const payload = {
      id: editingId,
      title,
      slug,
      content,
      published,
    };

    try {
      const method = editingId ? "PUT" : "POST";
      const res = await fetch("/api/pages", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess(editingId ? "Page updated successfully!" : "Page created successfully!");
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
    if (!confirm("Are you sure you want to delete this page?")) return;
    clearMessages();
    setLoading(true);

    try {
      const res = await fetch(`/api/pages?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("Page deleted successfully!");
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
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Static Pages</h2>
          <p className="text-slate-500 text-sm mt-1">Create and edit fixed page content like About Us or Contact Us.</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-700 active:scale-[0.98] transition-all"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Create New Page</span>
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

      {/* Page Form Editor */}
      {isFormOpen ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
            <h3 className="font-bold text-slate-800 text-lg">
              {editingId ? "Edit Page" : "Create New Page"}
            </h3>
            <button
              onClick={() => setIsFormOpen(false)}
              className="rounded-xl border border-slate-200 p-2 text-slate-400 hover:text-slate-605 hover:text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Page Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. About Us, Contact Us"
                  value={title}
                  onChange={handleTitleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Slug/URL</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. about, contact"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-850 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Page Content (HTML/Plain Text)</label>
              <textarea
                required
                rows={10}
                placeholder="Write the page details..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-4 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="published"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="published" className="text-sm font-semibold text-slate-700 select-none">
                Publish Page Immediately
              </label>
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
                {loading ? "Saving..." : "Save Page"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Pages Table */
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm overflow-hidden">
          <h3 className="font-bold text-slate-800 text-base mb-4">Static Pages</h3>
          {pages.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <BookOpen className="mx-auto h-12 w-12 text-slate-300 mb-2 stroke-[1.5]" />
              <p className="text-sm font-semibold">No static pages found.</p>
              <button
                onClick={handleOpenCreate}
                className="mt-2 text-xs font-bold text-indigo-600 hover:underline"
              >
                Create your first page here
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <th className="pb-3 pl-2">Page Title</th>
                    <th className="pb-3">Slug</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Created At</th>
                    <th className="pb-3 text-right pr-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {pages.map((page) => (
                    <tr key={page.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 pl-2 font-bold text-slate-800">{page.title}</td>
                      <td className="py-4 font-mono text-xs text-slate-500">/{page.slug}</td>
                      <td className="py-4">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                          page.published
                            ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                            : "bg-amber-50 border-amber-100 text-amber-600"
                        }`}>
                          {page.published ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="py-4 text-xs text-slate-400">
                        {new Date(page.createdAt).toLocaleDateString("en-US")}
                      </td>
                      <td className="py-4 text-right pr-2">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleOpenEdit(page)}
                            className="rounded-lg bg-slate-50 border border-slate-100 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(page.id)}
                            disabled={loading}
                            className="rounded-lg bg-rose-50 border border-rose-100 p-1.5 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
