export { default } from '../index'
import * as Util from '../../lib/util'
export const getStaticPaths = Util.getStaticPathsSingleSite()
export const getStaticProps = Util.getStaticPropsFolders(
  [
    'mediafiltercategories',
    'mediafilter',
    'toolfiltercategories',
    'toolfilter',
    'mediapages',
    'toolpages',
  ],
  true
)
