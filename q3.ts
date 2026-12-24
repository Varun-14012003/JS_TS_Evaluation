class airline{
    static totalFlights: number = 0;
    flightList: string[];

    constructor(){
        this.flightList = [];
    }

    incrementCount(): void{
        airline.totalFlights++;
    }

    addFlight(flight: string): void{
        this.flightList.push(flight);
        this.incrementCount();
    }
}
const b = new airline();
b.addFlight("Air India");
b.addFlight("Air Indigo");
console.log(`Total Flights: ${airline.totalFlights}`);
console.log(`Flights: ${b.flightList.join(',')}`);

