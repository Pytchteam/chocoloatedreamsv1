import express from "express";
import { createServer as createViteServer } from "vite";
import { WebSocketServer, WebSocket } from "ws";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store (Reset on restart since Firebase was declined)
  const store = {
    votes: {
      "St. James": 12,
      "Manchester": 8,
      "Portland": 15,
      "St. Ann": 20,
    },
    reviews: [
      {
        id: "1",
        productId: "limited-ruby-box",
        user: "Sarah B.",
        comment: "The Ruby Chocolate is absolutely divine. A perfect Mothers Day gift!",
        rating: 5,
        date: new Date().toISOString(),
      }
    ],
    inquiries: []
  };

  // API Routes
  app.get("/api/votes", (req, res) => {
    res.json(store.votes);
  });

  app.post("/api/votes", (req, res) => {
    const { area } = req.body;
    if (area) {
      store.votes[area] = (store.votes[area] || 0) + 1;
      broadcast({ type: "VOTE_UPDATE", data: store.votes });
      res.json({ success: true, votes: store.votes });
    } else {
      res.status(400).json({ error: "Area is required" });
    }
  });

  app.get("/api/reviews/:productId", (req, res) => {
    const filtered = store.reviews.filter(r => r.productId === req.params.productId);
    res.json(filtered);
  });

  app.post("/api/reviews", (req, res) => {
    const { productId, user, comment, rating } = req.body;
    const newReview = {
      id: uuidv4(),
      productId,
      user: user || "Anonymous",
      comment,
      rating: rating || 5,
      date: new Date().toISOString(),
    };
    store.reviews.push(newReview);
    res.json(newReview);
  });

  app.post("/api/inquire", (req, res) => {
    const inquiry = { id: uuidv4(), ...req.body, status: "pending", date: new Date().toISOString() };
    store.inquiries.push(inquiry);
    // In a real app, this might send an email or internal notification
    res.json({ success: true, message: "Inquiry received. We'll be in touch via WhatsApp soon." });
  });

  // Vite integration
  const httpServer = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  // WebSocket for real-time voting
  const wss = new WebSocketServer({ server: httpServer });
  const clients = new Set<WebSocket>();

  wss.on("connection", (ws) => {
    clients.add(ws);
    ws.on("close", () => clients.delete(ws));
    // Send initial state
    ws.send(JSON.stringify({ type: "INITIAL_VOTES", data: store.votes }));
  });

  function broadcast(payload: any) {
    const message = JSON.stringify(payload);
    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

startServer();
