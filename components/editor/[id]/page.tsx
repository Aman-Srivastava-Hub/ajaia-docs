'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Upload, Share2 } from 'lucide-react'

import { supabase } from '@/lib/supabase'
import TextEditor from '@/components/editor/TextEditor'

export default function EditorPage() {
  const params = useParams()
  const id = params.id as string

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [email, setEmail] = useState('')

  useEffect(() => {
    fetchDocument()
  }, [])

  async function fetchDocument() {
    const { data } = await supabase
      .from('documents')
      .select('*')
      .eq('id', id)
      .single()

    if (data) {
      setTitle(data.title)
      setContent(data.content)
    }
  }

  async function saveDocument(updatedContent: string) {
    setSaving(true)

    await supabase
      .from('documents')
      .update({
        title,
        content: updatedContent
      })
      .eq('id', id)

    setSaving(false)
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      saveDocument(content)
    }, 1000)

    return () => clearTimeout(timeout)
  }, [content])

  async function shareDocument() {
    if (!email) return

    await supabase
      .from('shared_documents')
      .insert({
        document_id: id,
        user_email: email
      })

    alert('Document shared successfully')
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="bg-white rounded-3xl border shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between gap-4">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Untitled Document"
              className="text-4xl font-bold outline-none w-full"
            />

            <div className="text-sm text-gray-500">
              {saving ? 'Saving...' : 'Saved'}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <label className="flex items-center gap-2 border rounded-2xl px-4 py-2 cursor-pointer hover:bg-gray-50">
              <Upload size={16} />

              Upload File

              <input
                type="file"
                accept=".txt,.md"
                hidden
                onChange={async (e) => {
                  const file = e.target.files?.[0]

                  if (!file) return

                  const text = await file.text()

                  setContent(text)
                }}
              />
            </label>

            <div className="flex items-center gap-2">
              <input
                placeholder="Share via email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="border rounded-2xl px-4 py-2"
              />

              <button
                onClick={shareDocument}
                className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-2xl"
              >
                <Share2 size={16} />
                Share
              </button>
            </div>
          </div>
        </div>

        <TextEditor
          content={content}
          onChange={setContent}
        />
      </div>
    </div>
  )
}