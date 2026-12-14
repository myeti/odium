// For searching: lowercased, without combining diacritics ("Éditer" matches
// "edit", while standalone spacing characters like `^` and `` ` `` stay intact).
export const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase()
