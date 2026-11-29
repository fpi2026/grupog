/** Prefix root-relative URLs with Astro's configured deployment base. */
export function withBasePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

/** Apply the deployment base to local URLs nested in content data. */
export function withBasePaths<T>(value: T): T {
  if (typeof value === 'string') return withBasePath(value) as T;
  if (Array.isArray(value)) return value.map(withBasePaths) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, withBasePaths(item)]),
    ) as T;
  }
  return value;
}
