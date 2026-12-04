// MARK: TOGGLE SEARCHABLE FIELDSETS
const searchableOptions = document.querySelectorAll(".searchable-options");

searchableOptions.forEach((item) => {
    const options = item.querySelectorAll(".searchable-options-list ul li");
    const selected = item.querySelector(".searchable-options-header p");

    options.forEach((li) => {
        const input = li.querySelector("input");
        const label = li.querySelector("label");

        input.addEventListener("change", () => {
            selected.textContent = label.textContent;
        });
    });

    const input = item.querySelector(".searchable-options-list search input")

    input.addEventListener("input", () => {
        options.forEach((option) => {
            const checkbox = option.querySelector("input");
            if (input.value != "") {
                if (checkbox.id.includes(input.value.trim().toLowerCase())) {
                    option.classList.remove("hidden");
                } else {
                    option.classList.add("hidden");
                }
            } else {
                option.classList.remove("hidden");
            }
        });
        console.log("Search: " + input.value.trim().toLowerCase());
    });

    const header = item.querySelector(".searchable-options-header");
    header.addEventListener("click", () => {
        const button = header.querySelector("button svg");
        item.classList.toggle("open");
        button.classList.toggle("flip");
    });

});


// MARK: HEADER HAMBURGER MENU
const menuButton = document.querySelector("body> header>button");
const menuCloseButton = document.querySelector("body>header>nav>button");

if (menuButton !== null) {
    menuButton.addEventListener("click", openMenu);
    menuCloseButton.addEventListener("click", closeMenu);
}

function openMenu() {
    const navMenu = document.querySelector("header > nav");
    navMenu.classList.add("open-nav-menu");
}

function closeMenu() {
    const navMenu = document.querySelector("header > nav");
    navMenu.classList.remove("open-nav-menu");
}
//  MARK: FILTER MENU
const filterButton = document.querySelector("#filter-menu-open");
const filterCloseButton = document.querySelector("#filter-menu-close");
const filter = document.querySelector("#filter-menu");

if (filterButton !== null) {
    filterButton.addEventListener("click", openFilter);
    filterCloseButton.addEventListener("click", closeFilter);
}

function openFilter() {
    filter.classList.remove("filter-closed");
}

function closeFilter() {
    filter.classList.add("filter-closed");
}

// MARK: CLEAR FIELDSET EVENTS
const filterFieldset = document.querySelectorAll(".filter-fieldset");

if (filterFieldset !== null) {
    filterFieldset.forEach((item) => {
        item.addEventListener("command", (event) => {
            if (event.command === "--clear-fieldset") {
                const inputs = event.target.querySelectorAll("input");
                inputs.forEach((item) => {
                    item.checked = false;
                });
            }
        })
    });
}

// MARK: MATCHING VIEW MODE
const viewModeCardsButton = document.querySelector("#view-mode-cards");
const viewModeListButton = document.querySelector("#view-mode-list");
const cardList = document.querySelector("main");

if (viewModeCardsButton !== null) {
    viewModeCardsButton.addEventListener("click", ViewModeCards)
    viewModeListButton.addEventListener("click", ViewModeList)
}

function ViewModeCards() {
    cardList.classList.add("view-mode-cards");
    cardList.classList.remove("view-mode-list");

    viewModeCardsButton.classList.add("active");
    viewModeListButton.classList.remove("active");
}
function ViewModeList() {
    cardList.classList.add("view-mode-list");
    cardList.classList.remove("view-mode-cards");

    viewModeCardsButton.classList.remove("active");
    viewModeListButton.classList.add("active");
}

// MARK: CARD SWIPING
const cardsContainer = document.querySelector("main section>ul")
const cards = cardsContainer.querySelectorAll("&>li");
let current = 1;

cards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("card-flip");
        console.log("test");
    })
})

function setCardOrder() {
    cards.forEach((card, i) => {
        card.classList.remove("left", "middle", "right");

        if (i === current) card.classList.add("middle");
        else if (i === current - 1) card.classList.add("right");
        else if (i === current + 1) card.classList.add("left");
    });
}

function turnLeft() {
    if (current > 0) {
        current--;
        setCardOrder();
    }
}

function turnRight() {
    if (current < cards.length - 1) {
        current++;
        setCardOrder();
    }
}

setCardOrder();


