console.log("=================== 15. School Transport Management ====================");
console.log("");

let admissionActive = true;
let pickupWithinServiceArea = true;
let routeAvailable = true;
let busSeatAvailable = true;
let monthlyFeePaid = true;
let pickupPointAssigned = true;

if (admissionActive == true) {
    console.log("School Admission: Active");

    if (pickupWithinServiceArea == true) {
        console.log("Pickup Location: Within Service Area");

        if (routeAvailable == true) {
            console.log("Selected Route: Available");

            if (busSeatAvailable == true) {
                console.log("Bus Seat: Available");

                if (monthlyFeePaid == true) {
                    console.log("Monthly Transport Fee: Paid");

                    if (pickupPointAssigned == true) {
                        console.log("Pickup Point: Assigned");
                        console.log("");
                        console.log("Transport Registration Confirmed");
                    } else {
                        console.log("Pickup Point Not Assigned");
                        console.log("Registration Rejected");
                    }

                } else {
                    console.log("Monthly Transport Fee Not Paid");
                    console.log("Registration Rejected");
                }

            } else {
                console.log("No Available Bus Seat");
                console.log("Registration Rejected");
            }

        } else {
            console.log("Selected Route Not Available");
            console.log("Registration Rejected");
        }

    } else {
        console.log("Pickup Location Outside Service Area");
        console.log("Registration Rejected");
    }

} else {
    console.log("School Admission is Not Active");
    console.log("Registration Rejected");
}