console.log("=================== 16. Electricity Power Failure Management ===================");
console.log("");

let faultType = "Cable";
let affectedCustomers = 30;

let hospitalAffected = false;
let backupPowerAvailable = true;
let technicianAvailable = true;

let priority = "";
let requiredTeam = "";

if (affectedCustomers < 0) {
    console.log("Invalid Number of Affected Customers");
} else {

    if (hospitalAffected == true) {
        priority = "Highest Priority";
    } else if (affectedCustomers > 20) {
        priority = "High Priority";
    } else if (affectedCustomers <= 20) {
        priority = "Medium Priority";
    } else {
        priority = "Low Priority";
    }


    if (faultType == "Transformer") {
        requiredTeam = "Specialist Technician";
    } else if (faultType == "Cable") {
        requiredTeam = "Repair Team";
    } else if (faultType == "Meter") {
        requiredTeam = "Meter Technician";
    } else {
        requiredTeam = "";
        console.log("Invalid Fault Type");
    }

    if (requiredTeam != "") {

        console.log("Fault Type: " + faultType);
        console.log("Affected Customers: " + affectedCustomers);
        console.log("Incident Priority: " + priority);
        console.log("Required Team: " + requiredTeam);


        if (backupPowerAvailable == true) {
            console.log("Temporary Power Supply: Provided");
        } else {
            console.log("Temporary Power Supply: Not Available");
        }


        if (technicianAvailable == true) {
            console.log("Technician Available");
            console.log("Repair Work Can Start");
        } else {
            console.log("Technician Not Available");
            console.log("Maintenance Request Created");
        }

        console.log("Action Plan Generated");
    }
}