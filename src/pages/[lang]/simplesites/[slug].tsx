import * as Util from '../../../lib/util'

export { default, getStaticPaths } from '../../simplesites/[slug]'
export const getStaticProps = Util.getStaticProps('simplesites', true)
