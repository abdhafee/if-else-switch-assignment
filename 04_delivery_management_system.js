console.log("=================== 4. Courier Delivery Management ===================");
console.log("");

let weight = 4;
let isInternational = false;
let isRestrictedItem = false;

let courierCharge = 0;

if (isRestrictedItem == true) {
    console.log("Delivery Rejected");
    console.log("Reason: Restricted Item");
} else {
    if (weight <= 0) {
        console.log("Invalid Package Weight");
    } else if (weight <= 1) {
        courierCharge = 200;
    } else if (weight <= 5) {
        courierCharge = 500;
    } else if (weight <= 10) {
        courierCharge = 1000;
    } else {
        courierCharge = 1500;
    }

    if (weight > 0) {
        if (isInternational == true) {
            courierCharge = courierCharge + 2000;
        }

        if (isInternational == true) {
            console.log("Delivery Type: International");

        } else {
            console.log("Delivery Type: Local");
        }

        console.log("Package Weight: " + weight + " kg");
        console.log("Final Courier Charge: Rs. " + courierCharge);
    }
}