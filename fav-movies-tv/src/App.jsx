import { useState, useEffect, useCallback } from 'react';
import { FiPlus } from 'react-icons/fi';
import { getEntries, createEntry, updateEntry, deleteEntry } from './services/api';
import EntryTable from './components/EntryTable';
import EntryFormModal from './components/EntryFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';

function App() {
  const [entries, setEntries] = useState([]);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const loadEntries = useCallback(async (page = 1) => {
    try {
      const data = await getEntries(page, 10);
      
      if (page === 1) {
        setEntries(data.entries);
      } else {
        setEntries((prev) => [...prev, ...data.entries]);
      }
      
      setHasMore(page < data.pagination.totalPages);
      setCurrentPage(page);
    } catch (error) {
      console.error('Error loading entries:', error);
    }
  }, []);

  useEffect(() => {
    loadEntries(1);
  }, []);

  const handleAdd = () => {
    setSelectedEntry(null);
    setIsFormModalOpen(true);
  };

  const handleEdit = (entry) => {
    setSelectedEntry(entry);
    setIsFormModalOpen(true);
  };

  const handleDelete = (entry) => {
    setSelectedEntry(entry);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async (formData) => {
    try {
      if (selectedEntry) {
        // Update existing entry
        await updateEntry(selectedEntry.id, formData);
      } else {
        // Create new entry
        await createEntry(formData);
      }
      
      // Reload entries from the first page
      await loadEntries(1);
      setIsFormModalOpen(false);
      setSelectedEntry(null);
    } catch (error) {
      console.error('Error saving entry:', error);
      alert('Failed to save entry. Please try again.');
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteEntry(selectedEntry.id);
      
      // Reload entries from the first page
      await loadEntries(1);
      setIsDeleteModalOpen(false);
      setSelectedEntry(null);
    } catch (error) {
      console.error('Error deleting entry:', error);
      alert('Failed to delete entry. Please try again.');
    }
  };

  const handleLoadMore = async () => {
    if (!loading && hasMore) {
      setLoading(true);
      try {
        await loadEntries(currentPage + 1);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Favourite Movies & TV Shows
            </h1>
            <p className="text-gray-600 mt-1">
              Manage your collection of favorite entertainment
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            <FiPlus size={20} />
            Add New Entry
          </button>
        </div>

        {/* Table */}
        {entries.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-gray-500 text-lg">No entries yet. Add your first favorite movie or TV show!</p>
          </div>
        ) : (
          <EntryTable
            entries={entries}
            onEdit={handleEdit}
            onDelete={handleDelete}
            hasMore={hasMore}
            onLoadMore={handleLoadMore}
          />
        )}
      </div>

      {/* Add/Edit Modal */}
      <EntryFormModal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setSelectedEntry(null);
        }}
        onSubmit={handleSubmit}
        entry={selectedEntry}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedEntry(null);
        }}
        onConfirm={handleConfirmDelete}
        entry={selectedEntry}
      />
    </div>
  );
}

export default App;
