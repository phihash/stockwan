import { useState } from 'react'
import { useProfilePicture } from './hooks/useLiff'

export default function ProfileIcon() {
  const pictureUrl = useProfilePicture()
  const [failed, setFailed] = useState(false)

  return (
    <div className="absolute top-4 right-4 grid size-10 place-items-center overflow-hidden rounded-full bg-emerald-50 text-emerald-800">
      {pictureUrl && !failed ? (
        <img
          src={pictureUrl}
          alt="LINEのプロフィール画像"
          className="size-10 object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      )}
    </div>
  )
}
