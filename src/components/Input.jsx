import React from 'react'

export default function Input({ 
  label, 
  variant = 'default', 
  className = '', 
  ...props 
}) {
  const withLabel = variant === 'withLabel'
  
  return (
    <div className={withLabel ? 'space-y-1' : ''}>
      {withLabel && label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        className={`input-field w-full ${className}`}
        {...props}
      />
    </div>
  )
}