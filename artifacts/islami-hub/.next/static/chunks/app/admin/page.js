'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function AdminPage() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleUpload = async () => {
    const { data, error } = await supabase
      .from('posts')
      .insert([{ title, content }])

    if (error) alert('Error: ' + error.message)
    else alert('Post Uploaded Successfully!')
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Admin Panel - Upload Post</h1>
      <input className="border p-2 w-full mb-3" placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <textarea className="border p-2 w-full mb-3" placeholder="Content" onChange={(e) => setContent(e.target.value)} />
      <button className="bg-green-700 text-white p-2" onClick={handleUpload}>Upload Post</button>
    </div>
  )
}