import { Schema, model } from 'mongoose';

const employeeSchema = new Schema({
  name: { 
    type: String, 
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  phone: { 
    type: String, 
    required: [true, 'Phone number is required'],
    trim: true
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true
  },
  salary: { 
    type: Number, 
    required: [true, 'Salary is required'],
    min: [0, 'Salary cannot be negative']
  }
}, {
  timestamps: true
});

const Employee = model('Employee', employeeSchema);

export default Employee;
