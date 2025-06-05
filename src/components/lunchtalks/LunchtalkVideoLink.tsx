import { Typography } from '@mui/material'
import { push } from '@socialgouv/matomo-next'
import useTranslations from '../../lib/useTranslations'

function LunchtalkVideoLink({ link, color }: { link: string; color: string }) {
  const t = useTranslations()

  return (
    <Typography variant="subtitle1">
      <a
        href={link}
        rel="noopener noreferrer"
        target="_blank"
        style={{ color, textDecoration: 'none' }}
        onClick={() =>
          push(['trackEvent', 'Lunchtalks', 'Video Link clicked', link])
        }
      >
        <b>&gt;</b> {t('lunchtalks.linkToVideo')}
      </a>
    </Typography>
  )
}

export default LunchtalkVideoLink
