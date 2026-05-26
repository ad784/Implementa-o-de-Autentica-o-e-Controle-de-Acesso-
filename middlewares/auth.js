function isAuthenticated(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }

  req.session.redirectTo = req.originalUrl;
  return res.redirect('/auth/login');
}

module.exports = { isAuthenticated };
