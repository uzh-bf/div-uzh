import useTranslations from '../../lib/useTranslations'
import ElementContentRow from '../content/ElementContentRow'
import TextContentRow from '../content/TextContentRow'
import IconsGrid from './IconsGrid'

function IconsView({
  messages,
  locale,
}: {
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  return (
    <>
      <TextContentRow
        description={t('icons.about.title')}
        content={
          <div className="space-y-4">
            <div>{t('icons.about.description1')}</div>
            <div>{t('icons.about.description2')}</div>
          </div>
        }
      />
      <TextContentRow
        description={t('icons.license.title')}
        content={
          <div className="space-y-4">
            <div>
              {t('icons.license.description1')}
              <span className="font-bold">
                {t('icons.license.attribution')}
              </span>
              {t('icons.license.description2')}
            </div>
            <div>
              <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">
                <img
                  className="w-48"
                  src="/by-nc-nd.png"
                  alt="CC BY-NC-ND 4.0"
                />
              </a>
            </div>
          </div>
        }
      />
      <ElementContentRow
        description={t('icons.gridTitle')}
        content={<IconsGrid messages={messages} locale={locale} />}
      />
    </>
  )
}

export default IconsView
