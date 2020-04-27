import React from "react"
import { Vega } from "react-vega"
import spec from "./spec/cars.json"

function handleHover(...args) {
  console.log(args)
}

const signalListeners = { hover: handleHover }

const Test = () => (
  <Vega spec={spec} signalListeners={signalListeners}/>
)

export default Test