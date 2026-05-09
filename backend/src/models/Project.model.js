import mongoose from 'mongoose';
const projectSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true, minlength: 3 },
  description: { type: String, required: [true, 'Description is required'], minlength: 10 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });
projectSchema.virtual('tasks', { ref: 'Task', localField: '_id', foreignField: 'project' });
const Project = mongoose.model('Project', projectSchema);
export default Project;
