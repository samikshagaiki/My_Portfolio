import React from 'react';

export default function Button({
  children,
  variant = 'solid', // 'solid' | 'outline' | 'pastelBlue' | 'pastelPeach' | 'pastelLavender' | 'pastelSage'
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
  href = null,
  onClick = null,
  type = 'button',
  icon: Icon = null,
  ...props
}) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs font-semibold',
    md: 'px-5 py-2.5 text-sm font-semibold tracking-wide',
    lg: 'px-7 py-3.5 text-base font-bold tracking-wide',
  }[size];

  const variantClasses = {
    solid: 'bg-ink text-canvas border-2 border-borderSolid dark:bg-darkInk dark:text-darkCanvas dark:border-darkBorderSolid hover:bg-inkMuted dark:hover:bg-darkInkMuted',
    outline: 'bg-transparent text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid hover:bg-surface dark:hover:bg-darkSurface',
    pastelBlue: 'bg-pastelBlue text-ink border-2 border-borderSolid dark:bg-darkBlue dark:text-darkInk dark:border-darkBorderSolid hover:bg-opacity-90',
    pastelPeach: 'bg-pastelPeach text-ink border-2 border-borderSolid dark:bg-darkTerracotta dark:text-darkInk dark:border-darkBorderSolid hover:bg-opacity-90',
    pastelLavender: 'bg-pastelLavender text-ink border-2 border-borderSolid dark:bg-darkLavender dark:text-darkInk dark:border-darkBorderSolid hover:bg-opacity-90',
    pastelSage: 'bg-pastelSage text-ink border-2 border-borderSolid dark:bg-darkSage dark:text-darkInk dark:border-darkBorderSolid hover:bg-opacity-90',
    pastelButter: 'bg-pastelButter text-ink border-2 border-borderSolid dark:bg-darkGold dark:text-darkInk dark:border-darkBorderSolid hover:bg-opacity-90',
  }[variant];

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-xl tactile-btn shadow-solid-sm dark:shadow-solid-dark-sm transition-all select-none ${sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <a href={href} className={baseClasses} {...props}>
        {Icon && <Icon className="w-4 h-4" />}
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses} {...props}>
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}
