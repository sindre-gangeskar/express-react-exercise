import type { Color } from "./definitions";
export function applyColor(color: Color) {
  const colors: Record<Color, string> = {
    primary: "bg-blue-600 text-blue-50 hover:bg-blue-900 active:bg-blue-950",
    secondary: "bg-indigo-600 text-indigo-50 hover:bg-indigo-900 active:bg-indigo-950",
    success: "bg-green-600 text-green-50 hover:bg-green-900 active:bg-green-950",
    danger: "bg-red-600 text-red-50 hover:bg-red-900 active:bg-red-950",
    neutral: "bg-gray-600 text-white hover:bg-gray-900 active:bg-gray-950"
  }
  return colors[ color ] || colors.primary;
}