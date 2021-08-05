import React from 'react'
import Store from './src/state/Store'

const wrapRootElement = ({ element }) => <Store>{element}</Store>
export { wrapRootElement }
