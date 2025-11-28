import React from "react";

const EventCard = React.memo(({ event, onBook }) => {
  console.log(`Rendered child: ${event.name}`);

  return (
    <div style={{ marginBottom: "10px" }}>
      <h3>{event.name}</h3>
      <button onClick={() => onBook(event.name)}>Book Event</button>
    </div>
  );
});

export default EventCard;
