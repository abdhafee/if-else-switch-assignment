
console.log("");
console.log("=================== 20. Online Freelancing Project Assignment ====================");
console.log("");

let accountVerified = true;
let skillsMatch = true;
let freelancerRating = 4.5;
let activeProjects = 2;
let projectBudget = 25000;
let minimumBudget = 20000;
let escrowDeposited = true;

if (accountVerified == true) {
    console.log("Freelancer Account: Verified");

    if (skillsMatch == true) {
        console.log("Skills: Matched");

        if (freelancerRating >= 4.0) {
            console.log("Freelancer Rating: " + freelancerRating);

            if (activeProjects >= 0 && activeProjects < 3) {
                console.log("Active Projects: " + activeProjects);

                if (projectBudget >= minimumBudget) {
                    console.log("Project Budget: Rs. " + projectBudget);

                    if (escrowDeposited == true) {
                        console.log("Client Payment: Escrow Deposited");

                        console.log("");
                        console.log("Project Assignment Approved");

                    } else {
                        console.log("Client Payment Not Deposited");
                        console.log("Project Assignment Rejected");
                    }

                } else {
                    console.log("Project Budget Below Minimum Budget");
                    console.log("Project Assignment Rejected");
                }

            } else {
                console.log("Freelancer Has Reached Active Project Limit");
                console.log("Project Assignment Rejected");
            }

        } else {
            console.log("Freelancer Rating Must Be At Least 4.0");
            console.log("Project Assignment Rejected");
        }

    } else {
        console.log("Freelancer Skills Do Not Match");
        console.log("Project Assignment Rejected");
    }

} else {
    console.log("Freelancer Account Not Verified");
    console.log("Project Assignment Rejected");
}
