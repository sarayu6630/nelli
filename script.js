// Welcome message
function sayHello() {

    alert("Hello! Welcome to Sarayu's Portfolio 😊");

}


// Project button
function showProject(projectName) {

    alert(
        "You selected: " + projectName
    );

}


// Contact button
function contactMe() {

    alert(
        "Thank you for contacting me! 😊"
    );

}


// Navigation active effect
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
