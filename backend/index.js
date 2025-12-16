import express from "express";
import cors from "cors";
import { exec } from "child_process";
import path from "path";

const app = express();

// ✅ Serve static files (misal favicon)
app.use(express.static(path.join(process.cwd(), "public")));

// ✅ Middleware CORS untuk semua origin frontend dev
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000"], // Vite & React
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    credentials: true, // kalau pakai cookie/session
}));

app.use(express.json());

// ✅ Route untuk favicon (hilangkan CSP error)
app.get("/favicon.ico", (req, res) => res.status(204).end());

// ✅ Route dummy DevTools JSON
app.get('/.well-known/appspecific/com.chrome.devtools.json', (req, res) => {
    res.json({});
});

const CONTRACT_ID = "CCKDVRX4JEOWPMD4NS6OVWFOEGQ7CVXXJWNWTWV2YDAGOACNQQISFHOH";
const USER_ADDRESS = "GB6HEJH64KAT4MH77C6U2UATMTIVMVMQPKDJVGYDFCC7Q4SJNFW7CQHU";

// Endpoint subscribe
app.post("/subscribe", (req, res) => {
    const days = req.body.days || 7;

    const cmd = `
stellar contract invoke \
  --id ${CONTRACT_ID} \
  --source alice \
  --network testnet \
  --send=yes \
  -- \
  subscribe \
  --user ${USER_ADDRESS} \
  --days ${days}
`;

    exec(cmd, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ error: stderr });
        }
        res.json({ success: true, output: stdout });
    });
});

// Endpoint status
app.get("/status", (req, res) => {
    const cmd = `
stellar contract invoke \
  --id ${CONTRACT_ID} \
  --source alice \
  --network testnet \
  -- \
  is_active \
  --user ${USER_ADDRESS}
`;

    exec(cmd, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ error: stderr });
        }
        res.json({ active: stdout.includes("true") });
    });
});

// Jalankan server
app.listen(4000, () => {
    console.log("Backend running on http://localhost:4000");
});
