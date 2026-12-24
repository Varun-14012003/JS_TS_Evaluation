const flights = [
    { flightId: "FL101", destination: "London", fare: 4500 },
    { flightId: "FL202", destination: "Tokyo", fare: 6200 }
];

const [
    { destination: firstDestination },
    { destination: secondDestination }
] = flights;

console.log("Destinations:", firstDestination, secondDestination);

const { flightId, destination, fare } = flights[0];
console.log("Flight details:", flightId, destination, fare);