console.log("=================== 10. Warehouse Product Dispatch ===================");
console.log("");

let productInStock = true;
let qualityPassed = true;
let packagingCompleted = true;
let addressVerified = true;

let isFragile = true;
let specialPackaging = true;

if (productInStock == true) {

    if (qualityPassed == true) {

        if (packagingCompleted == true) {

            if (addressVerified == true) {

                if (isFragile == true) {

                    if (specialPackaging == true) {
                        console.log("Dispatch Confirmed");
                        console.log("Special Packaging Completed");
                        
                    } else {
                        console.log("Dispatch Rejected");
                        console.log("Fragile Product Requires Special Packaging");
                    }

                } else {
                    console.log("Dispatch Confirmed");
                }

            } else {
                console.log("Dispatch Rejected");
                console.log("Delivery Address Not Verified");
            }

        } else {
            console.log("Dispatch Rejected");
            console.log("Packaging Not Completed");
        }

    } else {
        console.log("Dispatch Rejected");
        console.log("Product Failed Quality Inspection");
    }

} else {
    console.log("Dispatch Rejected");
    console.log("Product is Out of Stock");
}