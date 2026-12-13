console.log("=================== 11. Job Recruitment System ===================");
console.log("");

let candidateAge = 21;
let candidateQualification = "degree";
let candidateExperience = 2;

let technicalTestScore = 70;
let communicationScore = 60;

let interviewRound = "complete";
let isHRApproved = true;

if (candidateAge >= 21 && candidateAge <= 30) {
    if (candidateQualification == "degree") {
        if (candidateExperience >= 2) {
            if (technicalTestScore >= 70) {
                if (communicationScore >= 60) {
                    if (interviewRound == "complete") {
                        if (isHRApproved == true) {
                            console.log("Dear Candidate, ");
                            console.log("Congratulations! Your application is shortlisted.");
                        } else {
                            console.log("Sorry! You are not selected. HR is not approved.");
                        }
                    } else {
                        console.log("Sorry! You are not selected. Interview round is not complete.");
                    }
                } else {
                    console.log("Sorry! You are not selected. Communication skills are low.");
                }
            } else {
                console.log("Sorry! You are not selected. Technical test score is low.");
            }
        } else {
            console.log("Sorry! You are not selected. Experience is less than 2 years.");
        }
    } else {
        console.log("Sorry! You are not selected. Qualification should be completed degree.");
    }
} else {
    console.log("Sorry! You are not selected. Age should be between 21 to 30 years.");
}
