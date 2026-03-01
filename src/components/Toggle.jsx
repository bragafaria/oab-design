import { useState } from 'react'

export const Toggle = ({ label, on = false, onChange, variant = 'default', helperText }) => {
    const [internalOn, setInternalOn] = useState(on)

    const handleToggle = () => {
        setInternalOn(!internalOn)
        if (onChange) onChange(!internalOn)
    }

    const bgClasses = {
        on: 'bg-[#7C3AED]',
        off: 'bg-[#D1D5DB]'
    }

    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={handleToggle}
                    className={`
            relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent 
            transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2
            ${internalOn ? bgClasses.on : bgClasses.off}
          `}
                    role="switch"
                    aria-checked={internalOn}
                >
                    <span className="sr-only">Toggle {label}</span>
                    <span
                        aria-hidden="true"
                        className={`
              pointer-events-none inline-block h-[18px] w-[18px] transform rounded-full bg-white shadow-sm ring-0 
              transition duration-200 ease-in-out mt-px
              ${internalOn ? 'translate-x-[20px]' : 'translate-x-px'}
            `}
                    />
                </button>
                {label && <span className="text-sm font-medium text-neutral-900 font-sans">{label}</span>}
            </div>
            {helperText && <p className="text-xs text-neutral-500 font-sans ml-14">{helperText}</p>}
        </div>
    )
}
