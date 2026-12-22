import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API_BASE_URL } from '../api.js'

function Posts() {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/posts`, {
          signal: controller.signal,
        })

        if (!Array.isArray(data.posts)) {
          throw new Error('The server returned an invalid posts response.')
        }

        setPosts(data.posts)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.data?.message ||
            (requestError.code === 'ERR_NETWORK' && `Unable to reach the backend at ${API_BASE_URL}.`) ||
            requestError.message ||
            'Could not connect to the server.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadPosts()
    return () => {
      controller.abort()
    }
  }, [])

  return (
    <section aria-label="Latest posts">
      <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-4">
        <div>
          <p className="text-xs font-medium text-neutral-500">A little inspiration for today</p>
          <h1 className="mt-0.5 text-lg font-bold tracking-tight text-neutral-900">Your feed</h1>
        </div>
        <Link
          aria-label="Create a post"
          className="grid h-10 w-10 place-items-center rounded-full text-neutral-800 transition hover:bg-neutral-100"
          to="/create"
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" d="M12 5v14M5 12h14" />
          </svg>
        </Link>
      </div>

      {isLoading && (
        <div className="space-y-4 p-4" aria-label="Loading posts">
          <div className="h-10 w-36 animate-pulse rounded-full bg-neutral-100" />
          <div className="aspect-square w-full animate-pulse rounded-sm bg-neutral-100" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-100" />
        </div>
      )}
      {!isLoading && error && (
        <div className="px-5 py-12 text-center" role="alert">
          <p className="mb-2 font-semibold text-neutral-900">Couldn’t load the feed</p>
          <p className="text-sm leading-6 text-neutral-500">{error}</p>
        </div>
      )}
      {!isLoading && !error && posts.length === 0 && (
        <div className="px-6 py-16 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full border-2 border-neutral-800">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" className="h-7 w-7" stroke="currentColor" strokeWidth="1.5">
              <rect width="17" height="17" x="3.5" y="3.5" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <h2 className="mb-2 text-lg font-semibold text-neutral-900">Your feed is waiting</h2>
          <p className="mb-5 text-sm text-neutral-500">Share a photo and make the first post.</p>
          <Link className="font-semibold text-violet-700 hover:text-violet-900" to="/create">Create a post</Link>
        </div>
      )}

      {!isLoading && !error && posts.length > 0 && (
        <div>
          {posts.map((post) => (
            <article className="mx-3 my-4 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm" key={post._id}>
              <header className="flex items-center gap-3 px-4 py-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-violet-100 text-sm font-bold text-violet-800">
                    {post.caption?.trim().charAt(0).toUpperCase() || 'P'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-neutral-900">Community photo</p>
                  <p className="text-xs text-neutral-500">A moment shared with everyone</p>
                </div>
              </header>

              <img
                className="aspect-[4/5] w-full bg-neutral-100 object-cover"
                src={post.image}
                alt={post.caption}
                loading="lazy"
              />

              <div className="bg-violet-50/60 px-4 py-4">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-violet-700">Caption</p>
                <p className="break-words text-sm leading-6 text-neutral-800">{post.caption}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Posts
