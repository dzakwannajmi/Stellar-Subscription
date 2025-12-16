import { useState, useEffect } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("home");

    const menuItems = [
        { name: "Home", href: "#home" },
        { name: "API Tester", href: "#api-tester" },
        { name: "Smart Contract", href: "#smart-contract" },
        { name: "Gas Estimator", href: "#gas-estimator" },
        { name: "Tips & Docs", href: "#tips-docs" },
    ];

    // Scroll spy
    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 120; // offset for navbar height
            menuItems.forEach((item) => {
                const section = document.getElementById(item.href.slice(1));
                if (section) {
                    const top = section.offsetTop;
                    const bottom = top + section.offsetHeight;
                    if (scrollPos >= top && scrollPos < bottom) {
                        setActive(item.href.slice(1));
                    }
                }
            });
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleClick = (e, href) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
    };

    return (
        <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex justify-center items-center h-16 space-x-8">
                    {menuItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => handleClick(e, item.href)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${active === item.href.slice(1)
                                ? "text-indigo-400 bg-gray-700"
                                : "hover:text-indigo-300 hover:bg-gray-800"
                                }`}
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex justify-center py-2">
                    <button onClick={() => setOpen(!open)} className="focus:outline-none">
                        {open ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {open && (
                    <div className="md:hidden bg-gray-900 px-6 py-4 space-y-2 flex flex-col items-center">
                        {menuItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => handleClick(e, item.href)}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${active === item.href.slice(1)
                                    ? "text-indigo-400 bg-gray-700"
                                    : "hover:text-indigo-300 hover:bg-gray-800"
                                    }`}
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}
