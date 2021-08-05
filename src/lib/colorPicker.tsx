export function pickColor(str: string) {
  var i = hashCode(str)
  var colors = [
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

function hashCode(str: string) {
  var hash = 0
  for (var i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 97) - hash)
  }
  return Math.abs(hash)
}
