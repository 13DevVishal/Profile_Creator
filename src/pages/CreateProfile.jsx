import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { profileSchema } from '../lib/validators'
import { createUser } from '../lib/api'
import ImagePicker from '../components/ImagePicker'
import ErrorModal from '../components/ErrorModal'
import { useNavigate } from 'react-router-dom'

export default function CreateProfile() {
  const navigate = useNavigate()
  const [img, setImg] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: '', email: '', phone: '', image: '' },
  })

  // Keep RHF in sync with image state for validation
  const handleImageChange = (dataUrl) => {
    setImg(dataUrl)
    setValue('image', dataUrl, { shouldValidate: true })
  }

  // const onSubmit = async (data) => {
  //   setLoading(true)
  //   setError('')
  //   try {
  //     const payload = {
  //       name: data.name,
  //       email: data.email,
  //       phone: data.phone,
  //       image: data.image, // full data URL
  //     }
  //     const result = await createUser(payload)
  //     // Navigate to success page with submitted data
  //     navigate('/success', { state: { submitted: payload, apiResult: result } })
  //   } catch (e) {
  //     setError(e?.message || 'Request failed')
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  const onSubmit = async (data) => {
  setLoading(true)
  setError('') // optional

  // Form se payload tayyar
  const payload = {
    name: data.name,
    email: data.email,
    phone: data.phone,
    image: data.image, // webcam/file se aaya base64 data URL
  }

  // UX ke liye chhota sa fake delay (optional)
  await new Promise((r) => setTimeout(r, 500))

  // Seedha Success page pe jao
  navigate('/success', {
    state: {
      submitted: payload,
      apiResult: { id: 'demo-local', createdAt: new Date().toISOString() }, // dummy response
    },
  })

  setLoading(false)
}


  return (
    <div className="card">
      <h2 className="text-xl font-semibold">Profile Details</h2>
      <p className="mt-1 text-sm text-gray-600">Capture/choose your image and fill the form.</p>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="label">Profile Image</label>
          <ImagePicker value={img} onChange={handleImageChange} error={errors.image?.message} />
          {/* hidden input for RHF validation */}
          <input type="hidden" {...register('image')} />
        </div>

        <div>
          <label className="label" htmlFor="name">Name</label>
          <input id="name" className="input" placeholder="Vishal Malviya" {...register('name')} />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </div>

        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" className="input" placeholder="vishal@example.com" {...register('email')} />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        <div>
          <label className="label" htmlFor="phone">Phone</label>
          <input id="phone" className="input" placeholder="+91 9669691903" {...register('phone')} />
          {errors.phone && <p className="error">{errors.phone.message}</p>}
        </div>

        <div className="pt-2">
          <button className="btn btn-primary w-full " type="submit" disabled={loading}>
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25"></circle>
                  <path d="M22 12a10 10 0 0 1-10 10" fill="currentColor"></path>
                </svg>
                Submitting...
              </span>
            ) : 'Submit'}
          </button>
        </div>
      </form>

      <ErrorModal
        open={!!error}
        title="Submission failed"
        message={error}
        onClose={() => setError('')}
      />
    </div>
  )
}
