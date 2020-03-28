import React, { createRef, useState } from "react"
import { Button, Typography } from "@material-ui/core"

export function FileInput(props) {
  const [filename, setFilename] = useState("Kein Anhang")
  const fileRef = createRef()

  const handleChange = (event) => {
    console.log(fileRef.current.files[0])
    setFilename(fileRef.current.files[0].name)
  }

  return (
    <>
      <label htmlFor="input-file">
        <Button variant="contained" component="span" disableElevation>Anhang</Button> <Typography
        style={{ display: "inline-block" }}>{filename}</Typography>
      </label>
      <input accept="image/*" id="input-file" type="file" ref={fileRef} style={{ display: "none" }}
             onChange={handleChange}/>
    </>
  )
}