import { Grid2, Typography } from '@mui/material'
import ParsedText from '../../lib/mdxParser'
import useTheme from '../../lib/useTheme'

function ColumnBlock({
  content,
  color,
}: {
  content: {
    title: string
    link?: string | null
    description: string
  }
  color: string
}) {
  const theme = useTheme()

  return (
    <Grid2 container spacing={2}>
      <Grid2 key={content.title}>
        <Typography variant="body1">
          <b>{content.title}</b>{' '}
        </Typography>
        {content.link != null ? (
          <Grid2 key={`${content.title}content`}>
            <div style={theme.typography.body1}>
              <ParsedText content={content.description} />
              <a
                href={content.link}
                style={{
                  color,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  fontSize: 17,
                }}
              >
                <b>&gt;</b> Link
              </a>
            </div>
          </Grid2>
        ) : (
          <Grid2 key={`${content.title}content`}>
            <Typography variant="body1">
              {content.description}
              <br />
            </Typography>
          </Grid2>
        )}
      </Grid2>
    </Grid2>
  );
}

export default ColumnBlock
