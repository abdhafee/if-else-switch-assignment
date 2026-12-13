console.log("=================== 14. Agricultural Crop Selling System ====================");
console.log("");

let cropType = "Rice";
let quantity = 100;
let grade = "A";
let highMoisture = true;
let lowMarketDemand = true;

let pricePerKg = 0;
let totalAmount = 0;
let validGrade = true;

if (quantity <= 0) {
    console.log("Invalid Crop Quantity");

} else {

    if (cropType == "Rice") {
        pricePerKg = 120;
    } else if (cropType == "Corn") {
        pricePerKg = 90;
    } else if (cropType == "Vegetables") {
        pricePerKg = 60;
    } else {
        console.log("Invalid Crop Type");
    }

    if (pricePerKg > 0) {

        totalAmount = pricePerKg * quantity;

        switch (grade) {
            case "A":
                totalAmount = totalAmount + (totalAmount * 20 / 100);
                break;

            case "B":
                totalAmount = totalAmount;
                break;

            case "C":
                totalAmount = totalAmount - (totalAmount * 20 / 100);
                break;

            default:
                console.log("Invalid Crop Grade");
                validGrade = false;
                break;

        }


        if (validGrade == true) {

            if (highMoisture == true) {
                totalAmount = totalAmount - (totalAmount * 5 / 100);
            }

            if (lowMarketDemand == true) {
                totalAmount = totalAmount - (totalAmount * 10 / 100);
            }

            console.log("Crop Type: " + cropType);
            console.log("Quantity: " + quantity + " kg");
            console.log("Grade: " + grade);
            console.log("Price Per Kg: Rs. " + pricePerKg);
            console.log("Final Amount Payable: Rs. " + totalAmount);
        }
    }
}