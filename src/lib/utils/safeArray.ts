export const safeArray = <T>(v: any): T[] => (Array.isArray(v) ? v : []);
