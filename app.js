const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || 'troque-este-segredo-em-producao',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 2 // 2 hours
  }
}));

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res.locals.sessionUser = req.session ? req.session.user : null;
  next();
});

const { isAuthenticated } = require('./middlewares/auth');
const authRoutes = require('./routes/authRoutes');

app.use('/auth', authRoutes);

app.get('/', (req, res) => {
  if (req.session && req.session.user) return res.redirect('/dashboard');
  return res.redirect('/auth/login');
});

// Protect routes below this middleware
app.use(isAuthenticated);

app.get('/dashboard', (req, res) => {
  res.render('dashboard', { user: req.session.user });
});

app.use((req, res) => {
  res.status(404).send('<h2>404 — Página não encontrada</h2>');
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅  Servidor rodando em http://localhost:${PORT}`);
  });
}

module.exports = app;
