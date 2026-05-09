import { validationResult } from 'express-validator';
import Task from '../models/Task.model.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
export const getProjectTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId }).populate('assignee', 'name email').populate('comments.author', 'name email').sort('-createdAt');
    successResponse(res, 'Tasks fetched', tasks);
  } catch (err) { next(err); }
};
export const getMyTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ assignee: req.user._id }).populate('project', 'title').populate('assignee', 'name email').sort('-createdAt');
    successResponse(res, 'Tasks fetched', tasks);
  } catch (err) { next(err); }
};
export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignee', 'name email').populate('project', 'title members').populate('comments.author', 'name email');
    if (!task) return errorResponse(res, 'Task not found', 404);
    successResponse(res, 'Task fetched', task);
  } catch (err) { next(err); }
};
export const createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return errorResponse(res, errors.array()[0].msg, 400);
    const task = await Task.create(req.body);
    await task.populate('assignee', 'name email');
    await task.populate('project', 'title');
    successResponse(res, 'Task created', task, 201);
  } catch (err) { next(err); }
};
export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('assignee', 'name email').populate('project', 'title members').populate('comments.author', 'name email');
    if (!task) return errorResponse(res, 'Task not found', 404);
    successResponse(res, 'Task updated', task);
  } catch (err) { next(err); }
};
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return errorResponse(res, 'Task not found', 404);
    successResponse(res, 'Task deleted', null);
  } catch (err) { next(err); }
};
export const addComment = async (req, res, next) => {
  try {
    const { body } = req.body;
    if (!body?.trim()) return errorResponse(res, 'Comment body is required', 400);
    const task = await Task.findById(req.params.id);
    if (!task) return errorResponse(res, 'Task not found', 404);
    task.comments.push({ body, author: req.user._id });
    await task.save();
    await task.populate('comments.author', 'name email');
    await task.populate('assignee', 'name email');
    await task.populate('project', 'title members');
    successResponse(res, 'Comment added', task);
  } catch (err) { next(err); }
};
export const deleteComment = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return errorResponse(res, 'Task not found', 404);
    const comment = task.comments.id(req.params.commentId);
    if (!comment) return errorResponse(res, 'Comment not found', 404);
    if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') return errorResponse(res, 'Not authorized', 403);
    comment.deleteOne();
    await task.save();
    await task.populate('comments.author', 'name email');
    await task.populate('assignee', 'name email');
    await task.populate('project', 'title members');
    successResponse(res, 'Comment deleted', task);
  } catch (err) { next(err); }
};
