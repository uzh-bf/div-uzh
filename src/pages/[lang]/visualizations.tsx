import {
  getStaticPathsSingleSite,
  getStaticPropsLanguage,
} from '../../lib/util'
export { default } from '../visualizations'
export const getStaticProps = getStaticPropsLanguage()
export const getStaticPaths = getStaticPathsSingleSite()
