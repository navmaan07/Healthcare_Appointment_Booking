import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Determine if user is Doctor or Patient/Admin based on role
      if (decoded.role === 'doctor') {
        req.user = await Doctor.findById(decoded.id).select('-password');
      } else {
        req.user = await User.findById(decoded.id).select('-password');
      }

      return next();
    } catch (error) {
      console.error(error);
      res.status(401);
      return next(new Error('Not authorized, token failed'));
    }
  }

  if (!token) {
    res.status(401);
    return next(new Error('Not authorized, no token'));
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  } else {
    res.status(401);
    return next(new Error('Not authorized as an admin'));
  }
};

const doctorOnly = (req, res, next) => {
  // Since we don't have 'doctor' role in User schema, we rely on the decoded role
  // But req.user will be populated from Doctor model
  if (req.user && req.user.specialization) {
    return next();
  } else {
    res.status(401);
    return next(new Error('Not authorized as a doctor'));
  }
};

export { protect, admin, doctorOnly };
