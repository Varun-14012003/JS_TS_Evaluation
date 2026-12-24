function getFlightInfo<T>(info: T): T {
    return info;
}

const flightInfo = getFlightInfo({
    flight_number: 123,
    destination: "Mumbai",
    gate: "A12"
});

console.log(flightInfo);

