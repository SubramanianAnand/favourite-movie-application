const express = require('express');
const router = express.Router();
const entryController = require('../controllers/entryController');

// Get all entries with pagination
router.get('/', entryController.getAllEntries);

// Get single entry by ID
router.get('/:id', entryController.getEntryById);

// Create new entry
router.post('/', entryController.createEntry);

// Update entry
router.put('/:id', entryController.updateEntry);

// Delete entry
router.delete('/:id', entryController.deleteEntry);

module.exports = router;

