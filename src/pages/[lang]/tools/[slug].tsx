import * as Util from '../../../lib/util'

export { default, getStaticPaths } from '../../tools/[slug]'
export const getStaticProps = Util.getStaticProps('toolpages', true)
