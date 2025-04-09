import { Box, CardActionArea, Chip, Grow, Typography } from '@material-ui/core'
import Link from 'next/link'
import React from 'react'
import pickColor from '../../lib/colorPicker'
import {
  MediaFilter,
  MediaFilterCategory,
  MediaPage,
  ToolFilter,
  ToolFilterCategory,
  ToolPage,
} from '../../lib/types'

function GridTile({
  page,
  pathFolder,
  filterContent,
  filterCategories,
  language,
}: {
  page: MediaPage | ToolPage
  pathFolder: string
  filterContent: MediaFilter[] | ToolFilter[]
  filterCategories: MediaFilterCategory[] | ToolFilterCategory[]
  language: string
}) {
  const mainCategory = filterCategories.filter(
    (categories) => categories.mainfilter === true
  )
  const chips = filterContent
    .filter((filterItem) => filterItem.filterCategory === mainCategory[0].name)
    .filter((filter) => page.filterAttributes?.indexOf(filter.name) !== -1)
    .map((filter) => filter.display_name)

  // hardcoded Link for UZH-Icons-Tile (redirects do not work for this usecase) - only for div-Website needed
  let link = ''
  if (page.title.replace(/\s+/g, '-').toLowerCase() === 'uzh-icons') {
    link = `${language}/uzh_icons`
  } else {
    link = `${language}/${pathFolder}/${page.title
      .replace(/\s+/g, '-')
      .toLowerCase()}`
  }

  return (
    <Link href={link} passHref>
      <Grow in mountOnEnter unmountOnExit>
        <Box
          style={{
            background: pickColor(page.title),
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
                {page.title}
              </Typography>
              <Typography
                variant="subtitle2"
                color="primary"
                style={{ marginBottom: 17 }}
              >
                {page.subtitle}
              </Typography>
              {chips.map((chip) => (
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
