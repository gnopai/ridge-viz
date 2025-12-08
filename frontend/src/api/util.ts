export const staticHeaders = {
  'content-type': 'application/json',
  accept: 'application/json',
};

export const handleResponse = async <T>(response: Response): Promise<T> => {
  const json = await response.json();
  if (!response.ok) {
    const error = json?.error ?? 'Unknown error';
    throw new Error(`Request failed: ${error}`);
  }
  return json;
}
