const feedbackForm = document.getElementById("feedbackForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const ratingField = document.getElementById("rating");
const commentsField = document.getElementById("comments");
const characterCount = document.getElementById("characterCount");

function validateName() {
    let name = nameField.value.trim();

    if (name === "") {
        document.getElementById("nameError").textContent =
            "Please enter your name.";
        return false;
    } 
    else if (name.length < 2) {
        document.getElementById("nameError").textContent =
            "Name must be at least 2 characters.";
        return false;
    } 
    else {
        document.getElementById("nameError").textContent = "";
        return true;
    }
}

function validateEmail() {
    let email = emailField.value.trim();

    if (email === "") {
        document.getElementById("emailError").textContent = "";
        return true;
    } 
    else if (!emailField.validity.valid) {
        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";
        return false;
    } 
    else {
        document.getElementById("emailError").textContent = "";
        return true;
    }
}

function validateRating() {
    if (ratingField.value === "") {
        document.getElementById("ratingError").textContent =
            "Please select a rating.";
        return false;
    } 
    else {
        document.getElementById("ratingError").textContent = "";
        return true;
    }
}

function validateComments() {
    let comments = commentsField.value.trim();

    characterCount.textContent =
        commentsField.value.length + " / 1000 characters";

    if (comments === "") {
        document.getElementById("commentsError").textContent =
            "Please enter your feedback.";
        return false;
    } 
    else if (comments.length < 10) {
        document.getElementById("commentsError").textContent =
            "Please enter at least 10 characters.";
        return false;
    } 
    else if (comments.length > 1000) {
        document.getElementById("commentsError").textContent =
            "Comments cannot exceed 1000 characters.";
        return false;
    } 
    else {
        document.getElementById("commentsError").textContent = "";
        return true;
    }
}

nameField.addEventListener("input", validateName);
emailField.addEventListener("input", validateEmail);
ratingField.addEventListener("change", validateRating);
commentsField.addEventListener("input", validateComments);

feedbackForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let isNameValid = validateName();
    let isEmailValid = validateEmail();
    let isRatingValid = validateRating();
    let isCommentsValid = validateComments();

    if (isNameValid && isEmailValid && isRatingValid && isCommentsValid) {
    feedbackForm.submit();
    }
});
