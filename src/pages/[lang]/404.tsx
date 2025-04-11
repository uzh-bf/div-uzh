import {
  getStaticPathsSingleSite,
  getStaticPropsLanguage,
} from '../../lib/util'

export { default } from '../404'
export const getStaticProps = getStaticPropsLanguage()
export const getStaticPaths = getStaticPathsSingleSite()
