let userList = JSON.parse(localStorage.userList);
let search = document.getElementById("search");
let searchInput = document.getElementById("searchInput");
let tablebody = document.getElementById("tablebody");
let button01 = document.getElementById("button01");
let button02 = document.getElementById("button02");
let button03 = document.getElementById("button03");

let userUpdate = null;
rendertable();

function rendertable(searchUser = []) {
  if (searchUser.length > 0) {
    tablebody.innerHTML = "";
    for (let i in searchUser) {
      if (searchUser[i].status === "Active") {
        let tr = `
          <tr id="${searchUser[i].id}">
            <td>${searchUser[i].usercode}</td>
            <td>${searchUser[i].name}</td>
            <td>${searchUser[i].email}</td>
            <td>${searchUser[i].role}</td>
            <td>${searchUser[i].birthday}</td>
            <td>
              <div class="status">
                <span></span>
                ${searchUser[i].status}
              </div>
            </td>
            <td class="button">
              <a href="#" class="delete"><i class="fa-solid fa-trash-can"></i></a>
              <a href="#" class="update"><i class="fa-solid fa-pen"></i></a>
            </td>
          </tr>
        `;
        tablebody.innerHTML += tr;
      } else {
        let tr = `
          <tr id="${searchUser[i].id}">
            <td>${searchUser[i].usercode}</td>
            <td>${searchUser[i].name}</td>
            <td>${searchUser[i].email}</td>
            <td>${searchUser[i].role}</td>
            <td>${searchUser[i].birthday}</td>
            <td>
              <div class="statusOff">
                <span></span>
                ${searchUser[i].status}
              </div>
            </td>
            <td class="button">
              <a href="#" class="delete"><i class="fa-solid fa-trash-can"></i></a>
              <a href="#" class="update"><i class="fa-solid fa-pen"></i></a>
            </td>
          </tr>
        `;
        tablebody.innerHTML += tr;
      }
    }
  } else {
    tablebody.innerHTML = "";
    for (let i in userList) {
      if (userList[i].status === "Active") {
        let tr = `
          <tr id="${userList[i].id}">
            <td>${userList[i].usercode}</td>
            <td>${userList[i].name}</td>
            <td>${userList[i].email}</td>
            <td>${userList[i].role}</td>
            <td>${userList[i].birthday}</td>
            <td>
              <div class="status">
                <span></span>
                ${userList[i].status}
              </div>
            </td>
            <td class="button">
              <a href="#" class="delete"><i class="fa-solid fa-trash-can"></i></a>
              <a href="#" class="update"><i class="fa-solid fa-pen"></i></a>
            </td>
          </tr>
        `;
        tablebody.innerHTML += tr;
      } else {
        let tr = `
          <tr id="${userList[i].id}">
            <td>${userList[i].usercode}</td>
            <td>${userList[i].name}</td>
            <td>${userList[i].email}</td>
            <td>${userList[i].role}</td>
            <td>${userList[i].birthday}</td>
            <td>
              <div class="statusOff">
                <span></span>
                ${userList[i].status}
              </div>
            </td>
            <td class="button">
              <a href="#" class="delete"><i class="fa-solid fa-trash-can"></i></a>
              <a href="#" class="update"><i class="fa-solid fa-pen"></i></a>
            </td>
          </tr>
        `;
        tablebody.innerHTML += tr;
      }
    }
  }

  let deleteColection = document.getElementsByClassName("delete");
  for (let i = 0; i < deleteColection.length; i++) {
    deleteColection[i].onclick = function (event) {
      if (confirm("Ban co muon xoa hay khong")) {
        event.stopPropagation();
        event.preventDefault();
        let deleteID =
          +deleteColection[i].parentElement.parentElement.getAttribute("id");
        for (let j = 0; j < userList.length; j++) {
          if (deleteID === userList[j].id) {
            userList.splice(j, 1);
            localStorage.userList = JSON.stringify(userList);
            rendertable(userUpdate || []);
            return;
          }
        }
      }
    };
  }

  let updateColection = document.getElementsByClassName("update");
  for (let i = 0; i < updateColection.length; i++) {
    updateColection[i].onclick = function (event) {
      event.stopPropagation();
      event.preventDefault();
      let updateID =
        +updateColection[i].parentElement.parentElement.getAttribute("id");
      for (let j = 0; j < userList.length; j++) {
        if (updateID === userList[j].id) {
          localStorage.indexEdit = j;
          window.location.href = "./edit.html";
        }
      }
    };
  }
}

search.onclick = function (event) {
  event.preventDefault();
  let keyword = searchInput.value.trim().toLowerCase();

  if (keyword === "") {
    showError("Bạn để trống ô tìm kiếm kìaaaa !!!");
    rendertable();
    return;
  }
  let searchUser = [];
  for (let i = 0; i < userList.length; i++) {
    if (keyword === userList[i].name.toLowerCase()) {
      searchUser.push(userList[i]);
    }
  }
  if (searchUser.length === 0) {
    showError("Người dùng bạn tìm kiếm hiện chưa được thêm vào");
    return;
  }

  rendertable(searchUser);
};

button02.onclick = function (event) {
  event.preventDefault();
  window.location.href = "./adduser.html";
};

button03.onclick = function (event) {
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
