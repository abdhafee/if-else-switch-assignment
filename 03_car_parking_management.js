console.log("=================== 3. Car Parking Management ====================");
console.log("");

let totalCar = 50;
let perHour = 50;

let hourlyRate = 4;
let parkingCharge = 100;
let additionalFee = 30;

let parkingTicket = false;
let fineAmount = 1000;

if (totalCar > 50) {
    console.log("You are Vehicle not allowed! 'Parking Area is Full' ");

} else {
    console.log("Welcome to Parking Area");
    console.log("Parking Hours " + hourlyRate);

    if (parkingTicket == true) {

        if (hourlyRate <= 1) {
            console.log("Parking Charge: Rs. " + parkingCharge);

        } else if (hourlyRate > 1 && hourlyRate <= 3) {
            parkingCharge = parkingCharge + (perHour * hourlyRate);
            console.log("Parking Charge: Rs. " + parkingCharge);

        } else if (hourlyRate > 3) {
            parkingCharge = parkingCharge + (perHour * hourlyRate) + additionalFee;
            console.log("Parking Charge: Rs. " + parkingCharge);
        }

    } else {
         if (hourlyRate <= 1) {
            console.log("Parking Charge: Rs. " + parkingCharge);
             fineAmount = fineAmount + parkingCharge;
             console.log("You have to Pay Fine Amount with Parking Charge Amount: Rs." + fineAmount);

        } else if (hourlyRate > 1 && hourlyRate <= 3) {
            parkingCharge = parkingCharge + (perHour * hourlyRate);
            fineAmount = fineAmount + parkingCharge;
            console.log("You have to Pay Fine Amount with Parking Charge Amount: Rs." + fineAmount);

        } else if (hourlyRate > 3) {
            parkingCharge = parkingCharge + (perHour * hourlyRate) + additionalFee;
            fineAmount = fineAmount + parkingCharge;
            console.log("You have to Pay Fine Amount with Parking Charge Amount: Rs." + fineAmount);
        }
        
    }
}
