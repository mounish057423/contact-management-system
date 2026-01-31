import Contact from '../models/Contact.js';
import log from '../utils/logger.js';

// Get all contacts with pagination and search
export const getContacts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    let query = {};

    if (search && search.trim()) {
      const searchTerm = search.trim();
      // Case-insensitive regex search across name, email, company, and tags
      query = {
        $or: [
          { name: { $regex: searchTerm, $options: 'i' } },
          { email: { $regex: searchTerm, $options: 'i' } },
          { company: { $regex: searchTerm, $options: 'i' } },
          { tags: { $in: [new RegExp(searchTerm, 'i')] } }
        ]
      };
      log.debug('Search query:', searchTerm);
    }

    const [contacts, total] = await Promise.all([
      Contact.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
      Contact.countDocuments(query)
    ]);

    const pages = Math.ceil(total / limitNum);

    res.json({
      success: true,
      data: contacts,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages
      }
    });
  } catch (error) {
    log.error('Error fetching contacts:', error);
    next(error);
  }
};

// Get single contact by ID
export const getContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id).lean();

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    log.error('Error fetching contact:', error);
    next(error);
  }
};

// Create new contact
export const createContact = async (req, res, next) => {
  try {
    const { name, email, phone, company, tags, notes } = req.body;

    // Check for duplicate email
    const existingContact = await Contact.findOne({ email: email.toLowerCase() });
    if (existingContact) {
      return res.status(409).json({
        success: false,
        message: 'A contact with this email already exists',
        errors: { email: 'This email is already in use' }
      });
    }

    const newContact = new Contact({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      company: company ? company.trim() : '',
      tags: tags && Array.isArray(tags) ? tags.map(t => t.trim()).filter(t => t) : [],
      notes: notes ? notes.trim() : ''
    });

    await newContact.save();
    log.info('Contact created:', newContact._id);

    res.status(201).json({
      success: true,
      data: newContact
    });
  } catch (error) {
    log.error('Error creating contact:', error);
    next(error);
  }
};

// Update contact
export const updateContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, phone, company, tags, notes } = req.body;

    // Find contact first
    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    // Check for email uniqueness if email is being updated
    if (email && email.toLowerCase() !== contact.email) {
      const existingContact = await Contact.findOne({
        email: email.toLowerCase(),
        _id: { $ne: id }
      });
      if (existingContact) {
        return res.status(409).json({
          success: false,
          message: 'A contact with this email already exists',
          errors: { email: 'This email is already in use' }
        });
      }
    }

    // Update only provided fields
    if (name !== undefined) contact.name = name.trim();
    if (email !== undefined) contact.email = email.toLowerCase().trim();
    if (phone !== undefined) contact.phone = phone.trim();
    if (company !== undefined) contact.company = company ? company.trim() : '';
    if (tags !== undefined) {
      contact.tags = Array.isArray(tags) ? tags.map(t => t.trim()).filter(t => t) : [];
    }
    if (notes !== undefined) contact.notes = notes ? notes.trim() : '';

    await contact.save();
    log.info('Contact updated:', id);

    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    log.error('Error updating contact:', error);
    next(error);
  }
};

// Delete contact
export const deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    log.info('Contact deleted:', id);

    res.json({
      success: true,
      message: 'Contact deleted successfully'
    });
  } catch (error) {
    log.error('Error deleting contact:', error);
    next(error);
  }
};
