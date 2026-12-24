class Flight {
    name: string;
    flightId: string;
    fare: number;

    constructor(name: string, flightId: string, fare: number) {
        this.name = name;
        this.flightId = flightId;
        this.fare = fare;
    }

    displayDetails(): void {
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
