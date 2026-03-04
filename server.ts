import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("gold_exchange.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    image TEXT NOT NULL,
    description TEXT,
    isNew INTEGER DEFAULT 0,
    isBest INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    type TEXT NOT NULL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS config (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS gold_prices (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    nameEn TEXT NOT NULL,
    buyPrice INTEGER NOT NULL,
    sellPrice INTEGER NOT NULL,
    change TEXT NOT NULL,
    changeValue INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS international_prices (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    goldUsd REAL NOT NULL,
    silverUsd REAL NOT NULL,
    exchangeRate REAL NOT NULL
  );

  CREATE TABLE IF NOT EXISTS consultations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    content TEXT NOT NULL,
    preferredDate TEXT,
    status TEXT DEFAULT 'pending',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial data if empty
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (productCount.count <= 1) {
  // Clear existing to re-seed with full list if only the initial one exists
  db.prepare("DELETE FROM products").run();
  
  const insertProduct = db.prepare(`
    INSERT INTO products (id, name, category, price, image, description, isNew, isBest)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const sampleProducts = [
    {
      id: '1',
      name: '프리미엄 골드바 100g',
      category: '골드바',
      price: 12500000,
      image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
      description: '999.9% 순도의 국제 공인 골드바입니다. 투자 가치가 매우 높습니다.',
      isBest: 1,
      isNew: 0
    },
    {
      id: '2',
      name: '순금 골드바 37.5g (10돈)',
      category: '골드바',
      price: 4680000,
      image: 'https://images.unsplash.com/photo-1589750670744-dc963320c742?q=80&w=800&auto=format&fit=crop',
      description: '가장 대중적인 10돈 골드바입니다. 선물용 및 투자용으로 적합합니다.',
      isBest: 0,
      isNew: 1
    },
    {
      id: '3',
      name: '실버바 1kg',
      category: '실버바',
      price: 1450000,
      image: 'https://images.unsplash.com/photo-1618409399922-04197670bbd8?q=80&w=800&auto=format&fit=crop',
      description: '999.9% 순은 실버바입니다. 안정적인 자산 배분을 위해 추천합니다.',
      isBest: 1,
      isNew: 0
    },
    {
      id: 's1',
      name: '프리미엄 실버바 500g',
      category: '실버바',
      price: 750000,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
      description: '투자 입문용으로 적합한 500g 실버바입니다.',
      isBest: 0,
      isNew: 0
    },
    {
      id: 's2',
      name: '실버 코인 세트',
      category: '실버바',
      price: 320000,
      image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
      description: '수집 가치가 높은 한정판 실버 코인 세트입니다.',
      isBest: 0,
      isNew: 1
    },
    {
      id: '4',
      name: '아기 돌반지 3.75g (1돈)',
      category: '아기돌제품',
      price: 485000,
      image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=800&auto=format&fit=crop',
      description: '소중한 아이의 첫 생일을 축하하는 순금 돌반지입니다.',
      isBest: 1,
      isNew: 0
    },
    {
      id: 'b1',
      name: '아기 돌팔찌 11.25g (3돈)',
      category: '아기돌제품',
      price: 1420000,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
      description: '고급스러운 디자인의 순금 돌팔찌입니다.',
      isBest: 0,
      isNew: 0
    },
    {
      id: 'b2',
      name: '순금 아기 수저 세트',
      category: '아기돌제품',
      price: 980000,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
      description: '아이의 건강한 성장을 기원하는 순금 수저입니다.',
      isBest: 0,
      isNew: 1
    },
    {
      id: '5',
      name: '카드형 골드바 1g',
      category: '카드바',
      price: 145000,
      image: 'https://images.unsplash.com/photo-1589750670744-dc963320c742?q=80&w=800&auto=format&fit=crop',
      description: '지갑에 쏙 들어가는 카드 형태의 미니 골드바입니다.',
      isBest: 0,
      isNew: 0
    },
    {
      id: 'c1',
      name: '생일 축하 카드바 1.875g',
      category: '카드바',
      price: 265000,
      image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
      description: '특별한 날을 기념하는 메시지 카드형 골드바입니다.',
      isBest: 0,
      isNew: 1
    },
    {
      id: 'c2',
      name: '기업용 로고 카드바',
      category: '카드바',
      price: 0,
      image: 'https://images.unsplash.com/photo-1589750670744-dc963320c742?q=80&w=800&auto=format&fit=crop',
      description: '기업 홍보 및 근속 기념을 위한 맞춤형 카드바입니다.',
      isBest: 0,
      isNew: 0
    },
    {
      id: '6',
      name: '맞춤 제작 순금 메달',
      category: '맞춤제작',
      price: 0,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
      description: '고객님이 원하시는 디자인으로 제작해 드리는 커스텀 메달입니다. 가격은 상담 후 결정됩니다.',
      isBest: 0,
      isNew: 0
    },
  ];

  for (const p of sampleProducts) {
    insertProduct.run(p.id, p.name, p.category, p.price, p.image, p.description, p.isNew, p.isBest);
  }
}

const priceCount = db.prepare("SELECT COUNT(*) as count FROM gold_prices").get() as { count: number };
if (priceCount.count === 0) {
  const insertPrice = db.prepare(`
    INSERT INTO gold_prices (id, name, nameEn, buyPrice, sellPrice, change, changeValue)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertPrice.run('1', '순금 시세 (24K)', '24K Gold Price', 450000, 410000, 'up', 2500);
  insertPrice.run('2', '18K 시세', '18K Gold Price', 335000, 301000, 'up', 1800);
  insertPrice.run('3', '14K 시세', '14K Gold Price', 262000, 233000, 'down', 1200);
  insertPrice.run('4', '백금 시세', 'Platinum Price', 185000, 155000, 'none', 0);
  insertPrice.run('5', '은 시세', 'Silver Price', 5800, 4700, 'up', 50);

  db.prepare("INSERT INTO international_prices (id, goldUsd, silverUsd, exchangeRate) VALUES (1, 2150.45, 24.12, 1345.50)").run();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products);
  });

  app.get("/api/prices", (req, res) => {
    const goldPrices = db.prepare("SELECT * FROM gold_prices").all();
    const international = db.prepare("SELECT * FROM international_prices WHERE id = 1").get();
    res.json({ goldPrices, international });
  });

  app.post("/api/prices", (req, res) => {
    const { goldPrices, international } = req.body;
    
    const updateGold = db.prepare(`
      UPDATE gold_prices 
      SET buyPrice = ?, sellPrice = ?, change = ?, changeValue = ?
      WHERE id = ?
    `);
    
    const transaction = db.transaction((prices, inter) => {
      for (const p of prices) {
        updateGold.run(p.buyPrice, p.sellPrice, p.change, p.changeValue, p.id);
      }
      db.prepare(`
        UPDATE international_prices 
        SET goldUsd = ?, silverUsd = ?, exchangeRate = ?
        WHERE id = 1
      `).run(inter.goldUsd, inter.silverUsd, inter.exchangeRate);
    });

    transaction(goldPrices, international);
    res.json({ success: true });
  });

  app.post("/api/products", (req, res) => {
    const { id, name, category, price, image, description, isNew, isBest } = req.body;
    const insert = db.prepare(`
      INSERT INTO products (id, name, category, price, image, description, isNew, isBest)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insert.run(id || Math.random().toString(36).substr(2, 9), name, category, price, image, description, isNew ? 1 : 0, isBest ? 1 : 0);
    res.json({ success: true });
  });

  app.delete("/api/products/:id", (req, res) => {
    db.prepare("DELETE FROM products WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.put("/api/products/:id", (req, res) => {
    const { name, category, price, image, description, isNew, isBest } = req.body;
    const update = db.prepare(`
      UPDATE products 
      SET name = ?, category = ?, price = ?, image = ?, description = ?, isNew = ?, isBest = ?
      WHERE id = ?
    `);
    update.run(name, category, price, image, description, isNew ? 1 : 0, isBest ? 1 : 0, req.params.id);
    res.json({ success: true });
  });

  app.get("/api/posts", (req, res) => {
    const posts = db.prepare("SELECT * FROM posts ORDER BY createdAt DESC").all();
    res.json(posts);
  });

  app.post("/api/posts", (req, res) => {
    const { title, content, type } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    db.prepare("INSERT INTO posts (id, title, content, type) VALUES (?, ?, ?, ?)").run(id, title, content, type);
    res.json({ success: true });
  });

  app.get("/api/consultations", (req, res) => {
    const consultations = db.prepare("SELECT * FROM consultations ORDER BY createdAt DESC").all();
    res.json(consultations);
  });

  app.post("/api/consultations", (req, res) => {
    const { name, phone, email, content, preferredDate } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    db.prepare("INSERT INTO consultations (id, name, phone, email, content, preferredDate) VALUES (?, ?, ?, ?, ?, ?)").run(id, name, phone, email, content, preferredDate);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
