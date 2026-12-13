console.log("=================== 19. Construction Project Material Management ====================");
console.log("");

let materialType = "bricks";
let quantity = 20;

let isVerifiedSupplier = true;
let isQualityCertified = true;

let deliveryVerify = true;
let isUrgentDelivery = true;

let amount = 0;
let totalAmount = 0;

let DeliveryCharge = 15000;

let urgentDelivery = 0.15;

let projectStatus = '';

if (quantity < 0) {
    console.log("Material Quantities are sold out");

} else {

    if (isQualityCertified == true && isVerifiedSupplier == true) {

        switch (materialType) {

            case "cement":
                amount = 3000;

                if (materialType == "cement") {
                    amount = amount * quantity;

                    if (materialType == "cement" && isVerifiedSupplier == true && isQualityCertified == true) {

                        projectStatus == 'Verified';
                        console.log("Cement are Verified and Approved for the Project");
                        console.log("Cement Price : Rs." + amount);

                    } else {
                        projectStatus = 'Not Verified';
                        console.log("You are project material is still pending to verification!");
                    }
                }
                break;
            case "steel":
                amount = 4500;

                if (materialType == "steel") {
                    amount = amount * quantity;

                    if (materialType == "steel" && isVerifiedSupplier == true && isQualityCertified == true) {

                        projectStatus == 'Verified';

                    } else {
                        projectStatus = 'Not Verified';
                        console.log("You are project material is still pending to verification!");
                    }
                }
                break;
            case "bricks":
                amount = 10000;

                if (materialType == "bricks") {
                    amount = amount * quantity;

                    if (materialType == "bricks") {
                        amount = amount * quantity;

                        if (materialType == "bricks" && isVerifiedSupplier == true && isQualityCertified == true) {

                            projectStatus == 'Verified';

                            console.log("Bricks are Verified and Approved for the Project");
                            console.log("Bricks Price : Rs." + amount);

                        } else {
                            projectStatus = 'Not Verified';
                            console.log("You are project material is still pending to verification!");
                        }
                    }
                }
                break;
            case "sand":
                amount = 8000;

                if (materialType == "sand") {
                    amount = amount * quantity;

                    if (materialType == "sand" && isVerifiedSupplier == true && isQualityCertified == true) {

                        projectStatus == 'Verified';

                        console.log("Sand are Verified and Approved for the Project");
                        console.log("Sand Price : Rs." + amount);

                    } else {
                        projectStatus == 'Not Verified';
                        console.log("You are project material is still pending to verification!");
                    }
                }
                break;
            default:
                console.log("Material Not Found");
        }

        if (deliveryVerify = true) {

            if (quantity > 0 && isVerifiedSupplier == true && isQualityCertified == true) {
                totalAmount = amount + DeliveryCharge;

                console.log("Delivery Charge : Rs." + DeliveryCharge);
                console.log("Total Amount : Rs." + totalAmount);

            } else if (isUrgentDelivery == true) {
                totalAmount = amount + (DeliveryCharge * urgentDelivery);
                console.log("You are claim urgent delivery");
                console.log("Urgent Delivery Charge : Rs." + (DeliveryCharge * urgentDelivery));
                console.log("Total Amount : Rs." + totalAmount);

            } else {
                console.log("Your Entered Details are incorrect!");
            }

        }

        if (projectStatus != '') {
            projectStatus = 'Not Verified';
            console.log("Your Project is " + projectStatus + "!");
        } else {
            projectStatus = 'Verified';
            console.log("Project Manager is " + projectStatus + " your project materials and delivery charges.");
            console.log("Thank You!");
        }

    } else if (isQualityCertified == false || isVerifiedSupplier == false) {
        projectStatus = 'Not Verified';
        console.log("Your Project is " + projectStatus + "!");
        console.log("Thank You!");
    }

}

