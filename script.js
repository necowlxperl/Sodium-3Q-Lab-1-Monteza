const c= 2.9978;

function calculateRelativisticKE() {
    let velocity = parseFloat(document.getElementById("input-velocity").value)
    let mass = parseFloat(document.getElementById("input-velocity").value)
    let KE = (mass)*(c**2)/Math.sqrt(1/1-(velocity**2)/(c**2));

let output = `The Relative Kinetic Energy ${KE}.Joules`;
document.getElementById("result-KE").innerText = output;

}

