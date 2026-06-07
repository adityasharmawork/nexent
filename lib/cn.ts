/** Join truthy class names. Tiny clsx — avoids a dependency. */
export function cn(
  ...parts: Array<string | false | null | undefined>
): string {
  return parts.filter(Boolean).join(" ");
}
