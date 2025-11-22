let bill;
let rate;
let tipAmount;
function calculatebtn() {
  bill = document.getElementById("bill");
  rate = document.getElementById("rate");
  let billValue = bill.value;
  let rateValue = rate.value;
  let billError = document.getElementById("billErrorMsg");
  let rateError = document.getElementById("rateErrorMsg");
  billError.style.display = "none";
  rateError.style.display = "none";
  if (bill.value === "" && rate.value === "") {
    billError.textContent = "Please enter a bill amount";
    rateError.textContent = "Please enter rate (%)";
    billError.style.display = "block";
    rateError.style.display = "block";
    bill.focus();
    return;
  }   else if (bill.value === "") {
    billError.textContent = "Please enter a bill amount";
    billError.style.display = "block";
    bill.focus();
    return;
  }
   else if (rate.value === "") {
    rateError.textContent = "Please enter rate (%)";
    rateError.style.display = "block"; // Turn it back on
    rate.focus();
    return;
  } else {
    let billValue = bill.value;
    let rateValue = rate.value;
    let result = billValue * (rateValue / 100);
    tipAmount = result;
    tipAmount = tipAmount.toFixed(2);
    tipAmount = parseFloat(tipAmount);
    document.getElementById(
      "tip-amount"
    ).textContent = `Tip Amount: ${tipAmount}$`;
    result = Number(billValue) + Number(tipAmount);
    result = result.toFixed(2)
    document.getElementById(
      "total-amount"
    ).textContent = `Total Amount: ${result}$`;
  }
  
}




