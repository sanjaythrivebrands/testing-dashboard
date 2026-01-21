import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  testDate: {
    type: Date,
    required: [true, 'Please provide a test date']
  },
  moduleName: {
    type: String,
    required: [true, 'Please provide a module name'],
    trim: true
  },
  problemName: {
    type: String,
    required: [true, 'Please provide a problem name'],
    trim: true
  },
  explainProblem: {
    type: String,
    required: [true, 'Please explain the problem'],
    trim: true
  },
  problemType: {
    type: String,
    enum: ['Data', 'Frontend', 'Backend', 'Filter', 'API', 'Other'],
    required: true
  },
  problemValid: {
    type: Boolean,
    required: true,
    default: true
  },
  informedTo: {
    type: String,
    required: [true, 'Please provide who to inform (email)'],
    trim: true,
    lowercase: true
  },
  informDate: {
    type: Date,
    required: [true, 'Please provide inform date']
  },
  closeDate: {
    type: Date,
    default: null
  },
  solvingStatus: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
    default: 'Open'
  },
  repeatedProblem: {
    type: Boolean,
    default: false
  },
  visibility: {
    type: String,
    enum: ['Overall', 'Separate'],
    default: 'Overall'
  },
  projectHolderUpdate: {
    type: String,
    default: '',
    trim: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Indexes for faster queries
issueSchema.index({ projectId: 1 });
issueSchema.index({ informedTo: 1 });
issueSchema.index({ createdBy: 1 });
issueSchema.index({ solvingStatus: 1 });

// Automatically set closeDate when status changes to 'Closed'
issueSchema.pre('save', function(next) {
  if (this.isModified('solvingStatus') && this.solvingStatus === 'Closed' && !this.closeDate) {
    this.closeDate = new Date();
  }
  next();
});

const Issue = mongoose.model('Issue', issueSchema);

export default Issue;
