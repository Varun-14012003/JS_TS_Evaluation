const increaseFares = function (fares) {
    return fares.map((fare) => fare + 500);
};

const fares = [1000, 2500, 5000];
console.log(increaseFares(fares));

