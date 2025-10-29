const { PrismaClient } = require('@prisma/client');
const { entrySchema } = require('../validators/entryValidator');

const prisma = new PrismaClient();

// Get all entries with pagination
const getAllEntries = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [entries, total] = await Promise.all([
      prisma.entry.findMany({
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.entry.count(),
    ]);

    // Convert Decimal to Number for JSON serialization
    const formattedEntries = entries.map(entry => ({
      ...entry,
      budget: parseFloat(entry.budget),
    }));

    res.json({
      entries: formattedEntries,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching entries:', error);
    res.status(500).json({ error: 'Failed to fetch entries' });
  }
};

// Get single entry by ID
const getEntryById = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await prisma.entry.findUnique({
      where: { id: parseInt(id) },
    });

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json({
      ...entry,
      budget: parseFloat(entry.budget),
    });
  } catch (error) {
    console.error('Error fetching entry:', error);
    res.status(500).json({ error: 'Failed to fetch entry' });
  }
};

// Create new entry
const createEntry = async (req, res) => {
  try {
    // Validate input
    const validatedData = entrySchema.parse(req.body);

    const entry = await prisma.entry.create({
      data: validatedData,
    });

    res.status(201).json({
      ...entry,
      budget: parseFloat(entry.budget),
    });
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({
        error: 'Validation error',
        details: error.errors,
      });
    }

    console.error('Error creating entry:', error);
    res.status(500).json({ error: 'Failed to create entry' });
  }
};

// Update entry
const updateEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const validatedData = entrySchema.partial().parse(req.body);

    const entry = await prisma.entry.update({
      where: { id: parseInt(id) },
      data: validatedData,
    });

    res.json({
      ...entry,
      budget: parseFloat(entry.budget),
    });
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({
        error: 'Validation error',
        details: error.errors,
      });
    }

    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Entry not found' });
    }

    console.error('Error updating entry:', error);
    res.status(500).json({ error: 'Failed to update entry' });
  }
};

// Delete entry
const deleteEntry = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.entry.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: 'Entry deleted successfully' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Entry not found' });
    }

    console.error('Error deleting entry:', error);
    res.status(500).json({ error: 'Failed to delete entry' });
  }
};

module.exports = {
  getAllEntries,
  getEntryById,
  createEntry,
  updateEntry,
  deleteEntry,
};

