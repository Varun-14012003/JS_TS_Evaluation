class Flight {
    constructor(name, flightId, fare) {
        this.name = name;
        this.flightId = flightId;
        this.fare = fare;
    }

    displayDetails() {
        console.log(`Flight name: ${this.name}`);
        console.log(`Flight ID: ${this.flightId}`);
        console.log(`Fare: ${this.fare}`);
    }
}

const flight = new Flight("Sky Express", "SE101", 4500);

console.log(flight.name);
console.log(flight.flightId);
console.log(flight.fare);
flight.displayDetails();