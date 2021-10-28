import { Box, CardActionArea, Chip, Grow, Typography } from '@material-ui/core'
import Link from 'next/link'
import React from 'react'
import { pickColor } from '../../lib/colorPicker'

interface GridTileProps {
  data: any
  pathFolder: string
  filterContent: any
  filterCategories: any
  language: string
}
function GridTile({
  data,
  pathFolder,
  filterContent,
  filterCategories,
  language,
}: GridTileProps) {
  const mainCategory = filterCategories.filter(
    (categories: any) => categories.mainfilter === true
  )
  const chips = filterContent
    .filter(
      (filterItem: any) => filterItem.filterCategory == mainCategory[0].name
    )
    .filter((filter: any) => {
      return data.filterAttributes.indexOf(filter.name) !== -1
    })
    .map((filter: any) => filter.display_name)

  // hardcoded Link for UZH-Icons-Tile (redirects do not work for this usecase) - only for div-Website needed
  let link = ''
  if (data.title.replace(/\s+/g, '-').toLowerCase() === 'uzh-icons') {
    link = language + '/' + 'uzh_icons'
  } else {
    link =
      language +
      '/' +
      pathFolder +
      '/' +
      data.title.replace(/\s+/g, '-').toLowerCase()
  }

  return (
    <Link href={link}>
      <Grow in={true} mountOnEnter unmountOnExit>
        <Box
          style={{
            background: pickColor(data.title),
            width: '100%',
            paddingTop: '100%',
            position: 'relative',
          }}
        >
          <CardActionArea
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
            }}
          >
            <Box height="100%" padding="48px 16px 16px 16px">
              <Typography
                variant="h2"
                color="primary"
                style={{ marginBottom: 13 }}
              >
                {data.title}
              </Typography>
              <Typography
                variant="subtitle2"
                color="primary"
                style={{ marginBottom: 17 }}
              >
                {data.subtitle}
              </Typography>
              {chips.map((chip: any) => (
                <Chip
                  key={chip}
                  style={{
                    borderRadius: '8px',
                    marginRight: '8px',
                    marginBottom: '8px',
                    cursor: 'pointer',
                  }}
                  label={chip}
                  variant="outlined"
                  color="primary"
                />
              ))}
            </Box>
          </CardActionArea>
        </Box>
      </Grow>
    </Link>
  )
}

export default GridTile
