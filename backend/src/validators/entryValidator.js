const { z } = require('zod');

const entrySchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title is too long'),
  type: z.enum(['Movie', 'TV Show'], {
    errorMap: () => ({ message: 'Type must be either Movie or TV Show' }),
  }),
  director: z.string().min(1, 'Director is required').max(255, 'Director name is too long'),
  budget: z.number().positive('Budget must be a positive number'),
  location: z.string().min(1, 'Location is required').max(255, 'Location name is too long'),
  duration: z.number().int().positive('Duration must be a positive integer'),
  year: z.number().int().min(1900, 'Year must be 1900 or later').max(new Date().getFullYear() + 5, 'Year cannot be in the future'),
});

module.exports = {
  entrySchema,
};

