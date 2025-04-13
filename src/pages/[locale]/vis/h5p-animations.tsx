import {
  getStaticPathsSingleSite,
  getStaticPropsLocale,
} from '../../../lib/util'
export { default } from '../../vis/h5p-animations'
export const getStaticProps = getStaticPropsLocale()
export const getStaticPaths = getStaticPathsSingleSite()
