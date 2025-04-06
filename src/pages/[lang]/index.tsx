import * as Util from '../../lib/util'

export { default } from '../index'
export const getStaticPaths = Util.getStaticPathsSingleSite()
export const getStaticProps = Util.getStaticPropsFolders([
  'mediafiltercategories',
  'mediafilter',
  'toolfiltercategories',
  'toolfilter',
  'mediapages',
  'toolpages',
])
