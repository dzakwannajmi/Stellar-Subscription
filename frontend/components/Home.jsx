import { motion } from "framer-motion";

export default function Home({ username = "Developer" }) {
    const cardStyle =
        "bg-gradient-to-br from-gray-800 to-gray-700 p-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300";

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.15,
                duration: 0.5,
                ease: "easeOut",
            },
        }),
    };

    const cards = [
        {
            title: "API Tester",
            desc: "Test your endpoints and see live responses directly from Stellar smart contracts.",
        },
        {
            title: "Smart Contract Helper",
            desc: "Deploy, interact, and manage your Soroban smart contracts easily.",
        },
        {
            title: "Gas Estimator",
            desc: "Estimate transaction fees before sending, so you can optimize your operations.",
        },
        {
            title: "Tips & Docs",
            desc: "Learn best practices, read docs, and improve your smart contract development workflow.",
        },
    ];

    return (
        <div className="py-12 px-6 max-w-3xl mx-auto space-y-10">
            {/* Header */}
            <h1 className="text-3xl font-bold mb-2 text-white text-center">
                Welcome, {username}!
            </h1>
            <p className="text-gray-300 text-center text-base">
                This is your DevTools dashboard. Access all your developer tools, test APIs, and manage smart contracts on Stellar.
            </p>

            {/* Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
                {cards.map((card, i) => (
                    <motion.div
                        key={i}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={cardVariants}
                        className={cardStyle}
                    >
                        <h2 className="text-xl font-semibold mb-1 text-white">{card.title}</h2>
                        <p className="text-gray-300 text-sm">{card.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
