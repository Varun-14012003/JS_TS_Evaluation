"use strict";
class airline {
    static totalFlights = 0;
    flightList;
    constructor() {
        this.flightList = [];
    }
    incrementCount() {
        airline.totalFlights++;
    }
    addFlight(flight) {
        this.flightList.push(flight);
        this.incrementCount();
    }
}
const b = new airline();
b.addFlight("Air India");
b.addFlight("Air Indigo");
console.log(`Total Flights: ${airline.totalFlights}`);
console.log(`Flights: ${b.flightList.join(',')}`);
