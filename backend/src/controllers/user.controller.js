import User from '../models/User.model.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort('-createdAt');
    successResponse(res, 'Users fetched', users);
  } catch (err) { next(err); }
};
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['admin', 'manager', 'developer'].includes(role)) return errorResponse(res, 'Invalid role', 400);
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    if (!user) return errorResponse(res, 'User not found', 404);
    successResponse(res, 'Role updated', user);
  } catch (err) { next(err); }
};
export const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user._id.toString()) return errorResponse(res, 'Cannot delete your own account', 400);
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return errorResponse(res, 'User not found', 404);
    successResponse(res, 'User deleted', null);
  } catch (err) { next(err); }
};
