console.log("=================== 6. Vehicle Service Center ===================");
console.log("");

let vehicleType = "Van";

let basicServiceCharge = 0
let engineProblem = false;
let spareParts = true;

let engineCharge = 3000;
let sparePartsCharge = 2000;
let warranty = 7;

let totalServiceCharge = 0;


if (warranty <= 6) {
    console.log("No service charge applies for eligible repairs during the warranty period.");

} else if (warranty > 6) {
    console.log("As your warranty period has expired!!!\napplicable service charges will now be billed for repairs.");
    console.log("")

    console.log("Vehicle Type: "+vehicleType);

    switch (vehicleType) {

        case "Bike":
            basicServiceCharge = 2000;
            console.log(`Basic service charge for ${vehicleType}: Rs. ${basicServiceCharge}/=`);
            break;

        case "Car":
            basicServiceCharge = 5000;
            console.log(`Basic service charge for ${vehicleType}: Rs. ${basicServiceCharge}/=`);
            break;

        case "Van":
            basicServiceCharge = 7000;
            console.log(`Basic service charge for ${vehicleType}: Rs. ${basicServiceCharge}/=`);
            break;

        default:
            console.log("Vehicle type not found");
    }

    if (engineProblem === true && spareParts === true) {
        totalServiceCharge = engineCharge + sparePartsCharge + basicServiceCharge;
        console.log("Engine problem detected & spare parts are required.");
        console.log("Engine Charge: Rs. "+engineCharge+ "/=");
        console.log("Spare parts Charge: Rs. "+sparePartsCharge+ "/=");
        console.log(`Total service charge: Rs. ${totalServiceCharge}/=`);

    } else if (engineProblem === true) {
        totalServiceCharge = basicServiceCharge + engineCharge;
        console.log("Engine problem detected.");
        console.log("Engine Charge: Rs. "+engineCharge+ "/=");
        console.log(`Total service charge: Rs. ${totalServiceCharge}/=`);

    } else if (spareParts === true) {
        totalServiceCharge = basicServiceCharge + sparePartsCharge;
        console.log("Spare parts are required.");
        console.log("Spare parts Charge: Rs. "+sparePartsCharge+ "/=");
        console.log(`Total service charge: Rs. ${totalServiceCharge}/=`);

    }
}