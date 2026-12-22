import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import CreatePost from './pages/CreatePost.jsx'
import Posts from './pages/Posts.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f4f4f5] text-neutral-900 antialiased">
        <div className="mx-auto min-h-screen w-full max-w-[430px] bg-white shadow-[0_0_40px_rgba(0,0,0,0.06)]">
          <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/95 backdrop-blur">
            <div className="flex h-14 items-center justify-between px-4">
              <NavLink className="font-serif text-[1.65rem] font-bold tracking-tight text-neutral-900" to="/posts">
                Postboard
              </NavLink>
              <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm font-medium">
                <NavLink
                  end
                  to="/posts"
                  aria-label="View posts"
                  className={({ isActive }) => isActive ? 'text-violet-700' : 'text-neutral-500 hover:text-neutral-900'}
                >
                  Feed
                </NavLink>
                <NavLink
                  to="/create"
                  className={({ isActive }) => isActive ? 'text-violet-700' : 'text-neutral-500 hover:text-neutral-900'}
                >
                  + Create
                </NavLink>
              </nav>
            </div>
          </header>

          <main className="min-h-[calc(100vh-56px)] pb-8">
            <Routes>
              <Route path="/" element={<Navigate to="/posts" replace />} />
              <Route path="/posts" element={<Posts />} />
              <Route path="/create" element={<CreatePost />} />
              <Route path="*" element={<Navigate to="/posts" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
