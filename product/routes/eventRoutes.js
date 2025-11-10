const express = require("express");
const router = express.Router();
const upload = require("../utils/multer");
router.get("/event", (req, res) => {
    res.render("event"); 
  });
  const eventController = require('../controllers/eventController'); // Path to the controller

// Route to handle the event upload
router.post('/add-event', upload.single('photo'), eventController.addEvent);
router.get('/upcoming-events', eventController.getEvents);
  
  // Export the router
  module.exports = router;

  router.get('/events/delete/:id', eventController.deleteEvent);


router.get('/events/update/:id', eventController.getUpdateEventPage); 
router.post('/events/edit/:id', upload.single('photo'), eventController.updateEvent);


router.get('/fetch/event', eventController.getEvents);
