const passengers = [
    { name: "Passenger 1", baggageWeight: 20 },
    { name: "Passenger 2", baggageWeight: 15 },
    { name: "Passenger 3", baggageWeight: 25 }
];

const totalBaggageWeight = passengers.reduce((total, passenger) => total + passenger.baggageWeight,0);

console.log(`Total baggage weight: ${totalBaggageWeight}`);