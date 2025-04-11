import {
  getStaticPathsSingleSite,
  getStaticPropsLanguage,
} from '../../../lib/util'
export { default } from '../../vis/r-markdown'
export const getStaticProps = getStaticPropsLanguage()
export const getStaticPaths = getStaticPathsSingleSite()
