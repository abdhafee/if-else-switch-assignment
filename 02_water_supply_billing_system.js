console.log("=================== 2. Water Supply Billing System ====================");
console.log("");

let waterUnits = 60;

let serviceCharge = 0;
let usageCharge = 0;



if(waterUnits <= 0){
    console.log("Invalid Usage");

}else if(waterUnits <= 10){
    usageCharge = 20 * waterUnits;
    serviceCharge = 300;

}else if(waterUnits >= 10 && waterUnits <= 20){
    usageCharge = (10 * 20) + ((waterUnits - 10) * 30);
    serviceCharge = 400; 
    
}else if(waterUnits >= 20 && waterUnits <= 40){
    usageCharge = (10 * 20) + (10 * 30) + ((waterUnits - 20) * 40);
    serviceCharge = 400;

}else if(waterUnits >= 40){
    usageCharge = (10 * 20) + (10 * 30) + (20 * 40) + ((waterUnits - 40) * 50);
    serviceCharge = 500;
}

let subtotal = usageCharge + serviceCharge;
let vat = subtotal * 0.18;
let totalAmount = subtotal + vat;

console.log("Units Used: Rs "+waterUnits);
console.log("Usage Amount: Rs "+usageCharge);
console.log("Service Charge: Rs "+serviceCharge);
console.log("VAT (18%): Rs. " + vat.toFixed(2));
console.log("Total Amount: Rs. " + totalAmount.toFixed(2));