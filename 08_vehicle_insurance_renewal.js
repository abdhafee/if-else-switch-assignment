console.log("=================== 8. Vehicle Insurance Renewal ===================");
console.log("");

let vehicleAge = 7;
let previousAccident = true;
let noClaimBonus = true;
let documentsExpired = false;

let basePremium = 0;
let finalPremium = 0;

if (documentsExpired == true) {
    console.log("Insurance Renewal Rejected");
    console.log("Required Documents Have Expired");
} else {

    if (vehicleAge < 5) {
        basePremium = 10000;
    } else if (vehicleAge <= 10) {
        basePremium = 15000;
    } else {
        basePremium = 20000;
    }

    finalPremium = basePremium;

    if (previousAccident == true) {
        finalPremium = finalPremium + (finalPremium * 15 / 100);
    }

    if (noClaimBonus == true) {
        finalPremium = finalPremium - (finalPremium * 10 / 100);
    }

    console.log("Vehicle Age: " + vehicleAge + " Years");
    console.log("Base Premium: Rs. " + basePremium);

    console.log("Final Insurance Premium: Rs. " + finalPremium);
    console.log("Insurance Renewal Successful");
}