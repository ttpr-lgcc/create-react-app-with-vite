import { useState, useEffect } from "react";

function CatFact() {
    const [fact, setFact] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchFact = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("https://catfact.ninja/fact");
            if (!res.ok) throw new Error("Failed to fetch");
            const data = await res.json();
            setFact(data.fact);
        } catch (err) {
            setError("Couldn't fetch a cat fact. Try again!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFact();
    }, []);

    return (
        <div className="cat-fact-card">
            <h2>🐱 Cat Fact of the Day</h2>
            {loading && <p className="cat-fact-text">Fetching a fact...</p>}
            {error && <p className="cat-fact-error">{error}</p>}
            {!loading && !error && <p className="cat-fact-text">{fact}</p>}
            <button onClick={fetchFact} disabled={loading} className="cat-fact-btn">
                {loading ? "Loading..." : "New Fact"}
            </button>
        </div>
    );
}

export default CatFact;