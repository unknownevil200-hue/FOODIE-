const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.json({ success: false, message: 'Not Authorized Login Again' });
  }
  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.body.userId = token_decode.id;
    next();
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
};

module.exports = authMiddleware;