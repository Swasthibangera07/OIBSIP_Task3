
function convertTemperature() {
  
  const temp = parseFloat(document.getElementById("tempInput").value);
  const from = document.querySelector('input[name="unitFrom"]:checked').value;
  const to = document.querySelector('input[name="unitTo"]:checked').value;
  const resultDiv = document.getElementById("result");

  if (isNaN(temp)) {
    resultDiv.textContent = "❌ Please enter a valid number!";
    resultDiv.classList.add("show");
    return;
  }

  let result;

  if (from === "celsius") {
    if (to === "fahrenheit") result = (temp * 9/5) + 32;
    else if (to === "kelvin") result = temp + 273.15;
    else result = temp;
  } else if (from === "fahrenheit") {
    if (to === "celsius") result = (temp - 32) * 5/9;
    else if (to === "kelvin") result = (temp - 32) * 5/9 + 273.15;
    else result = temp;
  } else if (from === "kelvin") {
    if (to === "celsius") result = temp - 273.15;
    else if (to === "fahrenheit") result = (temp - 273.15) * 9/5 + 32;
    else result = temp;
  }

  resultDiv.textContent = `${temp} ${capitalize(from)} = ${result.toFixed(2)} ${capitalize(to)}`;
  resultDiv.classList.add("show");
}

function resetForm() {
  document.getElementById("tempInput").value = "";
  document.getElementById("result").textContent = "";
  document.getElementById("result").classList.remove("show");

  document.querySelector('input[name="unitFrom"][value="celsius"]').checked = true;
  document.querySelector('input[name="unitTo"][value="fahrenheit"]').checked = true;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

