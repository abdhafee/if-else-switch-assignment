console.log("=================== 9. Gym Membership Management ===================");
console.log("");

let membershipPlan = 5;

let personalTrainerFee = 5000;
let lockerFacilityFee = 1000;
let membershipFee = 0;
let totalFees = 0;

let isPersonalTrainer = false;
let isLockerFacility = false;
let isNewMember = false;
let isActiveMember = false;

if (isNewMember == true) {

    if (membershipPlan == 1) {
        membershipFee = 3000;
        console.log("Monthly Plan: Rs. " + membershipFee);

        if (isPersonalTrainer == true && isLockerFacility == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee);
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee);
            totalFees = membershipFee + personalTrainerFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isPersonalTrainer == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            totalFees = membershipFee + personalTrainerFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isLockerFacility == true) {
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");
        }


    } else if (membershipPlan > 1 && membershipPlan <= 3) {
        membershipFee = 8000;
        console.log("Your Quarterly Plan: Rs. " + membershipFee + "/=");

        if (isPersonalTrainer == true && isLockerFacility == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + personalTrainerFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isPersonalTrainer == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            totalFees = membershipFee + personalTrainerFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isLockerFacility == true) {
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");
        }

    } else if (membershipPlan > 3 && membershipPlan <= 12) {
        membershipFee = 25000;
        console.log("Your Annual Plan: Rs. " + membershipFee + "/=");

        if (isPersonalTrainer == true && isLockerFacility == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + personalTrainerFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isPersonalTrainer == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            totalFees = membershipFee + personalTrainerFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isLockerFacility == true) {
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");
        }
    }

} else if (isActiveMember == false) {

    if (membershipPlan == 1) {
        membershipFee = 3000;
        console.log("Your Monthly Renewal Plan: Rs. " + membershipFee + "/=");

        if (isPersonalTrainer == true && isLockerFacility == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + personalTrainerFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isPersonalTrainer == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            totalFees = membershipFee + personalTrainerFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees));

        } else if (isLockerFacility == true) {
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");
        }


    } else if (membershipPlan > 1 && membershipPlan <= 3) {
        membershipFee = 8000;
        console.log("Your Quarterly Renewal Plan: Rs. " + membershipFee + "/=");

        if (isPersonalTrainer == true && isLockerFacility == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + personalTrainerFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isPersonalTrainer == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            totalFees = membershipFee + personalTrainerFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isLockerFacility == true) {
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");
        }

    } else if (membershipPlan > 3 && membershipPlan <= 12) {
        membershipFee = 25000;
        console.log("Your Annual Renewal Plan: Rs. " + membershipFee + "/=");

        if (isPersonalTrainer == true && isLockerFacility == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + personalTrainerFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isPersonalTrainer == true) {
            console.log("Personal Trainer Fee: Rs. " + personalTrainerFee + "/=");
            totalFees = membershipFee + personalTrainerFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");

        } else if (isLockerFacility == true) {
            console.log("Locker Facility Fee: Rs. " + lockerFacilityFee + "/=");
            totalFees = membershipFee + lockerFacilityFee;
            console.log("Total Monthly Fee: Rs. " + (totalFees) + "/=");
        }
    }

} else {

    if (isActiveMember == true) {
        console.log("You are an active member");
        console.log("No fees to pay");
    }
}