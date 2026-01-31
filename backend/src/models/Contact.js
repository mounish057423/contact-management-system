import mongoose from 'mongoose';
import validator from 'validator';

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [1, 'Name cannot be empty'],
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, 'Please provide a valid email address']
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      validate: {
        validator: (v) => {
          const digitsOnly = v.replace(/\D/g, '');
          return digitsOnly.length >= 10;
        },
        message: 'Phone number must contain at least 10 digits'
      }
    },
    company: {
      type: String,
      trim: true,
      maxlength: [100, 'Company name cannot exceed 100 characters'],
      default: ''
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (v) => Array.isArray(v) && v.length <= 10,
        message: 'Contact can have maximum 10 tags'
      }
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
      default: ''
    }
  },
  {
    timestamps: true
  }
);

// Ensure email is unique (case-insensitive)
contactSchema.index({ email: 1 }, { unique: true });

// Text index for efficient searching
contactSchema.index({ name: 'text', email: 'text', company: 'text', tags: 'text' });

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;
