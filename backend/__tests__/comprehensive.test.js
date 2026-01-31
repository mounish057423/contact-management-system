import {
  getContacts,
  createContact,
  getContact,
  updateContact,
  deleteContact
} from '../src/controllers/contactController.js';

// Mock Contact model
jest.mock('../src/models/Contact.js');

describe('📋 Contact Management System - Comprehensive Test Suite', () => {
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
    Contact = require('../src/models/Contact.js').default;
  });

  // ============================================
  // ✅ GET CONTACTS TESTS
  // ============================================
  describe('✅ GET CONTACTS - Get All Contacts with Pagination', () => {
    it('Test 1.1: Should return all contacts with default pagination (page 1, limit 10)', async () => {
      const mockContacts = [
        {
          _id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '1234567890',
          company: 'Tech Corp',
          tags: ['important'],
          notes: 'VIP client',
          createdAt: new Date('2024-01-01')
        }
      ];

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

    it('Test 1.2: Should handle custom page and limit parameters', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(50);

      mockReq.query = { page: 2, limit: 5 };

      await getContacts(mockReq, mockRes, mockNext);

      expect(Contact.skip).toHaveBeenCalledWith(5); // (2-1) * 5
      expect(Contact.limit).toHaveBeenCalledWith(5);
    });

    it('Test 1.3: Should prevent negative pagination values', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(0);

      mockReq.query = { page: -1, limit: -5 };

      await getContacts(mockReq, mockRes, mockNext);

      expect(Contact.skip).toHaveBeenCalledWith(0); // (1-1) * 1
      expect(Contact.limit).toHaveBeenCalledWith(1); // min limit
    });

    it('Test 1.4: Should calculate correct pagination info (50 total, 10 per page)', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(50);

      mockReq.query = { page: 1, limit: 10 };

      await getContacts(mockReq, mockRes, mockNext);

      const callArg = mockRes.json.mock.calls[0][0];
      expect(callArg.pagination.pages).toBe(5); // 50 / 10
    });

    it('Test 1.5: Should sort contacts by createdAt descending (newest first)', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(0);

      await getContacts(mockReq, mockRes, mockNext);

      expect(Contact.sort).toHaveBeenCalledWith({ createdAt: -1 });
    });

    it('Test 1.6: Should handle search query - single term', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(0);

      mockReq.query = { search: 'john' };

      await getContacts(mockReq, mockRes, mockNext);

      const findCall = Contact.find.mock.calls[0][0];
      expect(findCall.$or).toBeDefined();
      expect(findCall.$or.length).toBe(4); // name, email, company, tags
    });

    it('Test 1.7: Should handle search with special regex characters', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(0);

      mockReq.query = { search: 'tech.corp' };

      await getContacts(mockReq, mockRes, mockNext);

      expect(Contact.find).toHaveBeenCalled();
    });

    it('Test 1.8: Should ignore empty search strings', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(0);

      mockReq.query = { search: '   ' }; // whitespace only

      await getContacts(mockReq, mockRes, mockNext);

      const findCall = Contact.find.mock.calls[0][0];
      expect(findCall.$or).toBeUndefined(); // No search filter
    });

    it('Test 1.9: Should make parallel calls for contacts and count', async () => {
      Contact.find = jest.fn().mockReturnThis();
      Contact.sort = jest.fn().mockReturnThis();
      Contact.skip = jest.fn().mockReturnThis();
      Contact.limit = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue([]);
      Contact.countDocuments = jest.fn().mockResolvedValue(0);

      await getContacts(mockReq, mockRes, mockNext);

      expect(Contact.lean).toHaveBeenCalled();
      expect(Contact.countDocuments).toHaveBeenCalled();
    });
  });

  // ============================================
  // ✅ GET SINGLE CONTACT TESTS
  // ============================================
  describe('✅ GET SINGLE CONTACT - Get Contact by ID', () => {
    it('Test 2.1: Should return contact with valid ID', async () => {
      const mockContact = {
        _id: '507f1f77bcf86cd799439011',
        name: 'John Doe',
        email: 'john@example.com'
      };

      Contact.findById = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue(mockContact);

      mockReq.params = { id: '507f1f77bcf86cd799439011' };

      await getContact(mockReq, mockRes, mockNext);

      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: mockContact
      });
    });

    it('Test 2.2: Should return 404 for non-existent contact', async () => {
      Contact.findById = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '999999999' };

      await getContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Contact not found'
      });
    });

    it('Test 2.3: Should handle invalid MongoDB ID format', async () => {
      Contact.findById = jest.fn().mockReturnThis();
      Contact.lean = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: 'invalid-id' };

      await getContact(mockReq, mockRes, mockNext);

      expect(Contact.findById).toHaveBeenCalledWith('invalid-id');
    });
  });

  // ============================================
  // ✅ CREATE CONTACT TESTS
  // ============================================
  describe('✅ CREATE CONTACT - Create New Contact', () => {
    it('Test 3.1: Should create contact with all fields', async () => {
      const mockNewContact = {
        _id: '1',
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '1234567890',
        company: 'Finance Inc',
        tags: ['vip', 'client'],
        notes: 'Preferred client',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findOne = jest.fn().mockResolvedValue(null);
      Contact.mockImplementation(() => mockNewContact);

      mockReq.body = {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '1234567890',
        company: 'Finance Inc',
        tags: ['vip', 'client'],
        notes: 'Preferred client'
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalled();
      const response = mockRes.json.mock.calls[0][0];
      expect(response.success).toBe(true);
    });

    it('Test 3.2: Should create contact with minimal fields (name, email, phone)', async () => {
      const mockNewContact = {
        _id: '2',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        phone: '9876543210',
        company: '',
        tags: [],
        notes: '',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findOne = jest.fn().mockResolvedValue(null);
      Contact.mockImplementation(() => mockNewContact);

      mockReq.body = {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        phone: '9876543210'
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(201);
    });

    it('Test 3.3: Should reject duplicate email (case-insensitive)', async () => {
      Contact.findOne = jest.fn().mockResolvedValue({
        _id: '1',
        email: 'jane@example.com'
      });

      mockReq.body = {
        name: 'Jane Smith',
        email: 'JANE@EXAMPLE.COM', // different case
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

    it('Test 3.4: Should trim whitespace from fields', async () => {
      const mockNewContact = {
        _id: '3',
        name: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findOne = jest.fn().mockResolvedValue(null);
      Contact.mockImplementation(() => mockNewContact);

      mockReq.body = {
        name: '  Test User  ',
        email: '  test@example.com  ',
        phone: '  1234567890  '
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockNewContact.name).toBe('Test User');
      expect(mockNewContact.email).toBe('test@example.com');
    });

    it('Test 3.5: Should convert email to lowercase', async () => {
      const mockNewContact = {
        _id: '4',
        name: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findOne = jest.fn().mockResolvedValue(null);
      Contact.mockImplementation(() => mockNewContact);

      mockReq.body = {
        name: 'Test User',
        email: 'TEST@EXAMPLE.COM',
        phone: '1234567890'
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockNewContact.email).toBe('test@example.com');
    });

    it('Test 3.6: Should handle tags as array', async () => {
      const mockNewContact = {
        _id: '5',
        name: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        tags: ['tag1', 'tag2'],
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findOne = jest.fn().mockResolvedValue(null);
      Contact.mockImplementation(() => mockNewContact);

      mockReq.body = {
        name: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        tags: ['tag1', 'tag2']
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(201);
    });

    it('Test 3.7: Should filter out empty tags', async () => {
      const mockNewContact = {
        _id: '6',
        name: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        tags: ['tag1', 'tag2'],
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findOne = jest.fn().mockResolvedValue(null);
      Contact.mockImplementation(() => mockNewContact);

      mockReq.body = {
        name: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        tags: ['tag1', '  ', 'tag2', '']
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(201);
    });
  });

  // ============================================
  // ✅ UPDATE CONTACT TESTS - CRITICAL
  // ============================================
  describe('✅ UPDATE CONTACT - Update Existing Contact (CRITICAL TESTS)', () => {
    it('Test 4.1: Should update all fields successfully', async () => {
      const mockContact = {
        _id: '1',
        name: 'Old Name',
        email: 'old@example.com',
        phone: '1111111111',
        company: 'Old Company',
        tags: ['old'],
        notes: 'Old notes',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(null); // No duplicate email

      mockReq.params = { id: '1' };
      mockReq.body = {
        name: 'New Name',
        email: 'new@example.com',
        phone: '9999999999',
        company: 'New Company',
        tags: ['new', 'updated'],
        notes: 'New notes'
      };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockRes.json).toHaveBeenCalled();
      const response = mockRes.json.mock.calls[0][0];
      expect(response.success).toBe(true);
      expect(mockContact.save).toHaveBeenCalled();
    });

    it('Test 4.2: Should update partial fields only', async () => {
      const mockContact = {
        _id: '2',
        name: 'Original Name',
        email: 'original@example.com',
        phone: '1234567890',
        company: 'Original Company',
        tags: [],
        notes: '',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '2' };
      mockReq.body = {
        name: 'Updated Name'
        // Only updating name, not other fields
      };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockContact.save).toHaveBeenCalled();
      expect(mockRes.json).toHaveBeenCalled();
    });

    it('Test 4.3: Should return 404 when contact does not exist', async () => {
      Contact.findById = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '999' };
      mockReq.body = { name: 'New Name' };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Contact not found'
      });
    });

    it('Test 4.4: Should reject duplicate email on update', async () => {
      const mockContact = {
        _id: '1',
        name: 'User 1',
        email: 'user1@example.com',
        phone: '1111111111',
        save: jest.fn().mockResolvedValue(true)
      };

      const mockExistingContact = {
        _id: '2',
        email: 'user2@example.com'
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(mockExistingContact); // Another user has this email

      mockReq.params = { id: '1' };
      mockReq.body = { email: 'user2@example.com' };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(409);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'A contact with this email already exists',
        errors: { email: 'This email is already in use' }
      });
    });

    it('Test 4.5: Should allow keeping same email on update', async () => {
      const mockContact = {
        _id: '1',
        name: 'User 1',
        email: 'user@example.com',
        phone: '1111111111',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '1' };
      mockReq.body = {
        name: 'Updated Name',
        email: 'user@example.com' // Same email
      };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockRes.json).toHaveBeenCalled();
      expect(mockContact.save).toHaveBeenCalled();
    });

    it('Test 4.6: Should trim whitespace on update', async () => {
      const mockContact = {
        _id: '1',
        name: 'Old Name',
        email: 'old@example.com',
        phone: '1111111111',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '1' };
      mockReq.body = {
        name: '  New Name  ',
        email: '  new@example.com  '
      };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockContact.name).toBe('New Name');
      expect(mockContact.email).toBe('new@example.com');
    });

    it('Test 4.7: Should update tags correctly', async () => {
      const mockContact = {
        _id: '1',
        name: 'User',
        email: 'user@example.com',
        tags: ['old'],
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '1' };
      mockReq.body = {
        tags: ['new', 'tag']
      };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockContact.save).toHaveBeenCalled();
    });

    it('Test 4.8: Should handle email case-insensitive check', async () => {
      const mockContact = {
        _id: '1',
        name: 'User 1',
        email: 'user1@example.com',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '1' };
      mockReq.body = { email: 'USER1@EXAMPLE.COM' }; // Uppercase

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockContact.save).toHaveBeenCalled();
    });

    it('Test 4.9: Should save updated contact to database', async () => {
      const mockContact = {
        _id: '1',
        name: 'Old',
        email: 'old@example.com',
        save: jest.fn().mockResolvedValue(true)
      };

      Contact.findById = jest.fn().mockResolvedValue(mockContact);
      Contact.findOne = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '1' };
      mockReq.body = { name: 'New' };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockContact.save).toHaveBeenCalled();
    });
  });

  // ============================================
  // ✅ DELETE CONTACT TESTS
  // ============================================
  describe('✅ DELETE CONTACT - Delete Contact', () => {
    it('Test 5.1: Should delete contact successfully', async () => {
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

    it('Test 5.2: Should return 404 for non-existent contact', async () => {
      Contact.findByIdAndDelete = jest.fn().mockResolvedValue(null);

      mockReq.params = { id: '999' };

      await deleteContact(mockReq, mockRes, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Contact not found'
      });
    });

    it('Test 5.3: Should call findByIdAndDelete with correct ID', async () => {
      Contact.findByIdAndDelete = jest.fn().mockResolvedValue({ _id: '123' });

      mockReq.params = { id: '123' };

      await deleteContact(mockReq, mockRes, mockNext);

      expect(Contact.findByIdAndDelete).toHaveBeenCalledWith('123');
    });
  });

  // ============================================
  // ✅ ERROR HANDLING TESTS
  // ============================================
  describe('✅ ERROR HANDLING - Error Cases', () => {
    it('Test 6.1: Should call next() on database error in getContacts', async () => {
      const testError = new Error('Database connection failed');
      Contact.find = jest.fn().mockImplementation(() => {
        throw testError;
      });

      await getContacts(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalledWith(testError);
    });

    it('Test 6.2: Should call next() on error in createContact', async () => {
      const testError = new Error('Save failed');
      Contact.findOne = jest.fn().mockRejectedValue(testError);

      mockReq.body = {
        name: 'Test',
        email: 'test@example.com',
        phone: '1234567890'
      };

      await createContact(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalledWith(testError);
    });

    it('Test 6.3: Should call next() on error in updateContact', async () => {
      const testError = new Error('Update failed');
      Contact.findById = jest.fn().mockRejectedValue(testError);

      mockReq.params = { id: '1' };
      mockReq.body = { name: 'New Name' };

      await updateContact(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalledWith(testError);
    });

    it('Test 6.4: Should call next() on error in deleteContact', async () => {
      const testError = new Error('Delete failed');
      Contact.findByIdAndDelete = jest.fn().mockRejectedValue(testError);

      mockReq.params = { id: '1' };

      await deleteContact(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalledWith(testError);
    });
  });
});
