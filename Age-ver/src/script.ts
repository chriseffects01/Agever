// const submitButton = document.getElementById('submit')!;
// const resetBtn = document.getElementById('reset')!;

// const message = document.getElementById('message')!;
// const messageArr: string[] = [
//   'Please enter a valid number🚫',
//   'You are allowed to enter🥳',
//   'You have 1 year remaining 👌 ',
//   '',
//   'Do you want to reset',
// ];

// function checkAge() {
//   const input = parseInt(
//     (document.getElementById('ageInput') as HTMLInputElement).value
//   ) as number;

//   if (isNaN(input) || input <= 0) {
//     message.textContent = `${messageArr[0]}`;
//   }

//   message.textContent = yearsRemaining(input);
// }

// submitButton.addEventListener('click', checkAge);

// function resetForm() {
//   //   document.getElementById("ageInput") .value = "";

//   (
//     document.getElementById('ageInput') as HTMLInputElement
//   ).value = `${messageArr[3]}`;

//   message.textContent = `${messageArr[3]}`;
// }

// function confirmReset(message: string) {
//   const reset = confirm(message);
//   if (!reset) return;
//   // if(reset) resetForm();
//   resetForm();
// }

// resetBtn.addEventListener('click', () => {
//   confirmReset(`${messageArr[4]}`);
// });

// function yearsRemaining(age: number, minAge: number = 18): string {
//   if (age >= minAge) {
//     return `${messageArr[1]}`;
//   }
//   let remAge: number = minAge - age;

//   if (remAge === 1) {
//     return `${messageArr[2]}`;
//   }

//   return `You have ${remAge} years remaining 😒`;
// }
