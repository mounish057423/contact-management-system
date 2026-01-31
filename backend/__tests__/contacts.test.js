import {
  getContacts,
  createContact,
  getContact,
  updateContact,
  deleteContact
} from '../src/controllers/contactController.js';

// Mock Contact model
jest.mock('../src/models/Contact.js');

describe('Contact Management System - Comprehensive Test Suite', () => {
  let mockReq, mockRes, mockNext;
  let Contact;

  beforeEach(() => {
    mockReq = {
      params: {},
      query: {},
      body: {}
    };

    mockRes = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis()
    };

    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  // ============================================
  // GET CONTACTS TESTS
  // ============================================
  describe('getContacts - Get All Contacts', () => {
    it('should return contacts with default pagination', async () => {
      const mockContacts = [
        {
          _id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '1234567890',
          company: 'Tech Corp',
          tags: ['important'],
          notes: 'VIP client'
        }
      ];

      const { default: ContactModel } = await import('../src/models/Contact.js');
      Contact = require('../src/models/Contact.js').default;
      
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue(mockContacts);
      Contact.countDocuments = jest.fn().mockResolvedValue(1);

      mockReq.query = {};

      await getContacts(mockReq, mockRes, mockNext);

      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: mockContacts,
        pagination: {
          page: 1,
          limit: 10,
          total: 1,
          pages: 1
        }
      });
    });

    it('should handle search queries', async () => {
      const Contact = require('../src/models/Contact.js').default;
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(0);

      mockReq.query = { search: 'john' };

      await getContacts(mockReq, mockRes, mockNext);

      expect(Contact.find).toHaveBeenCalled();
      const callArgs = Contact.find.mock.calls[0][0];
      expect(callArgs.$or).toBeDefined();
    });
  });

  describe('createContact', () => {
    it('should create a new contact', async () => {
      const Contact = require('../src/models/Contact.js').default;
      const mockNewContact = {
        _id: '1',
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '1234567890',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findOne = jest.fn().mockResolvedValue(null);
      Contact.mockImplementation(() => mockNewContact);

      mockReq.body = {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '1234567890'
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalled();
    });

    it('should reject duplicate email', async () => {
      const Contact = require('../src/models/Contact.js').default;
      Contact.findOne = jest.fn().mockResolvedValue({
        _id: '1',
        email: 'jane@example.com'
      });

      mockReq.body = {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '1234567890'
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(409);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'A contact with this email already exists',
        errors: { email: 'This email is already in use' }
      });
    });
  });

  describe('deleteContact', () => {
    it('should delete a contact', async () => {
      const Contact = require('../src/models/Contact.js').default;
      Contact.findByIdAndDelete = jest.fn().mockResolvedValue({
        _id: '1',
        name: 'John Doe'
      });

      mockReq.params = { id: '1' };

      await deleteContact(mockReq, mockRes, mockNext);

      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: 'Contact deleted successfully'
      });
    });

    it('should return 404 for non-existent contact', async () => {
      const Contact = require('../src/models/Contact.js').default;
      Contact.findByIdAndDelete = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '999' };

      await deleteContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Contact not found'
      });
    });
  });
});
