export async function mapAsync<T, R>(
  iterable: Iterable<T> | ArrayLike<T>,
  asyncMapper: (item: T, index?: number) => Promise<R>,
): Promise<R[]> {
  return Promise.all(Array.from(iterable).map(asyncMapper))
}

export async function mapAndExistsAsync<T, R>(
  iterable: Iterable<T> | ArrayLike<T>,
  asyncMapper: (item: T, index?: number) => Promise<R>,
): Promise<NonNullable<R>[]> {
  return mapAsync(iterable, asyncMapper).then((results) =>
    results.filter((result) => result != null),
  )
}
