// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // DESIGN GALLERY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");

const designItems = document.querySelectorAll(".design-item");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        designItems.forEach(function(item) {

            const category = item.dataset.category;

            if (selectedCategory === "all" ||
                selectedCategory === category) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});

    // Get user input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" ||
        subject === "" || message === "") {

        alert("Please fill all fields.");
        return;
    }

    // Display success message
    document.getElementById("successMessage").textContent =
        "Thank you, " + name + "! Your form has been submitted.";

    // Reset form
    contactForm.reset();

});