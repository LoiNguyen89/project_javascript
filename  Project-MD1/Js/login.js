let userList = JSON.parse(localStorage.getItem("userList") || "[]");
let button = document.getElementById("button");
let email = document.getElementById("email");
let password = document.getElementById("password");
let click = document.getElementById("click");

button.onclick = function () {
  if (email.value === "") {
    showError("Email không được để trống!");
    return;
  }

  if (password.value === "") {
    showError("Password không được để trống!");
    return;
  }

  let found = false;
  let emailExists = false;

  for (let i = 0; i < userList.length; i++) {
    if (email.value === userList[i].email) {
      emailExists = true;

      if (password.value === userList[i].password) {
        found = true;
        let message = document.getElementById("success-message");
        message.style.display = "block";
        setTimeout(function () {
          message.style.display = "none";
          window.location.href = "./management.html";
        }, 1500);
        break;
      }
    }
  }

  if (!emailExists) {
    showError("Email không tồn tại, xin mời đăng ký tài khoản mới!");
    return;
  }

  if (!found) {
    showError("Mật khẩu không đúng!");
    return;
  }
};

function showError(message) {
  let errorBox = document.getElementById("error-message");
  errorBox.textContent = "❌ " + message;
  errorBox.style.display = "block";
  setTimeout(() => {
    errorBox.style.display = "none";
  }, 2500);
}
click.onclick = function (event) {
  event.preventDefault();
  window.location.href = "../index.html";
};