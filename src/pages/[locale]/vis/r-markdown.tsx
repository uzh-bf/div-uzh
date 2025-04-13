import {
  getStaticPathsSingleSite,
  getStaticPropsLocale,
} from '../../../lib/util'
export { default } from '../../vis/r-markdown'
export const getStaticProps = getStaticPropsLocale()
export const getStaticPaths = getStaticPathsSingleSite()
