const path = require('path');

const Event = require("../models/event");



const addEvent = async (req, res) => {
    try {
        const { title, date, time, location } = req.body;
        const photoPath = req.file ? `/uploads/${req.file.filename}` : null; // Save file path

        // Validate if photo was uploaded
        if (!photoPath) {
            return res.status(400).json({ message: 'Error: No photo uploaded!' });
        }

        // Save event details in the database
        const event = await Event.create({
            title,
            date,
            time,
            location,
            photo: photoPath,
        });

        res.status(201).json({
            message: 'Event added successfully!',
            event,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error adding event!', error });
    }
};
const getEvents = async (req, res) => {
    try {
        const events = await Event.findAll(); // Fetch all events from the database

        res.render('upcoming', { events });
 // Pass events to the view
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching events!', error });
    }
};
const updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, date, time, location } = req.body;
        const photoPath = req.file ? `/uploads/${req.file.filename} ` :undefined;

        // Find the event by ID
        const event = await Event.findByPk(id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found!' });
        }

        // Update the event
        await event.update({
            title,
            date,
            time,
            location,
            photo: photoPath || event.photo, // Retain the existing photo if no new one is uploaded
        });

        // Fetch updated events
        const events = await Event.findAll();

        // Render the view-event.ejs with updated events
        res.render('view-event', { events, message: 'Event updated successfully!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating event!', error });
    }
};

const getUpdateEventPage = async (req, res) => {
    try {
        const { id } = req.params;

        const event = await Event.findByPk(id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found!' });
        }

        res.render('update-event', { event }); // Render the update form with event data
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching event!', error });
    }
};

// Delete an event
const deleteEvent = async (req, res) => { // Mark the function as async
    try {
        const { id } = req.params;

        // Find the event by ID
        const event = await Event.findByPk(id); // await works because the function is async
        if (!event) {
            return res.status(404).json({ message: 'Event not found!' });
        }

        // Delete the event
        await event.destroy();

        // Fetch updated list of events
        const events = await Event.findAll();

        res.render('view-event', { events, message: 'Event deleted successfully!' });
    } catch (error) {
        console.error('Error deleting event:', error);
        res.status(500).render('view-event', { 
            events: [], 
            message: 'Error deleting event!',
            error: error.message || error,
        });
    }
};

module.exports = {
    addEvent,
    getEvents ,
    updateEvent,
    getUpdateEventPage,
    deleteEvent

    
    
  };
  