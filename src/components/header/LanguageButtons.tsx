import { Box, MenuItem, Typography } from '@mui/material'
import Link from 'next/link'

function LanguageButtons({
  link,
  locale,
  isMobile,
}: {
  link: string
  locale: string
  isMobile: boolean
}) {
  if (!isMobile) {
    return (
      <>
        <Link
          href={locale === 'de' ? `/en${link}` : `/de${link}`}
          passHref
          legacyBehavior
        >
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
            <Typography
              color="primary"
              style={{
                paddingBottom: '6px',
                paddingTop: '6px',
                boxShadow: window.location.pathname.includes('/de')
                  ? '0px 1px white'
                  : '',
                marginRight: '4px',
              }}
            >
              DE
            </Typography>
            <Typography
              color="primary"
              style={{ paddingBottom: '6px', paddingTop: '6px' }}
            >
              /
            </Typography>
            <Typography
              color="primary"
              sx={{
                paddingBottom: '6px',
                paddingTop: '6px',
                boxShadow: window.location.pathname.includes('/en')
                  ? '0px 1px white'
                  : '',
                marginLeft: '4px',
              }}
            >
              EN
            </Typography>
          </Box>
        </Link>
      </>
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
          <Typography
            sx={{
              paddingBottom: '2px',
              boxShadow: window.location.pathname.includes('/de')
                ? '0 1px 0 0 black'
                : '',
              marginRight: '4px',
            }}
          >
            DE
          </Typography>
          <Typography>/</Typography>
          <Typography
            sx={{
              paddingBottom: '2px',
              boxShadow: window.location.pathname.includes('/en')
                ? '0 1px 0 0 black'
                : '',
              marginLeft: '4px',
            }}
          >
            EN
          </Typography>
        </MenuItem>
      </Box>
    </Link>
  )
}

export default LanguageButtons
