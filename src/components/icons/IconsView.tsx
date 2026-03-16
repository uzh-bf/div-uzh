import { Divider, Typography } from '@mui/material'
import useTranslations from '../../lib/useTranslations'
import ElementContentRow from '../content/ElementContentRow'
import TextContentRow from '../content/TextContentRow'
import IconsGrid from './IconsGrid'
import useIcons, { IconCategory } from './useIcons'

const CATEGORY_ORDER: IconCategory[] = [
  'teaching',
  'finance',
  'environment',
  'digital',
  'communication',
  'people',
  'general',
]

function IconsView() {
  const t = useTranslations()
  const iconsByCategory: Record<IconCategory, ReturnType<typeof useIcons>> = {
    teaching: useIcons({ category: 'teaching' }),
    finance: useIcons({ category: 'finance' }),
    environment: useIcons({ category: 'environment' }),
    digital: useIcons({ category: 'digital' }),
    communication: useIcons({ category: 'communication' }),
    people: useIcons({ category: 'people' }),
    general: useIcons({ category: 'general' }),
  }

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
        content={
          <div className="space-y-8">
            {CATEGORY_ORDER.map((category, index) => {
              const iconsForCategory = iconsByCategory[category]

              if (!iconsForCategory.length) return null

              const isFirst = index === 0

              return (
                <section key={category} className="space-y-3">
                  {!isFirst && <Divider sx={{ my: 3 }} />}
                  <Typography
                    component="h2"
                    variant="body1"
                    className="font-bold"
                  >
                    {t(`icons.categories.${category}`)}
                  </Typography>
                  <IconsGrid icons={iconsForCategory} />
                </section>
              )
            })}
          </div>
        }
      />
    </>
  )
}

export default IconsView
