export { default, DEFAULT_LANG, Posts } from '../lunchtalks'
import * as Util from '../../lib/util'
export const getStaticPaths = Util.getStaticPathsSingleSite()
export const getStaticProps = Util.getStaticPropsFolders(['blogposts'], true)
