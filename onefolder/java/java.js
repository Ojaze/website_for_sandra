// This file contains scripts for interactive features on the website, such as modal popups and event handling.

function openModal() {
    document.getElementById("registrationModal").style.display = "block";
}

function closeModal() {
    document.getElementById("registrationModal").style.display = "none";
}

// Close the modal when the user clicks anywhere outside of the modal
window.onclick = function(event) {
    const modal = document.getElementById("registrationModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}