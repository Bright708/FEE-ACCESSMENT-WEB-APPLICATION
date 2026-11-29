const variants = {
  solid: 'bg-accent text-paper hover:bg-accent-hover hover:text-paper',
  outline: 'text-accent hover:bg-white hover:text-accent-hover',
}

/** Shared look for link-buttons and real <button>s. */
export function buttonClass(variant = 'solid') {
  return `inline-flex min-h-12 w-full cursor-pointer items-center justify-center border-[1.5px] border-accent px-[22px] py-3 text-base font-bold no-underline disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${variants[variant]}`
}
