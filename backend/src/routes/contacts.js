import express from 'express';
import { validateContactInput } from '../middleware/validation.js';
import {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact
} from '../controllers/contactController.js';

const router = express.Router();

// GET all contacts with pagination and search
router.get('/', getContacts);

// POST create new contact
router.post('/', validateContactInput, createContact);

// GET single contact
router.get('/:id', getContact);

// PUT update contact
router.put('/:id', validateContactInput, updateContact);

// DELETE contact
router.delete('/:id', deleteContact);

export default router;
