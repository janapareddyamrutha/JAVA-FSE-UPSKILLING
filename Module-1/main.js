
// Welcome Message

console.log("Welcome to the Community Portal");

window.onload = function () {

    alert("Page Loaded Successfully");

    let saved =
    localStorage.getItem("preferredEvent");

    let eventDropdown =
    document.getElementById("eventType");

    if(saved && eventDropdown){

        eventDropdown.value = saved;
    }
};


// Event Details

const eventName = "Music Festival";

const eventDate = "2026-06-15";

let availableSeats = 50;

console.log(
`Event: ${eventName} | Date: ${eventDate}`
);

// Registration Counter Closure

function registrationCounter(){

    let count = 0;

    return function(){

        count++;

        return count;
    };
}

const incrementRegistration =
registrationCounter();

// Event Class

class Event{

    constructor(name, category, seats){

        this.name = name;

        this.category = category;

        this.seats = seats;
    }
}

// Prototype Method

Event.prototype.checkAvailability = function(){

    return this.seats > 0
    ? "Seats Available"
    : "Full Event";
};

// Events Array

let events = [

    new Event("Music Festival", "Music", 50),

    new Event("Food Carnival", "Food", 40),

    new Event("Sports Meet", "Sports", 0),

    new Event("Dance Show", "Dance", 25),

    new Event("Art Exhibition", "Art", 15),

    new Event("Book Fair", "Books", 30)
];

// Display Object Entries

events.forEach(event => {

    console.log(Object.entries(event));
});

// Filter Music Events

let musicEvents =
events.filter(event =>
event.category === "Music");

console.log(musicEvents);

// Map Example

let eventCards =
events.map(event =>
`Workshop on ${event.name}`);

console.log(eventCards);

// Spread Operator

let clonedEvents = [...events];

console.log(clonedEvents);

// Destructuring

const {name, category} = events[0];

console.log(name, category);

// Default Parameter

function greetUser(user = "Guest"){

    console.log(`Welcome ${user}`);
}

greetUser();

// Filter Events By Category

function filterEventsByCategory(category){

    return events.filter(
        event => event.category === category
    );
}

console.log(
filterEventsByCategory("Music")
);


// Add Event Function

function addEvent(name, category, seats){

    events.push(
        new Event(name, category, seats)
    );
}

// Register User

function registerUser(eventName){

    try{

        let event =
        events.find(
            e => e.name === eventName
        );

        if(!event){

            throw "Event not found";
        }

        if(event.seats <= 0){

            throw "No seats available";
        }

        event.seats--;

        console.log(
            `${eventName} registered successfully`
        );

    }catch(error){

        console.error(error);
    }
}

// Show Registration Message

function showMessage(event){

    event.preventDefault();

    document.getElementById("msg").innerHTML =
    "Registration Successful!";

    incrementRegistration();

    sendRegistration();
}

// Show Event Fee

function showFee(){

    let fee =
    document.getElementById("eventType").value;

    document.getElementById("fee").innerHTML =
    "Event Fee: ₹" + fee;

    localStorage.setItem(
        "preferredEvent",
        fee
    );
}

// Validate Phone
function validatePhone(){

    let phone =
    document.getElementById("phone").value;

    let phonePattern = /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){

        document.getElementById("phoneError").innerHTML =

        "Enter valid 10 digit phone number";
    }
    else{

        document.getElementById("phoneError").innerHTML = "";
    }
}


// Count Characters

function countCharacters(){

    let text =
    document.getElementById("feedback").value;

    document.getElementById("count").innerHTML =
    text.length;
}

// Enlarge Image

function enlargeImage(img){

    img.style.width = "300px";

    img.style.height = "220px";
}

// Video Ready

function videoReady(){

    document.getElementById("videoMsg").innerHTML =
    "Video ready to play";
}

// Before Unload

window.onbeforeunload = function(){

    return "Are you sure you want to leave?";
};

// Clear Preferences

function clearPreferences(){

    localStorage.clear();

    sessionStorage.clear();

    document.getElementById("eventType").value = "";

    document.getElementById("fee").innerHTML = "";

    document.getElementById("phone").value = "";

    document.getElementById("feedback").value = "";

    document.getElementById("count").innerHTML = "0";

    document.getElementById("phoneError").innerHTML = "";
    
    document.getElementById("msg").innerHTML = "";

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("date").value = "";

    alert("Preferences Cleared Successfully");
}

// Geolocation

function findLocation(){

navigator.geolocation.getCurrentPosition(

    function(position){

        document.getElementById("location").innerHTML =

        "Latitude: " +
        position.coords.latitude +

        "<br>Longitude: " +
        position.coords.longitude;
    },

    function(){

        alert("Location permission denied");
    },

    {
        enableHighAccuracy:true,
        timeout:5000,
        maximumAge:0
    }
);
}

// Dynamic Event Cards

const eventContainer =
document.querySelector("#dynamicEvents");

if(eventContainer){

    events.forEach(event => {

        let card =
        document.createElement("div");

        card.innerHTML =

        `<h3>${event.name}</h3>
         <p>Category: ${event.category}</p>
         <p>Seats: ${event.seats}</p>`;

        card.style.background = "white";

        card.style.color = "black";

        card.style.padding = "10px";

        card.style.margin = "10px";

        card.style.borderRadius = "10px";

        card.style.boxShadow =
        "0 4px 10px rgba(0,0,0,0.2)";

        eventContainer.appendChild(card);
    });
}
// Async Await Example

async function fetchEvents(){

    // Show loading message

    document.getElementById("loading").innerHTML =

    "Loading Events...";

    try{

        // Fetch data from API

        let response =
        await fetch(
        "https://jsonplaceholder.typicode.com/posts"
        );

        // Convert response to JSON

        let data =
        await response.json();

        // Print data in console

        console.log(data);

        // Success message

        document.getElementById("loading").innerHTML =

        "Events Loaded Successfully";

    }catch(error){

        // Print error

        console.log(error);

        // Failure message

        document.getElementById("loading").innerHTML =

        "Failed To Load Events";
    }
}

// Call function

fetchEvents();

// AJAX POST Example

function sendRegistration(){

    let form =
    document.forms[0];

    let userData = {

        name:
        form.elements["name"].value,

        email:
        form.elements["email"].value,

        event:
        form.elements["eventType"].value
    };

    setTimeout(() => {

        fetch(
        "https://jsonplaceholder.typicode.com/posts",

        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify(userData)
        })

        .then(response => response.json())

        .then(data => {

            console.log(
            "Registration Sent",
            data
            );

            document.getElementById("msg").innerHTML =

            "Registration Sent Successfully";
        })

        .catch(error => {

            console.log(error);

            document.getElementById("msg").innerHTML =

            "Registration Failed";
        });

    }, 2000);
}

// Keyboard Event

document.addEventListener(
"keydown",

function(event){

    console.log(
    "Key Pressed:",
    event.key
    );
});

/*
jQuery Example

$('#registerBtn').click(function(){

    $('.eventCard').fadeOut();

    $('.eventCard').fadeIn();
});

Framework Benefit:
React/Vue provide reusable components
and faster UI updates.
*/
/*
Debugging Notes

Use Chrome DevTools:
- Console tab for errors
- Network tab for fetch requests
- Sources tab for breakpoints
*/
