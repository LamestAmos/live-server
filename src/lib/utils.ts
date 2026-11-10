export async function tryCatch<T>(
  promise: Promise<T>,
  onfinally?: () => void,
): Promise<[Error] | [null, T]> {
  try {
    const result = await promise;
    return [null, result];
  } catch (error: any) {
    return [error];
  } finally {
    onfinally?.();
  }
}
