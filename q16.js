function filterFlightsAbove80Percent(flights) {
    return flights.filter((flight) => flight.occupancy > 80);
}

const flights = [
    { flightNumber: "AB123", occupancy: 75 },
    { flightNumber: "CD456", occupancy: 85 },
    { flightNumber: "EF789", occupancy: 80 }
];

console.log(filterFlightsAbove80Percent(flights));