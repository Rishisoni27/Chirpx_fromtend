import { useState, useEffect, useCallback } from 'react';

/**
 * useFetch – fetches data from a URL and provides loading, error, and data.
 * @param {string} url The endpoint to fetch.
 * @param {object} [options] Fetch API options.
 * @returns {{ data: any, loading: boolean, error: any, refetch: () => void }}
 */
export default function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(() => {
    if (!url) return;
    setLoading(true);
    setError(null);
    fetch(url, options)
      .then((res) => {
        if (!res.ok) throw new Error(`Network response was not ok: ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url, JSON.stringify(options)]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
