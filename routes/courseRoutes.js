const express = require('express');
const router = express.Router();
const {
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courseController');

router.get('/:id', getCourse);        // View a course
router.post('/', createCourse);       // Create a course
router.put('/:id', updateCourse);     // Update a course
router.delete('/:id', deleteCourse);  // Delete a course

module.exports = router;
