import {
  getStaticPathsSingleSite,
  getStaticPropsLocale,
} from '../../../lib/util'
export { default } from '../../vis/doodly'
export const getStaticProps = getStaticPropsLocale()
export const getStaticPaths = getStaticPathsSingleSite()
