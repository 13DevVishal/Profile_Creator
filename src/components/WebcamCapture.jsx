import { useEffect, useRef, useState } from 'react'

export default function WebcamCapture({ open, onClose, onCapture }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [error, setError] = useState('')
  const [shot, setShot] = useState('') // captured preview

  // Start camera when modal opens
  useEffect(() => {
    if (!open) return
    let cancelled = false
    setError('')
    setShot('')

    async function start() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach(t => t.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play().catch(() => {})
        }
      } catch (e) {
        console.error(e)
        setError('Camera access denied or unavailable.')
      }
    }
    start()

    // Cleanup when modal closes/unmounts
    return () => {
      cancelled = true
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop())
        streamRef.current = null
      }
      if (videoRef.current) {
        try { videoRef.current.srcObject = null } catch {}
      }
    }
  }, [open])

  // Ensure stream is (re)attached if the video element remounts
  useEffect(() => {
    if (!open) return
    const v = videoRef.current
    const s = streamRef.current
    if (v && s && v.srcObject !== s) {
      v.srcObject = s
      v.play().catch(() => {})
    }
  }, [open])

  const handleCapture = () => {
    const video = videoRef.current
    if (!video) return
    const w = video.videoWidth || 640
    const h = video.videoHeight || 480
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0, w, h)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92)
    setShot(dataUrl)      // show preview
    try { video.pause() } catch {}
  }

  const handleUsePhoto = () => {
    if (shot) onCapture?.(shot)
    onClose?.()
  }

  const handleRetake = async () => {
    setShot('')
    const v = videoRef.current
    const s = streamRef.current
    // Reattach stream & play (important!)
    if (v && s) {
      if (v.srcObject !== s) v.srcObject = s
      try { await v.play() } catch {}
    } else {
      // Safety: if stream got lost, request again
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play().catch(() => {})
        }
      } catch (e) {
        console.error(e)
        setError('Could not restart camera.')
      }
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="card w-full max-w-lg">
        {/* Keep <video> always mounted; overlay preview image on top */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            ref={videoRef}
            className={`h-full w-full object-contain transition-opacity ${shot ? 'opacity-0' : 'opacity-100'}`}
            playsInline
            autoPlay
            muted
          />
          {shot && (
            <img
              src={shot}
              alt="Preview"
              className="absolute inset-0 h-full w-full object-contain"
            />
          )}
        </div>

        {error ? (
          <p className="error mt-2">{error}</p>
        ) : shot ? (
          <p className="mt-2 text-xs text-gray-600">Review your photo. Use it or retake.</p>
        ) : (
          <p className="mt-2 text-xs text-gray-600">Align your face and click Capture.</p>
        )}

        <div className="mt-4 flex items-center justify-between">
          <button className="btn border" onClick={onClose}>Cancel</button>

          {shot ? (
            <div className="flex gap-2">
              <button className="btn border" onClick={handleRetake}>Retake</button>
              <button className="btn btn-primary" onClick={handleUsePhoto}>Use Photo</button>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={handleCapture}>Capture</button>
          )}
        </div>
      </div>
    </div>
  )
}
