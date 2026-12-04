import { useEffect, useState } from 'react'

/**
 * Checks whether /resume.pdf exists and resolves to a PDF asset.
 */
export function useResumeAvailable() {
  const [hasResume, setHasResume] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return
        const contentType = res.headers.get('content-type') || ''
        if (!res.ok || (contentType && !contentType.includes('pdf') && !contentType.includes('octet-stream'))) {
          setHasResume(false)
        }
      })
      .catch(() => {
        if (!cancelled) setHasResume(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return hasResume
}
