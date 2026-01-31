import React from 'react';

const ContactView = ({ contact, onClose, onEdit, onDelete, isDeleting = false }) => {
  if (!contact) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-blue-600 text-white p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Contact Details</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-700 p-1 rounded"
            aria-label="Close modal"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Name */}
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold">Name</p>
            <p className="text-lg font-semibold text-gray-800">{contact.name}</p>
          </div>

          {/* Email */}
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold">Email</p>
            <a
              href={`mailto:${contact.email}`}
              className="text-blue-600 hover:underline break-all"
            >
              {contact.email}
            </a>
          </div>

          {/* Phone */}
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold">Phone</p>
            <a
              href={`tel:${contact.phone}`}
              className="text-blue-600 hover:underline"
            >
              {contact.phone}
            </a>
          </div>

          {/* Company */}
          {contact.company && (
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Company</p>
              <p className="text-gray-800">{contact.company}</p>
            </div>
          )}

          {/* Tags */}
          {contact.tags && contact.tags.length > 0 && (
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {contact.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-purple-100 text-purple-800 text-xs px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {contact.notes && (
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Notes</p>
              <p className="text-gray-700 text-sm">{contact.notes}</p>
            </div>
          )}

          {/* Timestamps */}
          <div className="pt-4 border-t border-gray-200 text-xs text-gray-500 space-y-1">
            <p>
              Created: {new Date(contact.createdAt).toLocaleDateString()} {new Date(contact.createdAt).toLocaleTimeString()}
            </p>
            <p>
              Updated: {new Date(contact.updatedAt).toLocaleDateString()} {new Date(contact.updatedAt).toLocaleTimeString()}
            </p>
          </div>
        </div>

        {/* Footer - Actions */}
        <div className="bg-gray-50 px-6 py-4 flex gap-3 border-t">
          <button
            onClick={() => {
              onEdit();
              onClose();
            }}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            aria-label="Edit contact"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            disabled={isDeleting}
            className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            aria-label="Delete contact"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactView;
