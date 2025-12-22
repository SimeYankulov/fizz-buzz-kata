export const createRange = (limit: number): number[] => [...new Array(limit)].map((_, index) => index + 1);
