function checkAvailableSeats(availableSeats) {
    if (availableSeats < 5) {
        throw new Error("Fewer than 5 seats are available.");
    }
}

try {
    checkAvailableSeats(4);
} catch (error) {
    console.error(error.message);
}