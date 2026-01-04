const express = require('express');
const router = express.Router();
const Course = require('../../models/course');
const { validateCourse } = require('../../utils/validation');
const { authenticateToken } = require('../../middleware/auth');

router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const courses = await Course.findAll();
    return res.json({
      success: true,
      message: 'Courses retrieved successfully',
      data: courses
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticateToken, async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.id);
    
    if (isNaN(courseId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course ID'
      });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.json({
      success: true,
      message: 'Course retrieved successfully',
      data: course
    });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, validateCourse, async (req, res, next) => {
  try {
    const course = await Course.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course
    });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, validateCourse, async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.id);
    if (isNaN(courseId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course ID'
      });
    }

    const course = await Course.update(courseId, req.body);
    res.json({
      success: true,
      message: 'Course updated successfully',
      data: course
    });
  } catch (error) {
    if (error.message === 'Course not found') {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }
    next(error);
  }
});

router.delete('/:id', authenticateToken, async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course ID'
      });
    }

    await Course.delete(id);
    res.json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    if (error.message === 'Course not found') {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }
    next(error);
  }
});

module.exports = router;

