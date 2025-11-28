import React, { useState, useCallback } from "react";
import EventCard from "./EventCard";

const EventPortal = () => {
  const [events] = useState([
    { id: 1, name: "Music Concert" },
    { id: 2, name: "Tech Conference" },
    { id: 3, name: "Art Workshop" }
  ]);

  // Memoized click handler using useCallback
  const handleBookEvent = useCallback((eventName) => {
    console.log(`Event Booked: ${eventName}`);
  }, []);

  console.log("Parent component rendered");

  return (
    <div>
      <h2>Event Booking Portal</h2>
      {events.map((event) => (
        <EventCard 
          key={event.id} 
          event={event} 
          onBook={handleBookEvent} 
        />
      ))}
    </div>
  );
};

export default EventPortal;
