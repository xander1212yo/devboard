import { validationResult } from 'express-validator';
import Project from '../models/Project.model.js';
import Task from '../models/Task.model.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
export const getProjects = async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role !== 'admin') query = { $or: [{ owner: req.user._id }, { members: req.user._id }] };
    const projects = await Project.find(query).populate('owner', 'name email').populate('members', 'name email').populate('tasks').sort('-createdAt');
    successResponse(res, 'Projects fetched', projects);
  } catch (err) { next(err); }
};
export const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate('owner', 'name email').populate('members', 'name email').populate({ path: 'tasks', populate: { path: 'assignee', select: 'name email' } });
    if (!project) return errorResponse(res, 'Project not found', 404);
    successResponse(res, 'Project fetched', project);
  } catch (err) { next(err); }
};
export const createProject = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return errorResponse(res, errors.array()[0].msg, 400);
    const project = await Project.create({ ...req.body, owner: req.user._id, members: [req.user._id] });
    await project.populate('owner', 'name email');
    await project.populate('members', 'name email');
    successResponse(res, 'Project created', project, 201);
  } catch (err) { next(err); }
};
export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return errorResponse(res, 'Project not found', 404);
    if (req.user.role !== 'admin' && project.owner.toString() !== req.user._id.toString()) return errorResponse(res, 'Not authorized', 403);
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('owner', 'name email').populate('members', 'name email');
    successResponse(res, 'Project updated', updated);
  } catch (err) { next(err); }
};
export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return errorResponse(res, 'Project not found', 404);
    if (req.user.role !== 'admin' && project.owner.toString() !== req.user._id.toString()) return errorResponse(res, 'Not authorized', 403);
    await Task.deleteMany({ project: req.params.id });
    await project.deleteOne();
    successResponse(res, 'Project deleted', null);
  } catch (err) { next(err); }
};
export const addMember = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return errorResponse(res, 'Project not found', 404);
    const { userId } = req.body;
    if (project.members.includes(userId)) return errorResponse(res, 'User already a member', 400);
    project.members.push(userId);
    await project.save();
    await project.populate('members', 'name email');
    successResponse(res, 'Member added', project);
  } catch (err) { next(err); }
};
export const removeMember = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return errorResponse(res, 'Project not found', 404);
    project.members = project.members.filter(m => m.toString() !== req.params.userId);
    await project.save();
    successResponse(res, 'Member removed', project);
  } catch (err) { next(err); }
};
