let userList = JSON.parse(localStorage.userList || "[]");
let button = document.getElementById("button");
let email = document.getElementById("email");
let username = document.getElementById("username");
let password = document.getElementById("password");
let click = document.getElementById("click");

function isEmail(email) {
  if (typeof email !== "string") return false;
  if (!email.includes("@")) return false;

  const parts = email.split("@");
  if (parts.length !== 2) return false;

  const domain = parts[1];
  if (!domain.includes(".")) return false;

  return true;
}

button.onclick = function () {
  if (!isEmail(email.value)) {
    showError("Email không hợp lệ. Vui lòng nhập đúng định dạng.");
    return;
  }
  for (let i = 0; i < userList.length; i++) {
    if (email.value === userList[i].email) {
      showError("Email này đã được đăng ký!");
      return;
    }
  }

  let pass = password.value;
  let hasLowercase = /[a-z]/.test(pass);
  let hasUppercase = /[A-Z]/.test(pass);
  let hasNumber = /[0-9]/.test(pass);
  let isLongEnough = pass.length >= 8;

  if (!hasLowercase || !hasUppercase || !hasNumber || !isLongEnough) {
    showError(
      "Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ thường, chữ hoa và số."
    );
    return;
  }

  function name(str) {
    str = str.toLowerCase();
    let words = str.split(" ");
    for (let i = 0; i <= words.length - 1; i++) {
      words[i];
      let letters = words[i].split("");
      letters[0] = letters[0].toUpperCase();
      words[i] = letters.join("");
    }
    let result = words.join(" ");
    return result;
  }

  let newUser = {
    usercode: `TR${Math.floor(Math.random() * 9000) + 1}`,
    id: Math.random(),
    name: name(username.value),
    email: email.value,
    role: "newbie",
    birthday: "",
    status: "Active",
    password: password.value,
  };

  userList.push(newUser);
  localStorage.userList = JSON.stringify(userList);

  let message = document.getElementById("success-message");
  message.style.display = "block";
  setTimeout(function () {
    message.style.display = "none";
    window.location.href = "./Pages/login.html";
  }, 1500);
};

function showError(message) {
  let errorBox = document.getElementById("error-message");
  errorBox.textContent = "❌ " + message;
  errorBox.style.display = "block";
  setTimeout(() => {
    errorBox.style.display = "none";
  }, 2500);
}

click.onclick = function () {
  window.location.href = "./Pages/login.html";
};
