import React from "react"
import Grid from "@material-ui/core/Grid"
import { IconTile } from "./IconDialog"
import { getBundle } from "./collection/iconBundler"
import { TextContentRow } from "../content/ContentRow"

const IconsGrid = () => {
  let icons = getBundle()
  return (
    <Grid container>
      {icons.map(icon => (<Grid item xs={12} sm={6} md={4} lg={3}><IconTile icon={icon}/></Grid>))}
    </Grid>
  )
}

const IconsView = () => {
  return (
    <>
      <TextContentRow key={"Desc"} desc={"Über die Icons"}
                      content={
                        <>
                          Die Icons wurden von Petra Dollinger der Abteilung Visuelle Gestaltung der Zentralen
                          Informatik der Universität Zürich für das Projekt “Digitale Visualisierung zur Verbesserung
                          der Hochschullehre” gestaltet. Das Copyright liegt bei Universität Zürich, Zentrale
                          Informatik, MELS/SIVIC und muss bei einem Einsatz ausserhalb der Lehre und Forschung an der
                          Universität Zürich angegeben werden.
                          <br/>
                          <br/>
                          Im Verlauf des Jahres 2020 werden noch weitere Icons hinzukommen. Alle Icons können im SVG-
                          und PNG-Format in diversen Farben heruntergeladen werden.
                        </>
                      }/>
      <TextContentRow key={"Grid"} desc={"Die Icons"} content={<IconsGrid/>}/>
    </>)
}

export default IconsView