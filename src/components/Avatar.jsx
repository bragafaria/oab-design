import { useState } from 'react'

export const Avatar = ({ initials, size = 'md', status, photoUrl, groupIndex }) => {
    const sizeMap = {
        xs: 'w-6 h-6 text-[0.625rem]',
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-12 h-12 text-base',
        xl: 'w-16 h-16 text-xl',
        '2xl': 'w-24 h-24 text-3xl'
    }

    const dotSizeMap = {
        md: 'w-2.5 h-2.5',
        default: 'w-2 h-2'
    }

    const statusColors = {
        online: 'bg-green-500',
        offline: 'bg-neutral-300',
        busy: 'bg-amber-500'
    }

    const colorClasses = [
        'bg-[#7C3AED] text-white', // Purple
        'bg-[#BFDF2A] text-neutral-900', // Brand/Lime
        'bg-[#7C3AED] text-white', // Purple
        'bg-[#BFDF2A] text-neutral-900', // Brand/Lime
        'bg-[#7C3AED] text-white', // Purple
    ]

    // Use a deterministic color based on initials or group index
    const defaultBg = groupIndex !== undefined
        ? colorClasses[groupIndex % colorClasses.length]
        : 'bg-[#7C3AED] text-white'

    const borderClass = 'border-2 border-white'
    const sizeClass = sizeMap[size] || sizeMap.md
    const dotSizeClass = size === 'md' ? dotSizeMap.md : dotSizeMap.default

    return (
        <div className={`relative inline-block ${groupIndex !== undefined && groupIndex > 0 ? '-ml-2' : ''}`}>
            {photoUrl ? (
                <img
                    src={photoUrl}
                    alt={initials}
                    className={`rounded-full object-cover ${sizeClass} ${borderClass}`}
                />
            ) : (
                <div className={`rounded-full flex items-center justify-center font-sans font-medium uppercase ${defaultBg} ${sizeClass} ${borderClass}`}>
                    {initials}
                </div>
            )}

            {status && (
                <span
                    className={`absolute bottom-0 right-0 rounded-full border border-white ${dotSizeClass} ${statusColors[status]}`}
                />
            )}
        </div>
    )
}
