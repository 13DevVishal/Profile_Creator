import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
  <div className="mx-auto max-w-3xl px-4 py-3 flex justify-center">
    <Link to="/" className="text-lg font-semibold">Profile Creator</Link>
  </div>
</header>

      <main className="mx-auto max-w-3xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
