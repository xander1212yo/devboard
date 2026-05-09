import { errorResponse } from '../utils/apiResponse.js';
export const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) return errorResponse(res, `Access denied. Required role: ${roles.join(' or ')}`, 403);
  next();
};
