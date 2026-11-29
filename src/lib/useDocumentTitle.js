import { useEffect } from 'react'

/** Sets the browser tab title while a page is shown, restoring the previous one after. */
export function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title
    document.title = title
    return () => {
      document.title = previous
    }
  }, [title])
}
