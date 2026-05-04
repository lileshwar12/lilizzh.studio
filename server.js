const express = require("express");
const cors = require("cors");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = 5000;
const dataDir = path.join(__dirname, "data");
const dataFile = path.join(dataDir, "inquiries.json");

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

function isValid(payload) {
  return (
    payload &&
    typeof payload.fullName === "string" &&
    payload.fullName.trim().length >= 2 &&
    typeof payload.email === "string" &&
    payload.email.includes("@") &&
    typeof payload.phone === "string" &&
    payload.phone.trim().length >= 7 &&
    typeof payload.requestType === "string" &&
    payload.requestType.trim().length > 0 &&
    typeof payload.message === "string" &&
    payload.message.trim().length >= 10
  );
}

async function readInquiries() {
  try {
    const content = await fs.readFile(dataFile, "utf8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

app.post("/api/inquiries", async (req, res) => {
  const payload = req.body;
  if (!isValid(payload)) {
    return res.status(400).json({ message: "Please fill valid details." });
  }

  const record = {
    id: Date.now().toString(),
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    company: typeof payload.company === "string" ? payload.company.trim() : "",
    requestType: payload.requestType.trim(),
    message: payload.message.trim(),
    createdAt: new Date().toISOString(),
  };

  const existing = await readInquiries();
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify([...existing, record], null, 2));

  return res.status(201).json({ message: "Inquiry saved.", record });
});

app.get("/api/inquiries", async (_req, res) => {
  const existing = await readInquiries();
  return res.status(200).json(existing);
});

app.listen(PORT, () => {
  console.log(`Portfolio backend running on http://localhost:${PORT}`);
});
