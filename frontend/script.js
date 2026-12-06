
// ================= BOOK SERVICE =================

function bookService() {
    window.location.href = "booking.html";
}


// ================= SEARCH SERVICE =================

function searchService() {
    let service = document.getElementById("serviceSearch").value;

    if (service.trim() === "") {
        alert("Please enter a service.");
    } else {
        alert("Searching for: " + service);
    }
}


// ================= EXPLORE SERVICES =================

function exploreServices() {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
}


// ================= MAIN DOM CONTENT =================

document.addEventListener("DOMContentLoaded", function () {

    // ================= BOOKING DATE =================

    const dateInput = document.getElementById("bookingDate");

    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        dateInput.min = `${year}-${month}-${day}`;
    }


    // ================= BOOKING FORM =================

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("customerName").value.trim();
            const mobile = document.getElementById("mobile").value.trim();
            const service = document.getElementById("service").value;
            const bookingDate = document.getElementById("bookingDate").value;
            const bookingTime = document.getElementById("bookingTime").value;
            const address = document.getElementById("address").value.trim();


            // Mobile Validation

            if (!/^[0-9]{10}$/.test(mobile)) {
                alert("Please enter a valid 10-digit mobile number.");
                return;
            }


            // Date Validation

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const selectedDate = new Date(bookingDate + "T00:00:00");

            if (!bookingDate || selectedDate < today) {
                alert("Please select a valid booking date.");
                return;
            }


            // Create Booking

            const booking = {

                id: "FM" + Date.now(),
                name: name,
                mobile: mobile,
                service: service,
                date: bookingDate,
                time: bookingTime,
                address: address

            };


            // Save All Bookings

            let bookings = JSON.parse(
                localStorage.getItem("fixmateBookings")
            ) || [];

            bookings.push(booking);

            localStorage.setItem(
                "fixmateBookings",
                JSON.stringify(bookings)
            );


            // Open Success Page

            window.location.href = "booking-success.html";

        });

    }


    // ================= SHOW BOOKING DETAILS =================

    const bookingId = document.getElementById("bookingId");

    if (bookingId) {

        const bookings = JSON.parse(
            localStorage.getItem("fixmateBookings")
        ) || [];

        const booking = bookings[bookings.length - 1];

        if (booking) {

            document.getElementById("bookingId").textContent = booking.id;
            document.getElementById("showName").textContent = booking.name;
            document.getElementById("showMobile").textContent = booking.mobile;
            document.getElementById("showService").textContent = booking.service;
            document.getElementById("showDate").textContent = booking.date;
            document.getElementById("showTime").textContent = booking.time;
            document.getElementById("showAddress").textContent = booking.address;

            console.log("Latest Booking:", booking);

        } else {

            document.querySelector(".booking-details").textContent =
                "No booking details found.";

        }

    }


    // ================= SERVICE CARD BOOKING =================

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach(function (card) {

        card.style.cursor = "pointer";

        card.addEventListener("click", function () {

            const serviceName = card.querySelector("h3").textContent.trim();

            window.location.href =
                "booking.html?service=" + encodeURIComponent(serviceName);

        });

    });


    // ================= AUTO SELECT SERVICE =================

    const serviceSelect = document.getElementById("service");

    if (serviceSelect) {

        const params = new URLSearchParams(window.location.search);

        const selectedService = params.get("service");

        if (selectedService) {

            const matchingOption = Array.from(serviceSelect.options).find(
                option => option.textContent.trim() === selectedService
            );

            if (matchingOption) {
                serviceSelect.value = matchingOption.value;
            }

        }

    }


    // ================= BOOKING HISTORY =================

    const historyContainer = document.getElementById("bookingHistory");

    if (historyContainer) {

        const bookings = JSON.parse(
            localStorage.getItem("fixmateBookings")
        ) || [];

        if (bookings.length > 0) {

            historyContainer.innerHTML = bookings.map(function (booking) {

                return `
                    <div class="booking-details">
                        <h3>Booking ID: ${booking.id}</h3>
                        <p><strong>Name:</strong> ${booking.name}</p>
                        <p><strong>Mobile:</strong> ${booking.mobile}</p>
                        <p><strong>Service:</strong> ${booking.service}</p>
                        <p><strong>Date:</strong> ${booking.date}</p>
                        <p><strong>Time:</strong> ${booking.time}</p>
                        <p><strong>Address:</strong> ${booking.address}</p>
                    </div>
                `;

            }).join("");

        } else {

            historyContainer.innerHTML =
                "<p>No booking history found.</p>";

        }

    }

});
