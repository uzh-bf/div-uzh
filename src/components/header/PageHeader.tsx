import { Box, Chip, Typography } from '@mui/material'
import Link from 'next/link'
import { useTranslationContext } from '../../lib/TranslationContext'
import useTranslations from '../../lib/useTranslations'
import PageMenu from './Menu'

function Header({ tag, link }: { tag: string; link: string }) {
  const t = useTranslations()
  const { locale } = useTranslationContext()

  return (
    <>
      <Box marginTop="40px">
        <Box display="flex" marginBottom="10px">
          <Chip
            className="rounded-md"
            label={tag}
            variant="outlined"
            color="primary"
          />
          <Box flexGrow={1} />
          <PageMenu link={link} />
        </Box>
        <Box display="flex">
          <Link href={`/${locale}`} passHref legacyBehavior>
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
