import { useEffect, useState } from 'react'

const useDynamicScript = (
  url,
  removeOnUnmount = false
) => {
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!url) {
      return
    }

    const isExistingScript = Array.from(document.scripts).some((script) => script.src === url)

    if (isExistingScript) {
      setReady(true)
      return null
    }

    const element = document.createElement('script')

    element.src = url
    element.defer = true

    setReady(false)
    setFailed(false)

    element.onload = () => {
      setReady(true)
    }

    element.onerror = () => {
      document.head.removeChild(element)
      setReady(false)
      setFailed(true)
    }

    document.head.appendChild(element)

    return () => {
      removeOnUnmount && (
        document.head.removeChild(element)
      )
    }
  }, [
    url,
    removeOnUnmount
  ])

  return {
    ready,
    failed
  }
}

export {
  useDynamicScript
}
