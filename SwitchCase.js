function runTests(testtype) {

    switch (testtype) {
        case "smoke":
            console.log("Running smoke tests...");
            break;
        case "regression":
            console.log("Running regression tests...");
            break;
        default:
            console.log("Unknown test type.");
    }

}

runTests("smoke");
//runTests("regression");
runTests("performance");


function runTests(testtype) {

    switch (true) {
        case testtype === "smoke":
            console.log("Running smoke tests...");
            break;
        case testtype === "regression":
            console.log("Running regression tests...");
            break;
        default:
            console.log("Unknown test type.");
    }

}

runTests("smoke");
runTests("regression");
runTests("performance");