import {
  getStaticPathsSingleSite,
  getStaticPropsLanguage,
} from '../../../lib/util'
export { default } from '../../vis/h5p-animations'
export const getStaticProps = getStaticPropsLanguage()
export const getStaticPaths = getStaticPathsSingleSite()
