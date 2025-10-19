var bookMarkNameInput = document.getElementById("bookmarkName");
var websiteUrlInput = document.getElementById("bookmarkURL");

var allBookMarks;
if (localStorage.getItem("bookMarksContainer") === null) {
  allBookMarks = [];
} else {
  allBookMarks = JSON.parse(localStorage.getItem("bookMarksContainer"));
  displayBookMarks();
}
function submitBookMark() {
  if (ValidateInputs() == true) {
    var bookMark = {
      name: bookMarkNameInput.value,
      URL: websiteUrlInput.value,
    };
    allBookMarks.push(bookMark);
    console.log(bookMark);
    localStorage.setItem("bookMarksContainer", JSON.stringify(allBookMarks));
    displayBookMarks();
    clearInputs();
  } 
  else {
    showValidation();
  }
}

function clearInputs() {
  bookMarkNameInput.value = null;
  websiteUrlInput.value = null;
}

function displayBookMarks() {
  var cartona = "";
  for (var i = 0; i < allBookMarks.length; i++) {
    cartona += ` <tbody id="BookMarkData">
          <tr>
            <td>${i + 1}</td>
            <td>${allBookMarks[i].name}</td>
            <td>
              <a class="btn btn-success btn-sm" href="${
                allBookMarks[i].URL
              }" target="_blank" rel="noopener">
                <i class="fa-solid fa-eye"></i> Visit
              </a>
            </td>  
            <td>
              <button class="btn btn-danger btn-sm" onclick="deleteBookMark(${i})">
                <i class="fa-solid fa-trash"></i> Delete
              </button>
            </td>
          </tr>
        </tbody>  `;
  }
  document.getElementById("BookMarkData").innerHTML = cartona;
}
function deleteBookMark(index) {
  allBookMarks.splice(index, 1);
  localStorage.setItem("bookMarksContainer", JSON.stringify(allBookMarks));
  displayBookMarks();
}

function ValidateInputs() {
  var BookMarkRegex = /^.{3,}$/;
  var BookMarkUrlRegex =
    /^(https?:\/\/)?(www\.)?[a-zA-Z0-9_-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?(\/\S*)?$/;

  var bookmarkName = bookMarkNameInput.value;
  var bookmarkURL = websiteUrlInput.value;

  if (
    BookMarkRegex.test(bookmarkName) === true &&
    BookMarkUrlRegex.test(bookmarkURL) === true
  ) {
    console.log("match");
    bookMarkNameInput.classList.add("is-valid");
    bookMarkNameInput.classList.remove("is-invalid");
    websiteUrlInput.classList.add("is-valid");
    websiteUrlInput.classList.remove("is-invalid");
    return true;
  } else {
    console.log("no match");
    bookMarkNameInput.classList.add("is-invalid");
    bookMarkNameInput.classList.remove("is-valid");
    websiteUrlInput.classList.add("is-invalid");
    websiteUrlInput.classList.remove("is-valid");

    return false;
  }
}
function showValidation() {
  var Validation = document.getElementById("Validation");
  const modal = new bootstrap.Modal(Validation);
  modal.show();
}
