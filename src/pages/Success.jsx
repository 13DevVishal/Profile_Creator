import { Link, useLocation } from 'react-router-dom'

export default function Success() {
  const location = useLocation()
  const submitted = location.state?.submitted
  const apiResult = location.state?.apiResult

  if (!submitted) {
    return (
      <div className="card">
        <p className="text-sm text-gray-700">No submission found.</p>
        <Link to="/create" className="btn btn-primary mt-4">Create Profile</Link>
      </div>
    )
  }

  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-semibold">Success!</h2>
      <p className="text-sm text-gray-600">Your profile was submitted.</p>

      <div className="flex items-center gap-4">
        <div className="h-20 w-20 overflow-hidden rounded-full ring-1 ring-gray-300">
          <img src={submitted.image} alt="Profile" className="h-full w-full object-cover" />
        </div>
        <div className="text-sm">
          <p><span className="font-medium">Name:</span> {submitted.name}</p>
          <p><span className="font-medium">Email:</span> {submitted.email}</p>
          <p><span className="font-medium">Phone:</span> {submitted.phone}</p>
        </div>
      </div>

      <div className="rounded-xl bg-gray-50 p-3 text-xs">
        <p className="font-medium mb-1">API Response (reqres.in):</p>
        <pre className="overflow-auto">{JSON.stringify(apiResult, null, 2)}</pre>
      </div>

      <div className="flex gap-2">
        <Link to="/create" className="btn border">Create Another</Link>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    </div>
  )
}
