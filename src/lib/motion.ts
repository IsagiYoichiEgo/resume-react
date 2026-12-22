const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function scrollProgress(scrollY: number, documentHeight: number, viewportHeight: number) {
  const travel = documentHeight - viewportHeight;
  if (!Number.isFinite(scrollY) || !Number.isFinite(travel) || travel <= 0) return 0;
  return clamp(scrollY / travel);
}

// Hand off to the larger spider when the contact scene reaches the reader.
export function companionOpacity(contactTop: number, viewportHeight: number) {
  if (!Number.isFinite(contactTop) || !Number.isFinite(viewportHeight) || viewportHeight <= 0) return 1;
  return clamp((contactTop / viewportHeight - 0.52) / 0.2);
}
