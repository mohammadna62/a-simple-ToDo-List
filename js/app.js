const openModalButton = document.querySelector(".open-modal-button");
const modalScreen = document.querySelector(".modal-screen");
const closeModal = document.querySelector(".close-modal-x");
const cancelElem = document.querySelector(".cancel");
const inputModelAddTask = document.querySelector(".input");
const createModelAddTask = document.querySelector(".create");
const todosContainer = document.querySelector(".todos-container");

openModalButton.addEventListener("click", showModal);
closeModal.addEventListener("click", hiddenModal);
cancelElem.addEventListener("click", hiddenModal);
document.body.addEventListener("keydown",hiddenModalWithEscape );
createModelAddTask.addEventListener("click", addToDo);

// <------functions zone------->

function hiddenModal() {
  modalScreen.classList.add("hidden");
  inputModelAddTask.value = "";
}
function showModal() {
  modalScreen.classList.remove("hidden");
}

function addToDo() {
  const newTodoTitle = inputModelAddTask.value;


  todosContainer.insertAdjacentHTML(
    "beforeend",
    `<article class="todo">
      <div class="todo-data">
        <p>${newTodoTitle}</p>
      </div>
      <div class="todo-buttons" onclick="removeTodo(event)">
        <button class="delete">حذف</button>
      </div>
    </article>`
  );
  
  hiddenModal();
  inputModelAddTask.value = "";
}
function removeTodo(event) {
  const mainTodoParent = event.target.parentElement.parentElement
  mainTodoParent.remove()
  }

  function hiddenModalWithEscape(event) {
  if (event.key === "Escape") {
    hiddenModal();
  }
}