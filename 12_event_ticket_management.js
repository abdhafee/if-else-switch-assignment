
console.log("=================== 12. Event Ticket Management ====================");
console.log("");

let ticketCategory = "Silver";
let ticketQuantity = 3;
let availableTickets = 100;
let customerAge = 20;

let ticketPrice = 0;
let totalAmount = 0;
let discount = 0;
let finalAmount = 0;

if (ticketQuantity <= 0) {

    console.log("Invalid Ticket Quantity");

} else if (ticketQuantity <= 5) {

    console.log("Maximum 5 Tickets Only Allowed");

} else {

    switch (ticketCategory) {

        case "Silver":
            ticketPrice = 2000;
            break;

        case "Gold":
            ticketPrice = 5000;
            break;

        case "Platinum":
            ticketPrice = 10000;
            break;

        case "VIP":
            ticketPrice = 15000;
            break;

        default:
            console.log("Invalid Ticket Category");
            break;
    }

    if (ticketPrice > 0) {

    
        if (ticketQuantity <= availableTickets) {

            if (ticketCategory == "VIP") {

                if (customerAge >= 18) {

                    totalAmount = ticketPrice * ticketQuantity;

                    if (ticketQuantity >= 3) {
                        discount = totalAmount * 5 / 100;
                    }

                    finalAmount = totalAmount - discount;

                    console.log("Ticket Category: " + ticketCategory);
                    console.log("Ticket Price: Rs. " + ticketPrice);
                    console.log("Ticket Quantity: " + ticketQuantity);
                    console.log("Total Amount: Rs. " + totalAmount);
                    console.log("Discount: Rs. " + discount);
                    console.log("Final Amount: Rs. " + finalAmount);
                    console.log("Ticket Booking Successful");

                } else {
                    console.log("VIP Tickets Require Minimum Age 18");
                    console.log("Booking Rejected");
                }

            } else {

                totalAmount = ticketPrice * ticketQuantity;

                if (ticketQuantity >= 3) {
                    discount = totalAmount * 5 / 100;
                }

                finalAmount = totalAmount - discount;

                console.log("Ticket Category: " + ticketCategory);
                console.log("Ticket Price: Rs. " + ticketPrice);
                console.log("Ticket Quantity: " + ticketQuantity);
                console.log("Total Amount: Rs. " + totalAmount);
                console.log("Discount: Rs. " + discount);
                console.log("Final Amount: Rs. " + finalAmount);
                console.log("Ticket Booking Successful");
            }

        } else {
            console.log("Tickets Not Available");
            console.log("Booking Rejected");
        }
    }
}
