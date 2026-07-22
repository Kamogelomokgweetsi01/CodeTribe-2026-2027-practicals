const events = [
    { id: 1, name: "Tech Conference", seats: 3 },
    { id: 2, name: "Music Festival", seats: 2 }
];

function bookEvent(eventId) {
    const event = events.find(e => e.id === eventId);

    if (!event) {
        console.log("Event not found.");
        return;
    }

    if (event.seats > 0) {
        event.seats--;
        console.log(`Booking confirmed for ${event.name}`);
        console.log(`Seats remaining: ${event.seats}`);
    } else {
        console.log("Sorry, event is full.");
    }
}

bookEvent(1);
bookEvent(2);