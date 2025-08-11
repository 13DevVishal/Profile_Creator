import { useRef, useState } from 'react'
import WebcamCapture from './WebcamCapture'

const MAX_SIZE_MB = 5
const ACCEPTED_TYPES = ['image/jpeg', 'image/png']

function approxDataUrlSizeMB(dataUrl) {
  const base64 = dataUrl.split(',')[1] || ''
  const bytes = Math.ceil((base64.length * 3) / 4)
  return bytes / (1024 * 1024)
}

export default function ImagePicker({ value, onChange, error }) {
  const fileRef = useRef(null)
  const [showWebcam, setShowWebcam] = useState(false)

  const handlePick = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!ACCEPTED_TYPES.includes(file.type)) {
      alert('Only JPG or PNG images are allowed.')
      e.target.value = ''
      return
    }
    const sizeMb = file.size / (1024 * 1024)
    if (sizeMb > MAX_SIZE_MB) {
      alert(`Image too large. Max ${MAX_SIZE_MB} MB.`)
      e.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      onChange(dataUrl)
    }
    reader.readAsDataURL(file)
  }

  const handleWebcamCapture = (dataUrl) => {
    const sizeMb = approxDataUrlSizeMB(dataUrl)
    if (sizeMb > MAX_SIZE_MB) {
      alert(`Captured image is too large (~${sizeMb.toFixed(2)} MB). Try moving back a bit.`)
      return
    }
    onChange(dataUrl)
  }

  const clear = () => {
    onChange('')
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="flex items-center gap-4">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-gray-200 ring-1 ring-gray-300 flex items-center justify-center">
        {value ? (
          <img src={value} alt="Preview" className="h-full w-full object-cover" />
        ) : (
          <span className="text-xs text-gray-500 px-2 text-center">No Image</span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handlePick}
          className="text-sm"
        />
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn border" onClick={() => fileRef.current?.click()}>Choose</button>
          <button type="button" className="btn border" onClick={() => setShowWebcam(true)}>Capture</button>
          {value && (
            <button type="button" className="btn border" onClick={clear}>Retake</button>
          )}
        </div>
        {error && <p className="error">{error}</p>}
      </div>

      <WebcamCapture
        open={showWebcam}
        onClose={() => setShowWebcam(false)}
        onCapture={handleWebcamCapture}
      />
    </div>
  )
}
