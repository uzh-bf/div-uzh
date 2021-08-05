import * as Util from '../../../lib/util'

export {
  ColumnBlock,
  ContactHint,
  default,
  getStaticPaths,
  GridBlock,
  GridContent,
  MultiColumnBlock,
  TextBlock,
} from '../../simplesites/[slug]'
export const getStaticProps = Util.getStaticProps('simplesites', true)
