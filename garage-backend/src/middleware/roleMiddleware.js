module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    console.log('ROLE CHECK → Allowed:', allowedRoles);
    console.log('ROLE CHECK → User role:', req.user?.role);

    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Access denied: insufficient permissions'
      });
    }

    next();
  };
};
