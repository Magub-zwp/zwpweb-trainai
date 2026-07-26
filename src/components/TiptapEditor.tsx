"use client";

import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Quote,
  Undo,
  Redo,
} from "lucide-react";

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
}

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2],
        },
      }),
    ],
    content: content || "<p>เขียนเนื้อหาข่าวสารที่นี่...</p>",
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "w-full rounded-2xl border border-slate-200 bg-slate-50/20 px-4 py-4 min-h-[250px] max-h-[500px] overflow-y-auto text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all prose prose-slate",
      },
    },
  });

  // Keep in sync when content changes from the parent form (e.g. during "Edit" mode toggle)
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) {
    return <div className="h-[250px] animate-pulse rounded-2xl bg-slate-100" />;
  }

  return (
    <div className="space-y-2">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-2">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`rounded-lg p-2 transition-colors ${
            editor.isActive("bold")
              ? "bg-indigo-50 text-indigo-600 font-bold"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          }`}
          title="ตัวหนา"
        >
          <Bold className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`rounded-lg p-2 transition-colors ${
            editor.isActive("italic")
              ? "bg-indigo-50 text-indigo-600"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          }`}
          title="ตัวเอียง"
        >
          <Italic className="h-4 w-4" />
        </button>

        <div className="h-6 w-[1px] bg-slate-200 self-center mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`rounded-lg p-2 transition-colors ${
            editor.isActive("heading", { level: 1 })
              ? "bg-indigo-50 text-indigo-600 font-bold"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          }`}
          title="หัวข้อใหญ่"
        >
          <Heading1 className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`rounded-lg p-2 transition-colors ${
            editor.isActive("heading", { level: 2 })
              ? "bg-indigo-50 text-indigo-600 font-bold"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          }`}
          title="หัวข้อย่อย"
        >
          <Heading2 className="h-4 w-4" />
        </button>

        <div className="h-6 w-[1px] bg-slate-200 self-center mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`rounded-lg p-2 transition-colors ${
            editor.isActive("bulletList")
              ? "bg-indigo-50 text-indigo-600"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          }`}
          title="รายการหัวข้อ"
        >
          <List className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`rounded-lg p-2 transition-colors ${
            editor.isActive("orderedList")
              ? "bg-indigo-50 text-indigo-600"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          }`}
          title="รายการตัวเลข"
        >
          <ListOrdered className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`rounded-lg p-2 transition-colors ${
            editor.isActive("blockquote")
              ? "bg-indigo-50 text-indigo-600"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          }`}
          title="คำพูดอ้างอิง"
        >
          <Quote className="h-4 w-4" />
        </button>

        <div className="h-6 w-[1px] bg-slate-200 self-center mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-30"
          title="ย้อนกลับ"
        >
          <Undo className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700 disabled:opacity-30"
          title="ทำซ้ำ"
        >
          <Redo className="h-4 w-4" />
        </button>
      </div>

      {/* Editor Content Area */}
      <EditorContent editor={editor} />
    </div>
  );
}
