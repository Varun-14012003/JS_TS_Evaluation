"use strict";
class passenger {
    name;
    passengerId;
    seatNumber;
    address;
    constructor(name, passenderId, seatNumber, address) {
        this.name = name;
        this.passengerId = passenderId;
        this.seatNumber = seatNumber;
        this.address = address;
    }
    displayInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Passenger ID: ${this.passengerId}`);
        console.log(`Seat Number: ${this.seatNumber}`);
        console.log(`Address: ${this.address}`);
    }
}
const a = new passenger("Varanasya", 123, 156, "Mumbai");
a.displayInfo();
