function fetchBookingHistory(passengerId) {
    const bookingHistory = [
        { flightNumber: "AB123", destination: "London", date: "2026-10-12" },
        { flightNumber: "CD456", destination: "Tokyo", date: "2026-11-03" }
    ];

    return new Promise((resolve) => {
        setTimeout(() => resolve({ passengerId, bookings: bookingHistory }), 500);
    });
}

async function displayBookingHistory(passengerId) {
    const history = await fetchBookingHistory(passengerId);
    console.log(`Booking history for passenger ${history.passengerId}:`);
    console.log(history.bookings);
}

displayBookingHistory("P001");