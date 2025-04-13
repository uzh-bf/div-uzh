import useTranslations from './useTranslations'

function useMenuItems({ messages }: { messages: Record<string, any> }) {
  const t = useTranslations({ messages })

  return [
    { text: t('menu.toolbox'), link: '/' },
    { text: t('menu.icons'), link: '/uzh_icons' },
    { text: t('menu.visualizations'), link: '/visualizations' },
    { text: t('menu.lunchtalks'), link: '/lunchtalks' },
    { text: t('menu.about'), link: '/about' },
  ]
}

export default useMenuItems
