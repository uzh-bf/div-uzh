import { Box, Chip, Typography } from '@mui/material'
import Link from 'next/link'
import useTranslations from '../../lib/useTranslations'
import PageMenu from './Menu'

function Header({
  tag,
  link,
  messages,
  locale,
}: {
  tag: string
  link: string
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  return (
    <>
      <Box marginTop="40px">
        <Box display="flex" marginBottom="10px">
          <Chip
            style={{ borderRadius: '8px' }}
            label={tag}
            variant="outlined"
            color="primary"
          />
          <Box flexGrow={1} />
          <PageMenu link={link} messages={messages} locale={locale} />
        </Box>
        <Box display="flex">
          <Link href="/" passHref legacyBehavior>
            <Typography variant="h1" color="primary">
              {t('title')}
            </Typography>
          </Link>
          <Box flexGrow={1} />
        </Box>
        <Typography variant="subtitle1" color="primary">
          {t('subtitle')}
        </Typography>
        <Box flexGrow={1} />
      </Box>
    </>
  )
}

export default Header
