export function asset(path: string) {
  return `/${path
    .replace(/^\/+/, "")
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/")}`;
}
