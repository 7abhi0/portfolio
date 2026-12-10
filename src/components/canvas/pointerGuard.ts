import type { ThreeEvent } from "@react-three/fiber";

/** Prevent 3D raycast hits when the pointer event originated on an interactive HTML overlay. */
export function isOverHtmlOverlay(
  event: ThreeEvent<PointerEvent | MouseEvent>
): boolean {
  const target = event.nativeEvent.target;
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest("a, button, [role='dialog'], header, .glass-card")
  );
}
