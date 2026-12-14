export function sectionLink(hash) {
  const id = String(hash).replace(/^#/, '')
  return { pathname: '/', hash: id }
}