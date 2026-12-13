console.log("=================== 7. Library Book Borrowing System ===================");
console.log("");

let membershipType = "Gold";
let membershipActive = true;

let borrowedBooks = 3;
let hasOverdueBooks = false;
let bookAvailable = true;

let borrowingLimit = 0;

if (membershipActive == true) {

    if (membershipType == "Basic") {
        borrowingLimit = 2;
    } else if (membershipType == "Premium") {
        borrowingLimit = 5;
    } else if (membershipType == "Gold") {
        borrowingLimit = 10;
    } else {
        console.log("Invalid Membership Type");
    }

    if (borrowingLimit > 0) {

        if (borrowedBooks < borrowingLimit) {

            if (hasOverdueBooks == false) {

                if (bookAvailable == true) {
                    console.log("Book Issued Successfully");
                    console.log("Membership Type: " + membershipType);
                    console.log("Borrowing Limit: " + borrowingLimit);
                    console.log("Currently Borrowed: " + borrowedBooks);
                    console.log("Overdue Books: No");

                } else {
                    console.log("Book is Not Available");
                }

            } else {
                console.log("Book Issue Rejected");
                console.log("Please Return Overdue Books");
            }

        } else {
            console.log("Borrowing Limit Reached");
        }
    }

} else {
    console.log("Membership is Not Active");
    console.log("Book Issue Rejected");
}    