const submitButton = document.getElementById('submit');
const resetBtn = document.getElementById('reset');
const message = document.getElementById('message');
const messageArr = [
  'Please enter a valid number🚫',
  'You are allowed to enter🥳',
  'You have 1 year remaining 👌 ',
  '',
  'Do you want to reset',
];
function checkAge() {
  const input = parseInt(document.getElementById('ageInput').value);
  if (isNaN(input) || input <= 0) {
    message.textContent = `${messageArr[0]}`;
  } else {
    message.textContent = yearsRemaining(input);
  }
}
submitButton.addEventListener('click', checkAge);
function resetForm() {
  //   document.getElementById("ageInput") .value = "";
  document.getElementById('ageInput').value = `${messageArr[3]}`;
  message.textContent = `${messageArr[3]}`;
}
function confirmReset(message) {
  const reset = confirm(message);
  if (!reset) return;
  // if(reset) resetForm();
  resetForm();
}
resetBtn.addEventListener('click', () => {
  confirmReset(`${messageArr[4]}`);
});
function yearsRemaining(age, minAge = 18) {
  if (age >= minAge) {
    return `${messageArr[1]}`;
  }
  let remAge = minAge - age;
  if (remAge === 1) {
    return `${messageArr[2]}`;
  }
  return `You have ${remAge} years remaining 😒`;
}
// export {};
//# sourceMappingURL=script.js.map
