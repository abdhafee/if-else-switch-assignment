console.log("=================== 1. Railway Ticket Reservation ====================");
console.log("");

let passengerName = "Elvin";
let passengerAge = 5;
let ticketPrice = 100;

let today = new Date("2026-12-09");
let travelDate = new Date("2026-12-10");

let totalSeats = 200;
let bookedSeats = 150;


if (travelDate.getTime() < today.getTime()) {

    console.log("Your Travel Date is Not Available");
    console.log("Booking Rejected");
}

else {
    console.log("Passenger Name: " + passengerName);
    console.log("Passenger Age: " + passengerAge);
    console.log("Ticket Price: LKR " + ticketPrice);
    console.log("Travel Date: " + travelDate.toDateString());

    console.log("");

    if (travelDate.getTime() === today.getTime()) {
        console.log("Your Travel Date is Today");
    } else {
        console.log("Your Travel Date is Available");
    }

    if (totalSeats >= bookedSeats) {

        console.log("Seat is Available");
        console.log("")

        if (passengerAge < 5) {

            console.log("You got a Free Ticket");
            console.log("Ticket Price: LKR 0");

        } else if (passengerAge >= 5 && passengerAge <= 12) {

            console.log("You got 50% Discount");
            console.log("Ticket Price: LKR " + ticketPrice / 2);

        } else {

            console.log("You have to pay Full Ticket Price");
            console.log("Ticket Price: LKR " + ticketPrice);

        }

        bookedSeats++
        console.log("");
        console.log("Your Booking is Confirmed");
        console.log("Your Confirm Date: " + today.toDateString());

    } else {

        console.log("Seat is Full");
        console.log("Booking Rejected");

    }
}
