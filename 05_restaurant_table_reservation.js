console.log("=================== 5. Restaurant Table Reservation ===================");
console.log("");

let people = 4;
let tableAvailable = true;
let reservationTime = 19;

let openingTime = 10;
let closingTime = 22;

let tableType = "";

if (people <= 0) {
    console.log("Invalid Number of People");
} else {
    if (people <= 2) {
        tableType = "Small Table";
    } else if (people <= 5) {
        tableType = "Medium Table";
    } else if (people <= 10) {
        tableType = "Large Table";
    } else {
        tableType = "Group Reservation";
    }

    if (reservationTime >= openingTime &&
        reservationTime < closingTime) {

        if (tableAvailable == true) {
            console.log("Reservation Successful");
            console.log("Number of People: " + people);
            console.log("Selected Table: " + tableType);
            console.log("Reservation Time: " + reservationTime + ":00");
        } else {
            console.log("Reservation Failed");
            console.log("Selected Table is Not Available");
        }

    } else {
        console.log("Reservation Failed");
        console.log("Restaurant is Closed at This Time");
    }
}