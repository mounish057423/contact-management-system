import React, { useState, useEffect } from 'react';
import { contactAPI } from '../api/client.js';
import ContactList from '../components/ContactList.jsx';
import SearchBar from '../components/SearchBar.jsx';
import ContactView from '../components/ContactView.jsx';

const HomePage = ({ onAddClick }) => {
  const [contacts, setContacts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch contacts
  const fetchContacts = async (page = 1, search = '') => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await contactAPI.getContacts(page, 10, search);
      setContacts(response.data.data);
      setPagination(response.data.pagination);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to load contacts. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchContacts(1, searchTerm);
  }, []);

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
    fetchContacts(1, term);
  };

  // Handle page change
  const handlePageChange = (page) => {
    fetchContacts(page, searchTerm);
  };

  // Handle delete
  const handleDeleteContact = async (contact) => {
    if (window.confirm(`Are you sure you want to delete "${contact.name}"?`)) {
      try {
        await contactAPI.deleteContact(contact._id);
        setSelectedContact(null);
        fetchContacts(currentPage, searchTerm);
      } catch (err) {
        setError('Failed to delete contact. Please try again.');
        console.error(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg m-4">
          {error}
          <button
            onClick={() => setError(null)}
            className="float-right font-bold"
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white p-4 border-b">
        <div className="max-w-7xl mx-auto">
          <SearchBar
            onSearch={handleSearch}
            placeholder="🔍 Search by name, email, company, or tags..."
          />
          <p className="text-xs text-gray-500 mt-2">
            {pagination && `Showing ${contacts.length} of ${pagination.total} contacts`}
          </p>
        </div>
      </div>

      {/* Contacts Container */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ContactList
          contacts={contacts}
          isLoading={isLoading}
          onSelectContact={setSelectedContact}
          onDeleteContact={handleDeleteContact}
          pagination={pagination}
          onPageChange={handlePageChange}
        />
      </div>

      {/* Contact Detail Modal */}
      {selectedContact && (
        <ContactView
          contact={selectedContact}
          onClose={() => setSelectedContact(null)}
          onEdit={() => onAddClick(selectedContact)}
          onDelete={() => handleDeleteContact(selectedContact)}
        />
      )}
    </div>
  );
};

export default HomePage;
