import {
  getStaticPathsSingleSite,
  getStaticPropsLanguage,
} from '../../../lib/util'
export { default } from '../../vis/animaker'
export const getStaticProps = getStaticPropsLanguage()
export const getStaticPaths = getStaticPathsSingleSite()
