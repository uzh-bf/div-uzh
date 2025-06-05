import { useTranslationContext } from './TranslationContext'

function useTranslations(): (key: string) => string {
  const { messages } = useTranslationContext()

  return (key: string) => {
    const objectKeys = key.split('.')
    let value = messages
    for (const objectKey of objectKeys) {
      if (typeof value[objectKey] !== 'undefined') {
        value = value[objectKey]
      } else {
        return 'Translation not found!'
      }
    }

    return typeof value === 'string' ? value : 'Translation not found!'
  }
}

export default useTranslations
