"use strict";
function getFlightInfo(info) {
    return info;
}
const flightInfo = getFlightInfo({
    flight_number: 123,
    destination: "Mumbai",
    gate: "A12"
});
console.log(flightInfo);
