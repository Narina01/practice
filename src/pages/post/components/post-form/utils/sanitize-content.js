export const sanitizeContent = content =>
  content
    .replaceAll('&nbsp;', ' ')
    .replaceAll('<div><br></div>', '\n\n')
    .replaceAll('<br>', '\n')
    .replaceAll('</div>', '\n')
    .replaceAll('<div>', '')
    .replace(/\\n/g, '\n')
    .replace(/\n\s*\n/g, '\n\n')
    .trim()
