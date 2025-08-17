import jwt from 'jsonwebtoken';

export const authMiddleware = async (req, res, next) => {
  try {
    // extract token from header
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
      return res.status(401).send({
        success: false,
        message: 'Authorization token missing',
      });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // ✅ best practice: set decoded data on req.user
    req.user = decoded;

    next();
  } catch (error) {
    console.log("AUTH ERROR:", error);
    return res.status(401).send({
      success: false,
      message: 'Auth failed: Invalid or expired token',
    });
  }
};
