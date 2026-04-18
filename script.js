/*
    Purpose: To check if the inputted details are valid in the signup process
    Author: Shaney Anika Mari A. Lanete
    Date: April 18, 2026
*/

//When you click on a field it turns to lightblue.
function focusField(element) {
    element.style.backgroundColor = "lightblue";
    element.style.border = "2px solid rgb(59,154,255)";
}

//It becomes grey when you don't focus on that field anymore.
function blurField(element) {
    element.style.backgroundColor = "lightgrey";
    element.style.border = "1px solid gray";
}

function validateForm() {
    // Clear all old error messages and the success message before checking again
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("areaError").innerHTML = "";
    document.getElementById("activityError").innerHTML = "";
    document.getElementById("ageError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    let isValid = true;

    // Get all values first so the validation code is easier to read
    let fullName = document.getElementById("fullName").value.trim();
    let birthDate = document.getElementById("birthDate").value;
    let sexes = document.getElementsByName("sex");
    let email = document.getElementById("email").value.trim();
    let userName = document.getElementById("userName").value.trim();
    let password = document.getElementById("password").value;
    let confPsword = document.getElementById("confPsword").value;
    let area = document.getElementById("area").value;
    let activities = document.getElementsByName("activity");
    let ageGroups = document.getElementsByName("ageGroup");

    // Regex patterns required for username and password checks later on
    let lettersAndNumbers = /^[a-zA-Z0-9]+$/; //allows only letters and numbers, so spaces and symbols fail
    let hasUppercase = /[A-Z]/; //if the password has at least one capital letter
    let hasLowercase = /[a-z]/;//if the password has at least one small letter
    let hasDigit = /[0-9]/;//if the password has at least one number

    //__________________________________________________________________
    // PERSONAL INFORMATION
    // Full name cannot be empty, and it must be at least 2 characters long
    if (fullName === "") {
        document.getElementById("nameError").innerHTML = "Full name is required.";
        isValid = false;
    }

    if (fullName !== "" && fullName.length < 2) {
        document.getElementById("nameError").innerHTML = "Full name must be at least 2 characters.";
        isValid = false;
    }

    // Birth date is required before age can be calculated
    if (birthDate === "") {
        document.getElementById("birthError").innerHTML = "Birth date is required.";
        isValid = false;
    }

    // This age check makes sure the user is already 13, not turning 13 later this year
    if (birthDate !== "") {
        let today = new Date();
        let birth = new Date(birthDate);
        // Start with the difference in years
        let age = today.getFullYear() - birth.getFullYear();
        let monthDiff = today.getMonth() - birth.getMonth();
        let dayDiff = today.getDate() - birth.getDate();

        // If the birthday has not happened yet this year, subtract 1
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
            age--;
        }

        if (age < 13) {
            document.getElementById("birthError").innerHTML = "Birth date must show that you are 13 years old or older.";
            isValid = false;
        }
    }

    // Radio buttons must be checked using a loop and a flag
    // The flag starts false and changes only when one radio button is selected
    let sexSelected = false;
    for (let i = 0; i < sexes.length; i++) {
        if (sexes[i].checked) {
            sexSelected = true;
        }
    }
    //If blank part
    if (!sexSelected) {
        document.getElementById("sexError").innerHTML = "Sex is required.";
        isValid = false;
    }

    // Email must not be blank
    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required.";
        isValid = false;
    }

    // If email is not blank, it must contain @ and a dot after it
    if (email !== "") {
        let atPosition = email.indexOf("@"); 
        let dotPosition = email.lastIndexOf(".");

        // Email must contain @ to separate username and domain
        if (atPosition === -1) {
            document.getElementById("emailError").innerHTML += "Email must contain @.<br>";
            isValid = false;
        }

        // A dot must appear after @ to look like a real domain
        if (atPosition !== -1 && dotPosition < atPosition + 2) {
            document.getElementById("emailError").innerHTML += "Email must contain a dot after @.<br>";
            isValid = false;
        }

        // Email should not end with a dot because that is incomplete
        if (dotPosition === email.length - 1) {
            document.getElementById("emailError").innerHTML += "Email cannot end with a dot.<br>";
            isValid = false;
        }
    }

    //______________________________________________________________
    // ACCOUNT DETAILS
    // Username is required
    if (userName === "") {
        document.getElementById("userError").innerHTML = "Username is required.";
        isValid = false;
    }

    // If not empty, show all username rule failures in the same span
    if (userName !== "") {
        if (userName.length < 8) {
            document.getElementById("userError").innerHTML += "Username must be at least 8 characters.<br>";
            isValid = false;
        }

        if (userName.length > 20) {
            document.getElementById("userError").innerHTML += "Username must not be more than 20 characters.<br>";
            isValid = false;
        }

        if (!lettersAndNumbers.test(userName)) {
            document.getElementById("userError").innerHTML += "Username may only contain letters and numbers.<br>";
            isValid = false;
        }
    }

    // Password is required first
    if (password === "") {
        document.getElementById("passError").innerHTML = "Password is required.";
        isValid = false;
    }

    // If not empty, show every failed password rule clearly
    if (password !== "") {
        if (password.length < 10) {
            document.getElementById("passError").innerHTML += "Password must be at least 10 characters.<br>";
            isValid = false;
        }

        if (!hasUppercase.test(password)) {
            document.getElementById("passError").innerHTML += "Password must contain at least one uppercase letter.<br>";
            isValid = false;
        }

        if (!hasLowercase.test(password)) {
            document.getElementById("passError").innerHTML += "Password must contain at least one lowercase letter.<br>";
            isValid = false;
        }

        if (!hasDigit.test(password)) {
            document.getElementById("passError").innerHTML += "Password must contain at least one digit.<br>";
            isValid = false;
        }
    }

    // Confirm password is also required
    if (confPsword === "") {
        document.getElementById("confirmError").innerHTML = "Confirm password is required.";
        isValid = false;
    }

    // Confirm password must exactly match the password
    if (confPsword !== "" && password !== confPsword) {
        document.getElementById("confirmError").innerHTML = "Confirm password must match the password exactly.";
        isValid = false;
    }

    //___________________________________________________________________
    // TOPIC QUESTIONS

    // The dropdown must not stay on the blank default choice
    if (area === "") {
        document.getElementById("areaError").innerHTML = "Please choose an option for this question.";
        isValid = false;
    }

    // Checkbox list must be checked with a loop
    // Starts false and becomes true only if one checkbox is checked
    let activitySelected = false;
    for (let i = 0; i < activities.length; i++) {
        // If at least one box is checked, the requirement is satisfied
        if (activities[i].checked) {
            activitySelected = true;
        }
    }

    //If none has been checked.
    if (!activitySelected) {
        document.getElementById("activityError").innerHTML = "Please select at least one option.";
        isValid = false;
    }

    // Starts false and becomes true only if one checkbox is checked
    let ageSelected = false;
    for (let i = 0; i < ageGroups.length; i++) {
        // A loop checks every radio button in the group
        if (ageGroups[i].checked) {
            ageSelected = true;
        }
    }

    if (!ageSelected) {
        document.getElementById("ageError").innerHTML = "Please choose one age group.";
        isValid = false;
    }

    // Success message appears only if every validation check passed
    if (isValid) {
        document.getElementById("successMessage").innerHTML = "Signup successful!";
    }

    return isValid; //This shows the succes message for a brief second then reloads
}