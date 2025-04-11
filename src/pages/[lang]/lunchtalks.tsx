import { getStaticPathsSingleSite, getStaticPropsFolders } from '../../lib/util'
export { default } from '../lunchtalks'
export const getStaticPaths = getStaticPathsSingleSite()
export const getStaticProps = getStaticPropsFolders(['blogposts'])
