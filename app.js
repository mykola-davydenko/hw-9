// localStorage.setItem("key", "I love JavaScript")
// const user = {
//     name: "Mykola",
//     age: 14,
// }
// localStorage.setItem("userInfo", JSON.stringify(user))
// const parseData = localStorage.getItem("key")
// console.log(parseData);

// const { jsx } = require("react/jsx-runtime");

// const boxRef = document.querySelector(".box");
// const checkRef = document.querySelector(".check");
// const bodyRef = document.body;

// const applyTheme = (theme) => {
//   bodyRef.classList.toggle("dark", theme === "dark");
//   checkRef.classList.toggle("active", theme === "dark");
//   localStorage.setItem("isActive", theme);
// };

// applyTheme(localStorage.getItem("isActive") || "light");

// boxRef.addEventListener("click", () => {
//   const newTheme = checkRef.classList.contains("active") ? "light" : "dark";
//   applyTheme(newTheme);
// });







// const input = document.querySelector("#nameInput");
// const btn = document.querySelector("#saveBtn");
// const clearBtn = document.getElementById("clearBtn");
// const text = document.querySelector("#textArea");

// const savedName = localStorage.getItem("userName") || ""
// input.value = savedName

// clearBtn.addEventListener("click", () => {
//   localStorage.removeItem("userName")
//   localStorage.removeItem("comment")
// })


// btn.addEventListener("click", () => {
//   localStorage.setItem("userName", input.value)
//   input.value = ""
// })

// const saveText = localStorage.getItem("comment") || ""
// text.value = saveText

// text.addEventListener("input", () => {
//   localStorage.setItem("comment", text.value)
// })














const form = document.querySelector(".js-form");
const nameInput = document.querySelector(".js-name");
const surnameInput = document.querySelector(".js-surname");
const phoneInput = document.querySelector(".js-phone");
const emailInput = document.querySelector(".js-email");
const list = document.querySelector(".js-list");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = null;

function save() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
  render();
}

function render() {
  list.innerHTML = contacts.map((c,i) => `
    <li class="item" data-idx="${i}">
      <p><b>${c.name} ${c.surname}</b></p>
      <p>${c.phone}</p>
      <p>${c.email}</p>
      <button class="btn-edit">Редагувати</button>
      <button class="btn-dell">Видалити</button>
    </li>
  `).join("");
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const contact = {
    name: nameInput.value.trim(),
    surname: surnameInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim()
  };

  if(editIndex !== null){
    contacts[editIndex] = contact;
    editIndex = null;
  } else {
    contacts.push(contact);
  }

  form.reset();
  save();
});

list.addEventListener("click", e => {
  const li = e.target.closest("li");
  if(!li) return;
  const idx = Number(li.dataset.idx);

  if(e.target.classList.contains("btn-dell")){
    contacts.splice(idx,1);
    save();
  }

  if(e.target.classList.contains("btn-edit")){
    const c = contacts[idx];
    nameInput.value = c.name;
    surnameInput.value = c.surname;
    phoneInput.value = c.phone;
    emailInput.value = c.email;
    editIndex = idx;
  }
});

render();