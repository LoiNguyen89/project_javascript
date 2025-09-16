let userList = JSON.parse(localStorage.userList);
let userCode = document.getElementById("userCode");
let exitIndex = +localStorage.getItem("indexEdit");
userCode.value = userList[exitIndex].usercode;
let userName = document.getElementById("userName");
userName.value = userList[exitIndex].name;
let birthday = document.getElementById("birthday");
let role = document.getElementById("role");
let email = document.getElementById("email");
email.value = userList[exitIndex].email;
let button = document.getElementById("addNew");
let add = document.getElementById("add");
let back = document.getElementById("back");
let active = document.getElementById("active");
let deactive = document.getElementById("deactive");
let button01 = document.getElementById("button01");
let button02 = document.getElementById("button02");
let password = document.getElementById("password");
password.value = userList[exitIndex].password;
let addnew = document.getElementById("addnew");

let radios = document.getElementsByName("Status");
function getValueRadio() {
  let checkedValue = "";
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      checkedValue = radios[i].value;
    }
  }
  return checkedValue;
}
add.onclick = function () {
  let checkedValue = getValueRadio();
  let usercodeInput = userCode.value.toUpperCase();
  if (
    userName.value === "" ||
    email.value === "" ||
    password.value === "" ||
    role.value === "" ||
    birthday.value === "" ||
    checkedValue === ""
  ) {
    showError("Bạn chưa điền đủ thông tin !!!");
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
    usercode: usercodeInput,
    id: Math.random(),
    name: name(userName.value),
    email: email.value,
    password: password.value,
    role: role.value,
    birthday: birthday.value,
    status: checkedValue,
  };

  let indexEdit = JSON.parse(localStorage.indexEdit);
  userList[indexEdit] = newUser;
  localStorage.setItem("userList", JSON.stringify(userList));
  let message = document.getElementById("success-message");
  message.style.display = "block";
  setTimeout(function () {
    message.style.display = "none";
    window.location.href = "./management.html";
  }, 1000);
};

back.onclick = function () {
  window.location.href = "./management.html";
};

button01.onclick = function (event) {
  event.preventDefault();
  window.location.href = "./management.html";
};

addnew.onclick = function (event) {
  event.preventDefault();
  window.location.href = "./adduser.html";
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
