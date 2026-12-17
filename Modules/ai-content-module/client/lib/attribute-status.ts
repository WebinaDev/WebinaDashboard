export function matchesAttributeStatus(filter: string, mapped: boolean, draft: boolean, selected: boolean): boolean {
  switch (filter) {
    case 'mapped': return mapped
    case 'unmapped': return !mapped
    case 'untouched': return !mapped && !draft
    case 'draft': return draft
    case 'selected': return selected
    case 'unselected': return !selected
    default: return true
  }
}
