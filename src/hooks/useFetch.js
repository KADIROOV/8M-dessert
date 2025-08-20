import { useEffect, useState } from "react"

export const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        const getData = async () => {
            try {
                setLoading(true);
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error("Something went wrong while fetching data!");
                }
                const data = await res.json()
                setData(data);
            }
            catch (error) {
                setError(error.message)
            }
            finally {
                setLoading(false)
            }
        }
        getData()
    }, [url])
    return { data, loading, error };
}