const express = require('express');
const cors = require('cors');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

/* ================= Middleware ================= */
app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: 'qa-demo-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // localhost safe
  })
);

/* ================= Serve frontend ================= */
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/* ================= Hardcoded demo user ================= */
const USER = {
  username: 'aleta1217',
  password: '1225password'
};

/* ================= Auth middleware ================= */
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
}

/* ================= Auth routes ================= */
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    req.session.user = { username };
    return res.json({ message: 'Logged in' });
  }

  res.status(401).json({ message: 'Invalid credentials' });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out' });
  });
});

app.get('/api/me', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: 'Not logged in' });
  }
  res.json(req.session.user);
});

/* ================= Products ================= */
const products = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299 },
  { id: 2, name: 'Noise-Canceling Headphones', category: 'Electronics', price: 299 },
  { id: 3, name: 'Smartphone', category: 'Electronics', price: 899 },
  { id: 4, name: 'Mechanical Keyboard', category: 'Office', price: 149 },
  { id: 5, name: '4K Monitor', category: 'Office', price: 399 },
  { id: 6, name: 'Office Chair', category: 'Office', price: 249 },
  { id: 7, name: 'USB-C Cable', category: 'Accessories', price: 19 },
  { id: 8, name: 'Laptop Stand', category: 'Accessories', price: 49 },
  { id: 9, name: 'Wireless Mouse', category: 'Accessories', price: 39 }
];

/* ================= Cart ================= */
let cart = [];

app.get('/api/cart', requireAuth, (req, res) => {
  res.json(cart);
});

app.post('/api/cart', requireAuth, (req, res) => {
  const { productId } = req.body;
  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(400).json({ message: 'Invalid product' });
  }

  cart.push(product);
  res.status(201).json(product);
});

app.delete('/api/cart/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  cart = cart.filter(item => item.id !== id);
  res.sendStatus(204);
});

/* ================= Orders ================= */
let orders = [];

function generateOrderId() {
  return Math.floor(100000 + Math.random() * 900000); // 6-digit
}

app.post('/api/checkout', requireAuth, (req, res) => {
  if (cart.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const order = {
    id: generateOrderId(),
    items: cart,
    total,
    date: new Date().toISOString()
  };

  orders.push(order);
  cart = [];

  res.status(201).json(order);
});

app.get('/api/orders', requireAuth, (req, res) => {
  res.json(orders);
});

/* ================= Start server ================= */
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
