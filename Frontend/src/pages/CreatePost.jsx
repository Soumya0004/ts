import axios from 'axios'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../api.js'

function CreatePost() {
  const [caption, setCaption] = useState('')
  const [image, setImage] = useState(null)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!image) {
      setError('Choose an image to upload.')
      return
    }

    const formData = new FormData()  
    formData.append('caption', caption)
    formData.append('image', image)

    setIsSubmitting(true)
    try {
      await axios.post(`${API_BASE_URL}/create-post`, formData)
      navigate('/posts')
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Could not connect to the server.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="px-4 py-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">Share a moment</p>
      <h1 className="mb-2 text-2xl font-bold tracking-tight text-neutral-900">Create a post</h1>
      <p className="mb-7 text-sm text-neutral-500">Add a photo and tell your community about it.</p>

      <form className="grid gap-3" onSubmit={handleSubmit}>
        <label className="mt-2 text-sm font-semibold text-neutral-800" htmlFor="caption">Caption</label>
        <textarea
          id="caption"
          name="caption"
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="Write a caption..."
          required
          rows={4}
          className="w-full resize-y rounded-xl border border-neutral-300 px-3 py-3 text-sm text-neutral-800 outline-none transition placeholder:text-neutral-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
        />

        <label className="mt-2 text-sm font-semibold text-neutral-800" htmlFor="image">Photo</label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files?.[0] || null)}
          required
          className="w-full cursor-pointer rounded-xl border border-neutral-300 bg-white text-sm text-neutral-600 file:mr-4 file:border-0 file:bg-neutral-100 file:px-4 file:py-3 file:font-semibold file:text-neutral-800 hover:file:bg-neutral-200"
        />

        {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}

        <button
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-700 px-5 text-sm font-semibold text-white transition hover:bg-violet-800 disabled:cursor-wait disabled:opacity-60"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Uploading...' : 'Publish post'}
        </button>
      </form>

      <Link className="mt-5 inline-block text-sm font-medium text-slate-600 hover:text-violet-700" to="/posts">Back to posts</Link>
    </section>
  )
}

export default CreatePost