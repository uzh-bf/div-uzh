import React from 'react'
import { Link } from 'gatsby'
import { Box, CardActionArea, Chip, Grow, Typography } from '@material-ui/core'
import { cleanupURL } from '../../lib/urlCleaner'
import { pickColor } from '../../lib/colorPicker'

function GridTile(props) {
  let data = props.data
  let link =
    data.name === 'UZH Icons' ? '/uzh_icons' : '/' + cleanupURL(data.name) // unseren custom Tile nicht auf eine generierte seite schicken
  return (
    <Link to={link} style={{ textDecoration: 'none' }}>
      <Grow in={true} mountOnEnter unmountOnExit>
        <Box
          style={{
            background: pickColor(data.name),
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
              <Typography variant="h2" color="primary">
                {data.name}
              </Typography>
              <br />
              <Typography variant="subtitle2" color="primary">
                {data.descshort}
              </Typography>
              <br />
              {props.chips.map((chip) => (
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
