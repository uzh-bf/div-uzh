import { getStaticPathsSingleSite, getStaticPropsFolders } from '../../lib/util'
export { default } from '../index'
export const getStaticPaths = getStaticPathsSingleSite()
export const getStaticProps = getStaticPropsFolders([
  'mediafiltercategories',
  'mediafilter',
  'toolfiltercategories',
  'toolfilter',
  'mediapages',
  'toolpages',
])
