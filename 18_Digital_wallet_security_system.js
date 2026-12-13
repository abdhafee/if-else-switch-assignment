console.log("=================== 18. Digital Wallet Security System ====================");
console.log("");

let isWalletActive = true;

let correctPin = 1234;
let enteredPin = 1234;

let correctOTP = 4567;
let enteredOTP = 4567;

let pinAttempts = 0;
let pinVerified = true;

let transactionAmount = 55000;
let maxTransactionLimit = 50000;
let walletBalance = 100000;
let transactionStatus = "";

let dailyLimits = 200000;

if (isWalletActive == true) {
    if (correctPin == enteredPin) {
        console.log("PIN Verified");
        console.log("")
    } else {
        pinAttempts++;
        pinVerified = false;
        console.log("Incorrect PIN");
        console.log(pinAttempts + " Attempt(s) made");
        if (pinAttempts >= 3) {
            console.log("Wallet Blocked");
        }
    }

    if (pinVerified == true) {
        if (walletBalance >= transactionAmount) {

            if (transactionAmount > maxTransactionLimit) {
                console.log("Transaction amount exceeds the maximum transaction limit.");
                console.log("Please verify the OTP request!");
                console.log("")

                if (correctOTP == enteredOTP) {
                    console.log("OTP Verified");
                    console.log("")
                    console.log("============ welcome to digital banking transactions ==============");
                    console.log("");

                    console.log("Transfer Amount : Rs. "+transactionAmount  + "/=");
                    console.log("Rs. " + transactionAmount + "/=" + " Debited from Wallet");
                    console.log("Remaining Balance: Rs. " + (walletBalance - transactionAmount)  + "/=");
                    transactionStatus = "Successful";
                    console.log("Transaction Status : " + transactionStatus);
                } else {
                    console.log("Incorrect OTP");
                }
            } else {
                if (transactionAmount <= dailyLimits) {
                    transactionStatus = "Successful";


                    console.log("")
                    console.log("============ welcome to digital banking transactions ==============");
                    console.log("");

                    console.log("Transfer Amount : Rs. "+transactionAmount  + "/=");

                    console.log("Rs. " + transactionAmount + "/=" + " Debited from Wallet");
                    console.log("Remaining Balance: Rs. " + (walletBalance - transactionAmount) + "/=");
                    console.log("Transaction Status : " + transactionStatus);

                } else {
                    transactionStatus = "Failed";
                    console.log("Transaction Status : " + transactionStatus);
                    console.log("Exceeded Daily Limit");
                }

            }
        } else {
            console.log("Insufficient Balance");
        }
    }

} else {
    console.log("Wallet Not activated");
}
