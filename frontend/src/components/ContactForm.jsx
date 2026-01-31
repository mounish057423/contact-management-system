import React, { useState, useCallback } from 'react';

const ContactForm = ({ contact, onSubmit, onCancel, isLoading = false }) => {
  // Initialize form data with contact or empty values
  // Important: Convert tags array to comma-separated string for form display
  const [formData, setFormData] = useState(() => {
    if (contact) {
      return {
        name: contact.name || '',
        email: contact.email || '',
        phone: contact.phone || '',
        company: contact.company || '',
        tags: Array.isArray(contact.tags) ? contact.tags.join(', ') : '',
        notes: contact.notes || ''
      };
    }
    return {
      name: '',
      email: '',
      phone: '',
      company: '',
      tags: '',
      notes: ''
    };
  });

  const [errors, setErrors] = useState({});

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!formData.name || formData.name.trim() === '') {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone is required';
    } else {
      const digitsOnly = formData.phone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        newErrors.phone = 'Phone must contain at least 10 digits';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const submitData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      company: formData.company ? formData.company.trim() : '',
      tags: formData.tags
        ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
        : [],
      notes: formData.notes ? formData.notes.trim() : ''
    };

    onSubmit(submitData);
  };

  const inputClass = (fieldName) => `
    w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
    ${errors[fieldName] ? 'border-red-500 bg-red-50' : 'border-gray-300'}
  `;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        {contact ? 'Edit Contact' : 'Add New Contact'}
      </h2>

      {/* Name */}
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name *
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="John Doe"
          className={inputClass('name')}
          disabled={isLoading}
          aria-label="Contact name"
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email *
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="john@example.com"
          className={inputClass('email')}
          disabled={isLoading}
          aria-label="Contact email"
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      {/* Phone */}
      <div className="mb-4">
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Phone *
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="+1 (555) 123-4567"
          className={inputClass('phone')}
          disabled={isLoading}
          aria-label="Contact phone"
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone && (
          <p id="phone-error" className="text-red-500 text-sm mt-1">{errors.phone}</p>
        )}
      </div>

      {/* Company */}
      <div className="mb-4">
        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
          Company
        </label>
        <input
          id="company"
          type="text"
          name="company"
          value={formData.company}
          onChange={handleInputChange}
          placeholder="Acme Inc"
          className={inputClass('company')}
          disabled={isLoading}
          aria-label="Contact company"
        />
      </div>

      {/* Tags */}
      <div className="mb-4">
        <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
          Tags
        </label>
        <input
          id="tags"
          type="text"
          name="tags"
          value={formData.tags}
          onChange={handleInputChange}
          placeholder="important, client, urgent (comma-separated)"
          className={inputClass('tags')}
          disabled={isLoading}
          aria-label="Contact tags"
        />
        <p className="text-xs text-gray-500 mt-1">Enter tags separated by commas</p>
      </div>

      {/* Notes */}
      <div className="mb-6">
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          placeholder="Additional notes or information..."
          rows="4"
          className={inputClass('notes')}
          disabled={isLoading}
          aria-label="Contact notes"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          aria-label={contact ? 'Update contact' : 'Create contact'}
        >
          {isLoading ? 'Saving...' : contact ? 'Update Contact' : 'Create Contact'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
          aria-label="Cancel form"
        >
          Cancel
        </button>
      </div>

      <p className="text-xs text-gray-500 mt-4">* indicates required fields</p>
    </form>
  );
};

export default ContactForm;
