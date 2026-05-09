import { validationResult } from 'express-validator';
import User from '../models/User.model.js';
import { hashPassword, comparePassword } from '../utils/hashPassword.js';
import generateToken from '../utils/generateToken.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return errorResponse(res, errors.array()[0].msg, 400);
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return errorResponse(res, 'Email already registered', 400);
    const hashed = await hashPassword(password);
    const user = await User.create({ name, email, password: hashed });
    const token = generateToken(user._id);
    successResponse(res, 'Registration successful', { user: { _id: user._id, name: user.name, email: user.email, role: user.role }, token }, 201);
  } catch (err) { next(err); }
};
export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return errorResponse(res, errors.array()[0].msg, 400);
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await comparePassword(password, user.password))) return errorResponse(res, 'Invalid email or password', 401);
    const token = generateToken(user._id);
    successResponse(res, 'Login successful', { user: { _id: user._id, name: user.name, email: user.email, role: user.role }, token });
  } catch (err) { next(err); }
};
export const getMe = async (req, res, next) => {
  try {
    successResponse(res, 'User fetched', req.user);
  } catch (err) { next(err); }
};
