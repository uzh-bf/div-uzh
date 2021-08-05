import React from 'react'
import './src/styles/global.css'

import Store from './src/state/Store'

const wrapRootElement = ({ element }) => <Store>{element}</Store>
export { wrapRootElement }
