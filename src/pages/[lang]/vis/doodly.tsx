import {
  getStaticPathsSingleSite,
  getStaticPropsLanguage,
} from '../../../lib/util'
export { default } from '../../vis/doodly'
export const getStaticProps = getStaticPropsLanguage()
export const getStaticPaths = getStaticPathsSingleSite()
