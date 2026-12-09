// For searching: lowercased, without diacritics ("Éditer" matches "edit").
export const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase()
