export function toggleEventType(
  selected: ReadonlyArray<string>,
  name: string,
): string[] {
  return selected.includes(name)
    ? selected.filter((entry) => entry !== name)
    : [...selected, name];
}
