import React, { type CSSProperties } from 'react'

interface StarBorderProps<T extends React.ElementType> {
  as?: T
  className?: string
  color?: string
  speed?: string
  children?: React.ReactNode
}

type StarBorderCombinedProps<T extends React.ElementType> = StarBorderProps<T> &
  Omit<React.ComponentPropsWithoutRef<T>, keyof StarBorderProps<T>>

export function StarBorder<T extends React.ElementType = 'div'>({
  as,
  className = '',
  color = 'white',
  speed = '6s',
  children,
  ...rest
}: StarBorderCombinedProps<T>) {
  const Component = (as ?? 'div') as React.ElementType

  return (
    <Component
      className={`star-border-container ${className}`}
      style={{ '--star-color': color, '--animation-speed': speed } as CSSProperties}
      {...rest}
    >
      <div className="border-gradient-spin" />
      <div className="inner-content">{children}</div>
    </Component>
  )
}
