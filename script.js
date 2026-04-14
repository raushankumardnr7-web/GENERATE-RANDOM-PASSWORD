const passwordbox = document.getElementById("password");
const button = document.querySelector("button");

const length = 12;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "@#$%^&*(){}:<>?+_|/";

const allChars = uppercase + lowercase + number + symbol;

function createPassword() {
  let password = "";

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }

  passwordbox.value = password;
}

button.addEventListener("click", createPassword);