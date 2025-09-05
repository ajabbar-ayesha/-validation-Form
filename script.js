function form() {
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var password = document.getElementById("password");
    var age = document.getElementById("age");
    var gander  = document.getElementById("gander");
    var cnic = document.getElementById("cnic");

    var valid = true;



    if (name.value.trim() === "") {
        name.style.backgroundColor  = "blue";
        valid = false;
    } else {
        email.style.backgroundColor = "green";  
    }
    if (email.value.trim() === "") {
         alert("Please enter your email.");
        email.style.backgroundColor  = "blue";
        valid= false;
    } else if (!email.value.includes("@")) {
         alert("Please enter a valid email.");
        email.style.backgroundColor  = "blue";
        valid = false;
    } else {
        email.style.backgroundColor = "green";
    }
    if (password.value === "") {
        password.style.backgroundColor = "blue";
        valid = false;
    } else if (password.value.length < 10) {
        alert("Password must be at least 10 characters.");
        password.style.backgroundColor = "blue";
        valid = false;
    } else {
        password.style.backgroundColor = "green";
    }
    if (age.value === "") {
        alert("Please enter your age.");
        age.style.backgroundColor = "blue";
        valid = false;
    }
    else if(parseInt(age.value) <15){
        age.style.backgroundColor = "blue";
        alert("your age is not valid")
        valid = false;
    }
    else{
        age.style.backgroundColor = "green";

    }if (cnic.value === "") {
        alert("Please enter your CNIC.");
        cnic.style.backgroundColor = "blue";
        valid = false;
    }
    else {
        cnic.style.backgroundColor = "green";
    }


    if (valid) {
        alert("Form submitted!");
        return true;
    }
    
}