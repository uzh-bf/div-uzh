import {
  getStaticPathsSingleSite,
  getStaticPropsLocale,
} from '../../../lib/util'
export { default } from '../../vis/drawn-icons'
export const getStaticProps = getStaticPropsLocale()
export const getStaticPaths = getStaticPathsSingleSite()
