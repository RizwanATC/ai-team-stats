export function fmtNum(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(n >= 10000000 ? 0 : 1).replace(/\.0$/, '') + 'M'
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'K'
  return String(n)
}

export function fmtFull(n: number): string {
  return n.toLocaleString('en-US')
}

export function hue(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) h = ((h * 31 + str.charCodeAt(i)) >>> 0)
  return h % 360
}
