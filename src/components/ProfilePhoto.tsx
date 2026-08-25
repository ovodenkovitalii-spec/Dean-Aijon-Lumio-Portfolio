import { personal } from '../data/portfolio'

type ProfilePhotoProps = {
  className?: string
}

export function ProfilePhoto({ className = '' }: ProfilePhotoProps) {
  return (
    <img
      src={personal.profilePhoto}
      alt={personal.name}
      className={`rounded-full object-cover object-top ${className}`}
    />
  )
}
