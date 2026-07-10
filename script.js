// ============================
// ELEMENTS
// ============================

const form = document.querySelector("#noteForm");
const title = document.querySelector("#title");
const noteText = document.querySelector("#notetext");

const addBtn = document.querySelector(".add");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const popup = document.querySelector(".formPopup");
const closePopup = document.querySelector("#closepopup");

const noteTitle = document.querySelector("#noteTitle");
const noteDescription = document.querySelector("#noteDescription");

const frontNote = document.querySelector(".front");
const deleteBtn = document.querySelector(".delete");

const createBtn = document.querySelector(".create-btn");
const imageUrl = document.querySelector("#imageUrl");
const noteImage = document.querySelector("#noteImage");


// ============================
// DATA
// ============================

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let currentIndex = notes.length > 0 ? notes.length - 1 : 0;
// ============================
// SAVE TO LOCAL STORAGE
// ============================ 

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// ============================
// RENDER NOTE
// ============================

function renderNote(animation = "") {

    if (notes.length === 0) {

        noteDescription.textContent =
            "Click the + button to create your first note.";

        return;
    }

    if (animation !== "") {

        frontNote.classList.remove("slide-left", "slide-right", "pop");

        void frontNote.offsetWidth;

        frontNote.classList.add(animation);

    }

    const currentNote = notes[currentIndex];

    noteTitle.textContent = currentNote.notetitle;
    noteDescription.textContent = currentNote.noteContent;

    if (currentNote.image) {

        noteImage.src = currentNote.image;
        noteImage.style.display = "block";

    } else {

        noteImage.src = "";
        noteImage.style.display = "none";

    }
}


// ============================
// POPUP
// ============================

function openPopup() {
    popup.classList.remove("hide");
    setTimeout(() => {
        title.focus();
    }, 100);
}

function closeForm() {
    popup.classList.add("hide");
    form.reset();
}

addBtn.addEventListener("click", openPopup);

closePopup.addEventListener("click", function (e) {
    e.preventDefault();
    closeForm();
});



// ============================
// CREATE NOTE
// ============================

document.addEventListener("keydown", function (e) {

    if (e.key === "Enter" && !popup.classList.contains("hide")) {

        e.preventDefault();

        createBtn.click();

    }

});

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const noteTitleValue = title.value.trim();
    const noteContentValue = noteText.value.trim();
    const image = imageUrl.value.trim();

    if (noteTitleValue === "" || noteContentValue === "") {

        alert("Please fill all fields.");
        return;

    }

    // Validate image URL (optional)
    if (image !== "") {

        try {

            new URL(image);

        } catch {

            alert("Please enter a valid image URL.");
            return;

        }

    }


    const note = {

        notetitle: noteTitleValue,
        noteContent: noteContentValue,
        image

    };

    notes.push(note);

    saveNotes();

    currentIndex = notes.length - 1;

    renderNote("pop");

    closeForm();

});

// ============================
// NEXT NOTE
// ============================

nextBtn.addEventListener("click", function () {

    if (notes.length === 0) return;

    currentIndex++;

    if (currentIndex >= notes.length) {

        currentIndex = 0;

    }

    renderNote("slide-left");

});

// ============================
// PREVIOUS NOTE
// ============================

prevBtn.addEventListener("click", function () {

    if (notes.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = notes.length - 1;

    }

    renderNote("slide-right");

});

// ============================
// DELETE NOTE
// ============================

deleteBtn.addEventListener("click", function () {

    if (notes.length === 0) {
        return;
    }

    let ans = confirm("Are you sure you want to delete this note?");

    if (!ans) {
        return;
    }

    // Delete current note
    notes.splice(currentIndex, 1);

    // Save changes
    saveNotes();

    // Fix index
    if (currentIndex >= notes.length && notes.length > 0) {
        currentIndex = notes.length - 1;
    }

    // If no notes left
    if (notes.length === 0) {

        noteTitle.textContent = "No Notes";
        noteDescription.textContent =
            "Click the + button to create your first note.";

        return;
    }

    renderNote("pop");

});

noteImage.addEventListener("error", function () {

    this.src = "";
    this.style.display = "none";

});

// ============================
// KEYBOARD SHORTCUTS
// ============================

document.addEventListener("keydown", function (e) {

    // Next Note
    if (e.key === "ArrowRight") {
        nextBtn.click();
    }

    // Previous Note
    if (e.key === "ArrowLeft") {
        prevBtn.click();
    }

    // New Note (N or +)
    if (e.key === "+") {
        e.preventDefault();
        addBtn.click();
    }

    // Close Popup
    if (e.key === "Escape") {
        closeForm();
    }

    if (e.key === "Delete") {

        deleteBtn.click();

    }

});

// ============================
// LOAD FIRST NOTE
// ============================

renderNote();