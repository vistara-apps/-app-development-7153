import React from 'react'

export default function Card({ children, className = '', variant = 'default' }) {
  const baseClasses = 'card p-6'
  const variantClasses = {
    default: '',
    metrics: 'text-center'
  }
  
  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  )
}