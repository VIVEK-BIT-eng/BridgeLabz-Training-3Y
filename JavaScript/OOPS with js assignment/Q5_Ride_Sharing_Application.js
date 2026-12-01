// Q5. Ride-Sharing Application (Classes + Inheritance + Error Handling)

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "") {
            throw new Error("Trip distance was not provided.");
        }

        if (typeof this.distance !== "number" || this.distance < 0) {
            throw new Error("Trip distance must be a valid non-negative number.");
        }

        const ratePerKm = 12;
        return this.distance * ratePerKm;
    }
}

const driver = new Driver("Rahul", 4.8, "Car", "UP 65 AB 1234");
console.log(`Driver: ${driver.name}`);
console.log(`Rating: ${driver.rating}`);
console.log(`Vehicle: ${driver.vehicle} (${driver.vehicleNumber})`);

const trips = [
    new Trip("GLA University", "Mathura Junction", 8),
    new Trip("GLA University", "Agra", -5),
    new Trip("Hostel", "Market", undefined)
];

trips.forEach((trip, index) => {
    try {
        const fare = trip.calculateFare();
        console.log(`Trip ${index + 1}: ${trip.fromLocation} to ${trip.toLocation}`);
        console.log(`Fare: Rs. ${fare}`);
    } catch (error) {
        console.log(`Trip ${index + 1} could not be calculated: ${error.message}`);
    }
});
