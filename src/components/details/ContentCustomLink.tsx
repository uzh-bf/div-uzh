import { Typography } from '@material-ui/core'

function ContentCustomLink({
  text,
  color,
  link,
}: {
  text: string
  color: string
  link: string
}) {
  return (
    <Typography variant="subtitle1">
      <a
        href={link}
        rel="noopener noreferrer"
        target="_blank"
        style={{ color, textDecoration: 'none' }}
      >
        <b>&gt;</b> {text}
      </a>
    </Typography>
  )
}

export default ContentCustomLink
