import * as Util from '../../lib/util'

export { default } from '../lunchtalks'
export const getStaticPaths = Util.getStaticPathsSingleSite()
export const getStaticProps = Util.getStaticPropsFolders(['blogposts'], true)
