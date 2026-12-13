console.log("=================== 17. Airport Baggage Check-in System ====================");
console.log("")

let validTicket = true;
let passportVerified = true;
let flightType = "International";
let baggageWeight = 35;
let prohibitedItems = false;
let checkInAllowed = true;

let baggageLimit = 0;
let extraWeight = 0;
let extraCharge = 0;

if (validTicket == true) {

    if (passportVerified == true) {

        switch (flightType) {
            case "Domestic":
                baggageLimit = 20;
                break;

            case "International":
                baggageLimit = 30;
                break;

            default:
                console.log("Invalid Flight Type");
                break;
        }

        if (baggageLimit > 0) {

            if (baggageWeight >= 0) {

                if (prohibitedItems == false) {

                    if (checkInAllowed == true) {

                        if (baggageWeight > baggageLimit) {
                            extraWeight = baggageWeight - baggageLimit;
                            extraCharge = extraWeight * 1000;
                        }

                        console.log("Baggage Check-in Successful");
                        console.log("Baggage Limit: " + baggageLimit + " kg");
                        console.log("Extra Weight: " + extraWeight + " kg");
                        console.log("Extra Charge: Rs. " + extraCharge);

                    } else {
                        console.log("Check-in Deadline Expired");
                    }

                } else {
                    console.log("Prohibited Items Found");
                    console.log("Baggage Rejected");
                }

            } else {
                console.log("Invalid Baggage Weight");
            }
        }

    } else {
        console.log("Passport Verification Incomplete");
    }

} else {
    console.log("Invalid Ticket");
}
