console.log("=================== 13. Traffic Signal Control System ====================");
console.log("");

let signalColor = "red";
let emergencyVehicleStatus = false;
let pedestrianCrossingStatus = false;
let trafficPoliceOverride = true;
let isNotFollowRule = true;



if (emergencyVehicleStatus == true) {
    console.log("Emergency Vehicle Detected! Please Make Way.");

}else{

   switch(signalColor){
    case "red":
        console.log("Stop! The Light is Red.");
        break;

    case "yellow":
        console.log("Caution! The Light is Yellow.");
        break;

    case "green":
        console.log("Go! The Light is Green.");
        break;

    default :
        console.log("Signal color is not worked!");
   }
}

console.log("");

if(isNotFollowRule == true && signalColor == "red"){
    console.log("Waiting is mandatory! You didn't follow the road rules,");

    if(trafficPoliceOverride == true && trafficPoliceOverride != null){
    console.log("Traffic Police Override Activated! Please Follow Traffic Police Instructions.");

    }
}

else if(pedestrianCrossingStatus == true){
    console.log("Pedestrian crossing is active, vehicles must stop.");
}