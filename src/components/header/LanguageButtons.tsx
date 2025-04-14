import { Box, MenuItem, Typography } from '@mui/material'
import { LanguageSwitcher } from 'next-export-i18n'
import Link from 'next/link'
import { useRouter } from 'next/router'

function LanguageButtons({
  link,
  locale,
  isMobile,
}: {
  link: string
  locale: string
  isMobile: boolean
}) {
  const router = useRouter()
  const selectedLanguage = router.query.lang ?? 'de'

  if (!isMobile) {
    return (
      <Box
        marginLeft="16px"
        display="flex"
        alignItems="center"
        component="a"
        sx={{
          textDecoration: 'none',
          cursor: 'pointer',
          padding: '0px 16px',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.05)',
          },
        }}
      >
        <LanguageSwitcher lang="de">
          <Typography
            color="primary"
            style={{
              paddingBottom: '6px',
              paddingTop: '6px',
              boxShadow: selectedLanguage === 'de' ? '0px 1px white' : '',
              marginRight: '4px',
            }}
          >
            DE
          </Typography>
        </LanguageSwitcher>
        <Typography
          color="primary"
          style={{ paddingBottom: '6px', paddingTop: '6px' }}
        >
          /
        </Typography>
        <LanguageSwitcher lang="en">
          <Typography
            color="primary"
            sx={{
              paddingBottom: '6px',
              paddingTop: '6px',
              boxShadow: selectedLanguage === 'en' ? '0px 1px white' : '',
              marginLeft: '4px',
            }}
          >
            EN
          </Typography>
        </LanguageSwitcher>
      </Box>
    )
  }

  return (
    <Link
      href={locale === 'de' ? `/en${link}` : `/de${link}`}
      passHref
      legacyBehavior
    >
      <Box>
        <MenuItem>
          <LanguageSwitcher lang="de">
            <Typography
              sx={{
                paddingBottom: '2px',
                boxShadow: selectedLanguage === 'de' ? '0 1px 0 0 black' : '',
                marginRight: '4px',
              }}
            >
              DE
            </Typography>
          </LanguageSwitcher>
          <Typography>/</Typography>
          <LanguageSwitcher lang="en">
            <Typography
              sx={{
                paddingBottom: '2px',
                boxShadow: selectedLanguage === 'en' ? '0 1px 0 0 black' : '',
                marginLeft: '4px',
              }}
            >
              EN
            </Typography>
          </LanguageSwitcher>
        </MenuItem>
      </Box>
    </Link>
  )
}

export default LanguageButtons
