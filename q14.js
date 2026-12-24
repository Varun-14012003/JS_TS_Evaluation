function fetchFlightDetails() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                flightNumber: "AI202",
                fare: 4500,
                available: true
            });
        }, 1000);
    });
}

fetchFlightDetails().then((flight) => {
    console.log("Flight details:", flight);
});