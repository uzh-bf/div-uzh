function hashCode(str: string) {
  let hash = 0
  for (let i = 0; i < str.length; i += 1) {
    // eslint-disable-next-line no-bitwise
    hash = str.charCodeAt(i) + ((hash << 1) - hash)
  }
  return Math.abs(hash)
}

function pickColor(str: string) {
  const i = hashCode(str)
  const colors = [
    '#DB8EBA',
    '#D57DA9',
    '#DC8BB6',
    '#8F507B',
    '#E69AC1',
    '#8E5288',
    '#A9649D',
    '#EE9CC8',
    '#D17FAF',
    '#F088A5',
  ]
  return colors[i % colors.length]
}

export default pickColor
