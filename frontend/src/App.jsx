import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import EditContactPage from './pages/EditContactPage.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'edit'
  const [selectedContact, setSelectedContact] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleAddClick = (contact = null) => {
    setSelectedContact(contact || null);
    setCurrentPage('edit');
  };

  const handleSave = (savedContact) => {
    setRefreshTrigger(prev => prev + 1);
    setCurrentPage('home');
    setSelectedContact(null);
  };

  const handleCancel = () => {
    setCurrentPage('home');
    setSelectedContact(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        title="📋 Contact Management System"
        onAddClick={() => handleAddClick()}
      />

      {currentPage === 'home' ? (
        <HomePage onAddClick={handleAddClick} key={refreshTrigger} />
      ) : (
        <EditContactPage
          contact={selectedContact}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default App;
