import { useEffect, useState } from "react";
import App from "../App";

export default function Auth() {
    const [status, setStatus] = useState("loading");
    const [subscribing, setSubscribing] = useState(false);

    const checkStatus = async () => {
        try {
            const res = await fetch("http://localhost:4000/status");
            const data = await res.json();
            setStatus(data.active ? "active" : "inactive");
        } catch (err) {
            console.error("Gagal fetch status:", err);
            setStatus("inactive");
        }
    };

    const subscribe = async () => {
        setSubscribing(true);
        try {
            await fetch("http://localhost:4000/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ days: 7 }),
            });
            setStatus("active"); // langsung tampilkan dashboard
        } catch (err) {
            console.error("Subscription failed:", err);
            alert("Subscription failed, please try again.");
        } finally {
            setSubscribing(false);
        }
    };

    useEffect(() => {
        checkStatus();
    }, []);

    if (status === "loading") {
        return (
            <div className="h-screen flex items-center justify-center bg-gray-900 text-white">
                <div className="flex flex-col items-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-white"></div>
                    <p>Checking subscription...</p>
                </div>
            </div>
        );
    }

    if (status === "inactive") {
        return (
            <div className="h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full transition-all duration-300 hover:scale-105">
                    <h1 className="text-3xl font-bold mb-4 text-gray-900">DevTools Premium</h1>
                    <p className="mb-6 text-gray-600">
                        Subscribe to unlock developer tools and access the full dashboard.
                    </p>
                    <button
                        onClick={subscribe}
                        disabled={subscribing}
                        className={`w-full py-3 rounded-xl font-semibold text-white ${subscribing
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                            } transition-all duration-200`}
                    >
                        {subscribing ? "Subscribing..." : "Subscribe 7 Days"}
                    </button>
                </div>
            </div>
        );
    }

    // Jika aktif, tampilkan dashboard langsung
    return <App />;
}
