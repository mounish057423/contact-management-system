import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Contact from '../src/models/Contact.js';
import log from '../src/utils/logger.js';

dotenv.config();

const sampleContacts = [
  {
    name: 'John Doe',
    email: 'john.doe@techcorp.com',
    phone: '+1 (555) 123-4567',
    company: 'Tech Corp',
    tags: ['important', 'client'],
    notes: 'VIP customer, handles enterprise deals'
  },
  {
    name: 'Jane Smith',
    email: 'jane.smith@financeinc.com',
    phone: '555-987-6543',
    company: 'Finance Inc',
    tags: ['finance', 'audit'],
    notes: 'Quarterly review contact'
  },
  {
    name: 'Michael Johnson',
    email: 'michael.j@healthcare.com',
    phone: '(555) 234-5678',
    company: 'Healthcare Solutions',
    tags: ['vendor', 'health'],
    notes: 'Primary contact for medical supplies'
  },
  {
    name: 'Sarah Williams',
    email: 'sarah.w@retailpro.com',
    phone: '555-345-6789',
    company: 'Retail Pro',
    tags: ['partner', 'sales'],
    notes: 'Regional sales manager'
  },
  {
    name: 'Robert Brown',
    email: 'robert.brown@construction.com',
    phone: '+1-555-456-7890',
    company: 'BuildRight Construction',
    tags: ['prospect', 'construction'],
    notes: 'Following up on proposal from December'
  },
  {
    name: 'Emma Davis',
    email: 'emma.d@education.org',
    phone: '555-567-8901',
    company: 'Education Plus',
    tags: ['nonprofit', 'education'],
    notes: 'Director of operations'
  },
  {
    name: 'David Martinez',
    email: 'david.m@autotech.com',
    phone: '(555) 678-9012',
    company: 'AutoTech Innovations',
    tags: ['tech', 'automotive'],
    notes: 'CTO, interested in API integration'
  },
  {
    name: 'Lisa Anderson',
    email: 'lisa.anderson@marketing.net',
    phone: '555-789-0123',
    company: 'Creative Marketing Co',
    tags: ['marketing', 'agency'],
    notes: 'Account manager for social media campaign'
  },
  {
    name: 'James Wilson',
    email: 'james.w@legal.com',
    phone: '+1 (555) 890-1234',
    company: 'Legal Associates LLC',
    tags: ['legal', 'compliance'],
    notes: 'General counsel, contract review'
  },
  {
    name: 'Patricia Taylor',
    email: 'patricia.t@property.com',
    phone: '555-901-2345',
    company: 'Real Estate Ventures',
    tags: ['property', 'investment'],
    notes: 'Commercial real estate specialist'
  },
  {
    name: 'Christopher Lee',
    email: 'christopher.l@software.dev',
    phone: '(555) 012-3456',
    company: 'Software Solutions Inc',
    tags: ['developer', 'partner'],
    notes: 'Lead developer, integration project'
  },
  {
    name: 'Jennifer White',
    email: 'jennifer.white@restaurant.com',
    phone: '555-123-4568',
    company: 'Fine Dining Group',
    tags: ['hospitality', 'client'],
    notes: 'General manager of flagship location'
  },
  {
    name: 'Daniel Harris',
    email: 'daniel.h@logistics.com',
    phone: '+1-555-234-5679',
    company: 'Global Logistics',
    tags: ['shipping', 'vendor'],
    notes: 'Supply chain coordinator'
  },
  {
    name: 'Maria Garcia',
    email: 'maria.g@design.studio',
    phone: '555-345-6788',
    company: 'Design Studio Pro',
    tags: ['creative', 'freelance'],
    notes: 'Graphic designer, brand identity project'
  },
  {
    name: 'Thomas Rodriguez',
    email: 'thomas.r@energy.com',
    phone: '(555) 456-7891',
    company: 'Renewable Energy Solutions',
    tags: ['energy', 'sustainability'],
    notes: 'Project manager for solar installation'
  }
];

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/contacts';
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    log.info('Connected to MongoDB');

    // Check if contacts already exist
    const count = await Contact.countDocuments();
    if (count > 0) {
      log.warn(`Database already contains ${count} contacts. Skipping seed.`);
      log.info('To reset database, run: db.contacts.deleteMany({})');
      await mongoose.connection.close();
      return;
    }

    // Insert sample contacts
    const result = await Contact.insertMany(sampleContacts);
    log.info(`✅ Successfully seeded ${result.length} sample contacts`);

    await mongoose.connection.close();
    log.info('Database connection closed');
  } catch (error) {
    log.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
