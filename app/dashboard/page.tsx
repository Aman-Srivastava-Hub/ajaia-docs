'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const [docs, setDocs] = useState<any[]>([])

  useEffect(() => {
    fetchDocs()
  }, [])

  async function fetchDocs() {
    const { data } = await supabase
      .from('documents')
      .select('*')
      .order('created_at', { ascending: false })

    setDocs(data || [])
  }

  async function createDoc() {
    const { data, error } = await supabase
    .from('documents')
    .insert([
      {
        title: 'Untitled Document',
        content: ''
      }
    ])
    .select()

  if (error) {
    console.log(error)
    alert(error.message)
    return
  }

  if (data && data.length > 0) {
    window.location.href = `/editor/${data[0].id}`
  }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold">
              Your Documents
            </h1>

            <p className="text-gray-500 mt-2">
              Create and manage collaborative documents
            </p>
          </div>

          <button
            onClick={createDoc}
            className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            <Plus size={18} />
            New Document
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {docs.map((doc) => (
            <Link
              key={doc.id}
              href={`/editor/${doc.id}`}
              className="bg-white rounded-3xl p-6 shadow-sm border hover:shadow-xl transition"
            >
              <div className="h-40 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 mb-5" />

              <h2 className="text-xl font-semibold">
                {doc.title}
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Click to continue editing
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}