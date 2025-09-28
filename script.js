//All valriable and docs selections

let addNote = document.querySelector("#add-note");
let formContainer = document.querySelector(".form-container");
let formClose = document.querySelector(".closeForm");
const stack = document.querySelector(".stack");
const upBtn = document.querySelector("#upBtn")
const downBtn = document.querySelector("#downBtn")




// Select the form
const form = document.querySelector("form");

// Select individual fields
const imageUrl = document.querySelector('input[placeholder="https://example.com/photo.jpg"]');
const fullName = document.querySelector('input[placeholder="Enter full name"]');
const homeTown = document.querySelector('input[placeholder="Enter home town"]');
const purpose = document.querySelector('input[placeholder="e.g., Quick appointment note"]');

// Select category radio buttons
const categoryRadios = form.querySelectorAll("input[name='category']");

// Select the submit button
const submitBtn = document.querySelector(".submit-btn");

//CODE STARTS HERE

function saveToLocalStorage(obj) {
    //purane localstorage data nikalo
    if (localStorage.getItem("tasks") === null) {
        let oldTasks = [];
        oldTasks.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTasks))
    } else {
        let oldTasks = JSON.parse(localStorage.getItem("tasks"));
        oldTasks.push(obj)
        localStorage.setItem("tasks", JSON.stringify(oldTasks))
    }
}

addNote.addEventListener("click", function () {
    formContainer.classList.add("active")
})
formClose.addEventListener("click", function () {
    formContainer.classList.remove("active")
})

form.addEventListener("submit", function (evt) {
    evt.preventDefault();
    let selected = false;

    let imageUrlValue = imageUrl.value.trim();
    let fullNameValue = fullName.value.trim();
    let homeTownValue = homeTown.value.trim();
    let purposeValue = purpose.value.trim();

    categoryRadios.forEach((cat) => {
        if (cat.checked) {
            selected = cat.value
        }
    })
    if (imageUrl.value.trim() === "") {
        alert("Please enter Image URL");
        return;
    }

    if (fullName.value.trim() === "") {
        alert("Please enter Full Name");
        return;
    }

    if (homeTown.value.trim() === "") {
        alert("Please enter Home Town");
        return;
    }

    if (purpose.value.trim() === "") {
        alert("Please enter Purpose");
        return;
    }
    if (!selected) {
        alert("Please select a category !");
        return;
    }

    saveToLocalStorage({
        imageUrlValue,
        fullNameValue,
        purposeValue,
        homeTownValue,
        selected
    })
    form.reset();
    formContainer.classList.remove("active");
    updateStack();
    showCards()
})


function showCards() {
    let allTasks = JSON.parse(localStorage.getItem("tasks"));
    allTasks.forEach(function (task) {
        const card = document.createElement("div");
        card.classList.add("card");

        // Avatar image
        const avatar = document.createElement("img");
        avatar.src = task.imageUrlValue;
        avatar.alt = "profile";
        avatar.classList.add("avatar");
        card.appendChild(avatar);

        // Name
        const name = document.createElement("h2");
        name.textContent = task.fullNameValue;
        card.appendChild(name);

        // Info: Home town
        const hometownInfo = document.createElement("div");
        hometownInfo.classList.add("info");

        const hometownLabel = document.createElement("span");
        hometownLabel.textContent = "Home town";
        const hometownValue = document.createElement("span");
        hometownValue.textContent = task.homeTownValue;

        hometownInfo.appendChild(hometownLabel);
        hometownInfo.appendChild(hometownValue);
        card.appendChild(hometownInfo);

        // Info: Bookings
        const bookingsInfo = document.createElement("div");
        bookingsInfo.classList.add("info");

        const bookingsLabel = document.createElement("span");
        bookingsLabel.textContent = "Purpose";
        const bookingsValue = document.createElement("span");
        bookingsValue.textContent = task.purposeValue;

        bookingsInfo.appendChild(bookingsLabel);
        bookingsInfo.appendChild(bookingsValue);
        card.appendChild(bookingsInfo);

        // Buttons container
        const buttonsDiv = document.createElement("div");
        buttonsDiv.classList.add("buttons");

        // Call button
        const callBtn = document.createElement("button");
        callBtn.classList.add("call");
        callBtn.innerHTML = '<i class="ri-phone-line"></i> Call';

        // Message button
        const msgBtn = document.createElement("button");
        msgBtn.classList.add("msg");
        msgBtn.textContent = "Message";

        // Append buttons
        buttonsDiv.appendChild(callBtn);
        buttonsDiv.appendChild(msgBtn);

        // Append buttonsDiv to card
        card.appendChild(buttonsDiv);

        // Finally, add the card to the DOM (for example, inside a container)
        document.querySelector(".stack").appendChild(card); // or any container of your choice

    })
    updateStack()
}
showCards()

function updateStack() {
    let card = document.querySelectorAll(".stack .card");
    card.forEach((card, i) => {
        // Only apply effects to visible cards (first 3)
        if (i < 3) {
            card.style.zIndex = 3 - i;
            card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`;
            card.style.opacity = `${1 - i * 0.02}`;
            card.style.display = 'block';
        } else {
            // Hide cards beyond the first 3
            card.style.display = 'none';
        }
    });
}


upBtn.addEventListener("click", function () {
    let lastChild = stack.lastElementChild;
    if (lastChild) {
        stack.insertBefore(lastChild, stack.firstElementChild);
        //update
        updateStack()
    }
})
downBtn.addEventListener("click", function () {
    let firstChild = stack.firstElementChild;
    if (firstChild) {
        stack.appendChild(firstChild);
        //update
        updateStack()
    }
})

