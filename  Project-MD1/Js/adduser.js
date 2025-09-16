let userList = JSON.parse(localStorage.getItem("userList")) || [];
let userName = document.getElementById("userName");
let birthday = document.getElementById("birthday");
let role = document.getElementById("role");
let email = document.getElementById("email");
let button = document.getElementById("addNew");
let add = document.getElementById("add");
let back = document.getElementById("back");
let active = document.getElementById("active");
let deactive = document.getElementById("deactive");
let button01 = document.getElementById("button01");
let button02 = document.getElementById("button02");
let radios = document.getElementsByName("Status");
let password = document.getElementById("password");

function getValueRadio() {
  let checkedValue = "";
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      checkedValue = radios[i].value;
    }
  }
  return checkedValue;
}

function isEmail(email) {
  if (typeof email !== 'string') return false;
  if (!email.includes('@')) return false;

  const parts = email.split('@');
  if (parts.length !== 2) return false;

  const domain = parts[1];
  if (!domain.includes('.')) return false;

  return true;
}

add.onclick = function () {
  let checkedValue = getValueRadio();

  if (
    userName.value === "" ||
    email.value === "" ||
    password.value === "" ||
    role.value === "" ||
    birthday.value === "" ||
    checkedValue === ""
  ) {
    showError("Ban chưa điền đủ thông tin !!!");
    return;
  }
  if (!isEmail(email.value)) {
    showError("Email không hợp lệ. Vui lòng nhập đúng định dạng.");
    return;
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
  for (let i = 0; i < userList.length; i++) {
    if (email.value === userList[i].email) {
      showError("Email này đã được đăng ký !!!");
      return;
    }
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
    name: name(userName.value),
    email: email.value,
    password: password.value,
    role: role.value,
    birthday: birthday.value,
    status: checkedValue,
  };
  userList.push(newUser);
  localStorage.setItem("userList", JSON.stringify(userList));

  let message = document.getElementById("success-message");
  message.style.display = "block";
  setTimeout(function () {
    message.style.display = "none";
    window.location.href = "./management.html";
  }, 1500);
};

back.onclick = function () {
  window.location.href = "./login.html";
};

button01.onclick = function (event) {
  event.preventDefault();
  window.location.href = "./management.html";
};

button02.onclick = function (event) {
  event.preventDefault();
  window.location.href = "./login.html";
};

function showError(message) {
  let errorBox = document.getElementById("error-message");
  errorBox.textContent = "❌ " + message;
  errorBox.style.display = "block";
  setTimeout(() => {
    errorBox.style.display = "none";
  }, 2500);
}
