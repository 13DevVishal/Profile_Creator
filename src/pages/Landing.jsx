import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Create Your Profile</h1>
        <p className="mt-2 text-gray-600">Capture an image, fill the form, and submit.</p>
      </div>
      <Link to="/create" className="btn btn-primary">Create Profile</Link>
    </div>
  )
}
