import type { MouseEventHandler } from 'react'

type ButtonProps = {
  label: string
  onClick?: MouseEventHandler<HTMLButtonElement>
  className?: string
}

export function Button({ label, onClick, className }: ButtonProps) {
  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    console.log(`Button "${label}" clicked`)
    onClick?.(event)
  }

  return (
    <button type="button" className={className} onClick={handleClick}>
      {label}
    </button>
  )
}
