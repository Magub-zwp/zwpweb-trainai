"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import TiptapEditor from "./TiptapEditor";
import { Trash2, Edit3, Plus, X, FileText } from "lucide-react";

interface Category {
  id: string;
  name: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  image: string | null;
  isPublished: boolean;
  categoryId: string;
  category: Category;
  author: {
    name: string;
  };
  createdAt: string;
}

interface PostManagerProps {
  posts: Post[];
  categories: Category[];
}

export default function PostManager({ posts, categories }: PostManagerProps) {
  const router = useRouter();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(false);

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
    setCategoryId(categories[0]?.id || "");
    setImage("");
    setContent("");
    setIsPublished(false);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (post: Post) => {
    clearMessages();
    setEditingId(post.id);
    setTitle(post.title);
    setCategoryId(post.categoryId);
    setImage(post.image || "");
    setContent(post.content);
    setIsPublished(post.isPublished);
    setIsFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    setLoading(true);

    const payload = {
      id: editingId,
      title,
      content,
      image,
      categoryId,
      isPublished,
    };

    try {
      const method = editingId ? "PUT" : "POST";
      const res = await fetch("/api/posts", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess(editingId ? "Article updated successfully!" : "Article created successfully!");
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
    if (!confirm("Are you sure you want to delete this article?")) return;
    clearMessages();
    setLoading(true);

    try {
      const res = await fetch(`/api/posts?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("Article deleted successfully!");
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
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">News Articles</h2>
          <p className="text-slate-500 text-sm mt-1">Write news, upload cover images, and customize content using Tiptap Editor.</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-700 active:scale-[0.98] transition-all"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Write Article</span>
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

      {/* Editor & Creation Form Area */}
      {isFormOpen ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
            <h3 className="font-bold text-slate-800 text-lg">
              {editingId ? "Edit Article" : "Write New Article"}
            </h3>
            <button
              onClick={() => setIsFormOpen(false)}
              className="rounded-xl border border-slate-200 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Article Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Technology Innovations of 2026"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Select Category</label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  >
                    <option value="" disabled>Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Cover Image URL</label>
                  <input
                    type="url"
                    placeholder="e.g. https://images.unsplash.com/photo-..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>

                <div className="flex items-center gap-3 py-2">
                  <input
                    type="checkbox"
                    id="isPublished"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="h-5 w-5 rounded border-slate-350 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="isPublished" className="text-sm font-semibold text-slate-700 select-none">
                    Publish Immediately
                  </label>
                </div>
              </div>

              {/* Cover Image Preview */}
              <div className="flex flex-col justify-center items-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-6 min-h-[200px]">
                {image ? (
                  <div className="relative w-full h-full max-h-[220px] rounded-2xl overflow-hidden shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt="Cover Preview" className="w-full h-full max-h-[220px] object-cover" />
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
                    <FileText className="mx-auto h-10 w-10 mb-2 stroke-[1.5]" />
                    <p className="text-xs font-semibold">Cover Image Preview</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Fill in the cover URL on the left panel to preview</p>
                  </div>
                )}
              </div>
            </div>

            {/* Rich Content Editor */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">Article Body (Tiptap Editor)</label>
              <TiptapEditor content={content} onChange={setContent} />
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
                {loading ? "Saving..." : "Save Article"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Posts Table */
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm overflow-hidden">
          <h3 className="font-bold text-slate-800 text-base mb-4">All Articles</h3>
          {posts.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <FileText className="mx-auto h-12 w-12 text-slate-300 mb-2 stroke-[1.5]" />
              <p className="text-sm font-semibold">No articles found.</p>
              <button
                onClick={handleOpenCreate}
                className="mt-2 text-xs font-bold text-indigo-600 hover:underline"
              >
                Write your first article here
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <th className="pb-3 pl-2">Cover & Title</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Author</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Created At</th>
                    <th className="pb-3 text-right pr-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 pl-2">
                        <div className="flex items-center gap-3">
                          {post.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={post.image}
                              alt={post.title}
                              className="h-10 w-16 rounded-lg object-cover shrink-0 border border-slate-100"
                            />
                          ) : (
                            <div className="h-10 w-16 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 text-slate-400">
                              <FileText className="h-4 w-4" />
                            </div>
                          )}
                          <span className="font-bold text-slate-800 truncate max-w-xs">{post.title}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="rounded bg-sky-50 border border-sky-100 px-2 py-0.5 text-xs font-bold text-sky-600">
                          {post.category.name}
                        </span>
                      </td>
                      <td className="py-4 font-semibold text-slate-600">{post.author.name}</td>
                      <td className="py-4">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                          post.isPublished
                            ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                            : "bg-amber-50 border-amber-100 text-amber-600"
                        }`}>
                          {post.isPublished ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="py-4 text-xs text-slate-400">
                        {new Date(post.createdAt).toLocaleDateString("en-US")}
                      </td>
                      <td className="py-4 text-right pr-2">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleOpenEdit(post)}
                            className="rounded-lg bg-slate-50 border border-slate-100 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(post.id)}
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
