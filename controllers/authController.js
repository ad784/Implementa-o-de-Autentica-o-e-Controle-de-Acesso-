const User = require('../models/User');

const authController = {

  showLogin(req, res) {
    if (req.session && req.session.user) {
      return res.redirect('/dashboard'); // já logado, manda pro dashboard
    }
    res.render('login', { error: null, email: '' });
  },

  async processLogin(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render('login', {
        error: 'Preencha todos os campos.',
        email: email || ''
      });
    }

    try {
      const user = await User.findByEmail(email);

      if (!user) {
        return res.render('login', {
          error: 'E-mail ou senha inválidos.',
          email
        });
      }

      const isValid = await User.verifyPassword(password, user.password);

      if (!isValid) {
        return res.render('login', {
          error: 'E-mail ou senha inválidos.',
          email
        });
      }

      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email
      };

      const redirectTo = req.session.redirectTo || '/dashboard';
      delete req.session.redirectTo;
      return res.redirect(redirectTo);

    } catch (err) {
      console.error('[AuthController] Erro no login:', err);
      return res.render('login', {
        error: 'Erro interno. Tente novamente.',
        email
      });
    }
  },

  logout(req, res) {
    req.session.destroy((err) => {
      if (err) {
        console.error('[AuthController] Erro ao destruir sessão:', err);
      }
      // Limpa o cookie do navegador e redireciona
      res.clearCookie('connect.sid');
      return res.redirect('/auth/login');
    });
  }

};

module.exports = authController;
