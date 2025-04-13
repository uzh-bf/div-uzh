import { getStaticPathsSingleSite, getStaticPropsLocale } from '../../lib/util'

export { default } from '../404'
export const getStaticProps = getStaticPropsLocale()
export const getStaticPaths = getStaticPathsSingleSite()
