import * as Util from '../../../lib/util'

export { default, getStaticPaths } from '../../media/[slug]'
export const getStaticProps = Util.getStaticProps('mediapages', true)
