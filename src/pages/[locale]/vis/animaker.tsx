import {
  getStaticPathsSingleSite,
  getStaticPropsLocale,
} from '../../../lib/util'
export { default } from '../../vis/animaker'
export const getStaticProps = getStaticPropsLocale()
export const getStaticPaths = getStaticPathsSingleSite()
