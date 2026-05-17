import { useState, useEffect } from "react";

interface FetchResponse<T> {
    data: T | null;
    error: Error | null;
    loading: boolean;
}

const useFetch = <T>(url: string): FetchResponse<T> => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const [prevUrl, setPrevUrl] = useState('');

    if (url !== prevUrl) {
        setLoading(true);
        setError(null);
        setPrevUrl(url);
        setData(null);
    }

    useEffect(() => {
        fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error('Could not fetch data');
                return res.json();
            })
            .then((data) => {
                setData(data);
                setError(null);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => setLoading(false));
    }, [url]);

    return { data, loading, error };
};

export default useFetch;
