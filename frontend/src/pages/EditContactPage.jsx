import React, { useState } from 'react';
import { contactAPI } from '../api/client.js';
import ContactForm from '../components/ContactForm.jsx';

const EditContactPage = ({ contact, onSave, onCancel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      setIsLoading(true);
      setError(null);

      if (contact) {
        // Update existing contact
        const response = await contactAPI.updateContact(contact._id, formData);
        onSave(response.data.data);
      } else {
        // Create new contact
        const response = await contactAPI.createContact(formData);
        onSave(response.data.data);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to save contact. Please try again.';
      setError(errorMsg);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      {/* Error Message */}
      {error && (
        <div className="max-w-2xl mx-auto mb-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error}
            <button
              onClick={() => setError(null)}
              className="float-right font-bold"
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Form */}
      <ContactForm
        contact={contact}
        onSubmit={handleSubmit}
        onCancel={onCancel}
        isLoading={isLoading}
      />
    </div>
  );
};

export default EditContactPage;
