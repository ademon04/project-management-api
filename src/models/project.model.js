// models/project.model.js
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({

  
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true 
  },
  
  clientName: {
    type: String,
    required: [true, 'Client name is required'],
    trim: true
  },
  
  status: {
    type: String,
    required: true,
    enum: {
      values: ['active', 'on_hold', 'completed'],
      message: '{VALUE} is not a valid status'
    },
    default: 'active'
  },
  
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  
  endDate: {
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value >= this.startDate;
      },
      message: 'End date must be after or equal to start date'
    }
  },
  
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
    description: 'Project priority level for internal triage'
  },
  
  
  deletedAt: {
    type: Date,
    default: null
  }
  
}, {
  timestamps: true 
});

projectSchema.index({ name: 'text', clientName: 'text' }); 
projectSchema.index({ status: 1 });
projectSchema.index({ createdAt: -1 });
projectSchema.index({ deletedAt: 1 });

projectSchema.index({ status: 1, deletedAt: 1 });

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;