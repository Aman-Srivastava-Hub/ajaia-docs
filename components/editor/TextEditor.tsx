'use client'

import StarterKit from '@tiptap/starter-kit'
import { EditorContent, useEditor } from '@tiptap/react'
import {
  Bold,
  Heading1,
  Italic,
  List
} from 'lucide-react'

interface Props {
  content: string
  onChange: (value: string) => void
}

export default function TextEditor({
  content,
  onChange
}: Props) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          'min-h-[500px] outline-none px-8 py-6'
      }
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    }
  })

  if (!editor) return null

  return (
    <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
      <div className="flex items-center gap-2 border-b px-4 py-3 bg-gray-50">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded-xl hover:bg-gray-200 ${
            editor.isActive('bold')
              ? 'bg-black text-white'
              : ''
          }`}
        >
          <Bold size={16} />
        </button>

        <button
          onClick={() =>
            editor.chain().focus().toggleItalic().run()
          }
          className={`p-2 rounded-xl hover:bg-gray-200 ${
            editor.isActive('italic')
              ? 'bg-black text-white'
              : ''
          }`}
        >
          <Italic size={16} />
        </button>

        <button
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({ level: 1 })
              .run()
          }
          className={`p-2 rounded-xl hover:bg-gray-200 ${
            editor.isActive('heading', { level: 1 })
              ? 'bg-black text-white'
              : ''
          }`}
        >
          <Heading1 size={16} />
        </button>

        <button
          onClick={() =>
            editor.chain().focus().toggleBulletList().run()
          }
          className={`p-2 rounded-xl hover:bg-gray-200 ${
            editor.isActive('bulletList')
              ? 'bg-black text-white'
              : ''
          }`}
        >
          <List size={16} />
        </button>
      </div>

      <EditorContent editor={editor} />
    </div>
  )
}