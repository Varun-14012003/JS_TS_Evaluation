class passengerr{
    name: string;
    passengerId: number;
    seatNumber: number;
    address: string;

    constructor(name: string, passenderId: number, seatNumber: number, address: string){
        this.name = name;
        this.passengerId = passenderId;
        this.seatNumber = seatNumber;
        this.address = address;
    }

    displayInfo(): void{
        console.log(`Name: ${this.name}`);
        console.log(`Passenger ID: ${this.passengerId}`);
        console.log(`Seat Number: ${this.seatNumber}`);
        console.log(`Address: ${this.address}`);
    }
}
const a = new passengerr("Varanasya", 123, 156, "Mumbai");
a.displayInfo();