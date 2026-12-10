// MARK: TOGGLE SEARCHABLE FIELDSETS
// Select all searchable options on the document
const searchableOptions = document.querySelectorAll(".searchable-options");

searchableOptions.forEach((item) => {
    // Select all the options and the selected label
    const options = item.querySelectorAll(".searchable-options-list ul li");
    const selected = item.querySelector(".searchable-options-header p");

    options.forEach((li) => {
        // Select the input and the label of the option
        const input = li.querySelector("input");
        const label = li.querySelector("label");

        // Set the text in the selected element to chosen option
        input.addEventListener("change", () => {
            selected.textContent = label.textContent;
        });
    });

    // Select the search text input field
    const input = item.querySelector(".searchable-options-list search input")

    // Hide the options that doesnt match what is typed in the text field
    input.addEventListener("input", () => {
        options.forEach((option) => {
            const checkbox = option.querySelector("input");
            if (input.value != "") {
                if (checkbox.id.includes(input.value.trim().toLowerCase())) {
                    option.classList.remove("hidden");
                } else {
                    console.log(option)
                    option.classList.add("hidden");
                }
            } else {
                option.classList.remove("hidden");
            }
        });
        console.log("Search: " + input.value.trim().toLowerCase());
    });

    // Select the selectible area of the searchable option
    const header = item.querySelector(".searchable-options-header");
    // Open the options and flip the arrow on the button when clicked
    header.addEventListener("click", () => {
        const button = header.querySelector("button svg");
        item.classList.toggle("open");
        button.classList.toggle("flip");
        console.log(item);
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
const viewModeMapButton = document.querySelector("#view-mode-map");
const cardList = document.querySelector("main");
let viewModeCardsOn = false;


viewModeCardsButton?.addEventListener("click", ViewModeCards)
viewModeMapButton?.addEventListener("click", ViewModeMap)
viewModeListButton?.addEventListener("click", ViewModeList)


function ViewModeCards() {
    cardList.classList.add("view-mode-cards");
    cardList.classList.remove("view-mode-list");

    viewModeCardsButton.classList.add("active");
    viewModeListButton.classList.remove("active");

    viewModeCardsOn = true;
}
function ViewModeList() {
    cardList.classList.add("view-mode-list");
    cardList.classList.remove("view-mode-cards");
    cardList.classList.remove("view-mode-map");

    viewModeListButton.classList.add("active");
    viewModeCardsButton?.classList.remove("active");
    viewModeMapButton?.classList.remove("active");

    viewModeCardsOn = false;
}
function ViewModeMap() {
    cardList.classList.add("view-mode-map");
    cardList.classList.remove("view-mode-list");

    viewModeMapButton.classList.add("active");
    viewModeListButton.classList.remove("active");
}

// MARK: CARD SWIPING
const cardsContainer = document.querySelector("main section>ul")
const cards = cardsContainer.querySelectorAll("&>li");
let current = 1;

// wheel events
cardsContainer.addEventListener("wheel", (event) => {
    if (event.deltaY > 0 || event.deltaX > 0) {
        turnLeft();
    } else if (event.deltaY < 0 || event.deltaX < 0) {
        turnRight();
    }
});
// touch events
let startX = 0;
const threshold = 50;
cardsContainer.addEventListener('touchstart', (event) => {
    startX = event.changedTouches[0].screenX;
});

cardsContainer.addEventListener('touchend', (event) => {
    const diff = event.changedTouches[0].screenX - startX;
    if (Math.abs(diff) < threshold) return;
    if (diff > 0) {
        console.log('swipe right');
        turnLeft();
    }
    else {
        turnRight();
    }
});

// turn of default prefious page behaviour if matching tool is on
cardsContainer.addEventListener('touchmove', (event) => {
    if (viewModeCardsOn) {
        event.preventDefault();
    }
}, { passive: false });

const angleGap = 20;
function setCardOrder() {
    cards.forEach((card, i) => {
        card.style.setProperty("--angle", `${(i - current) * angleGap}deg`);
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

// MARK: DRAG AND DROP CARDS
const cardArticles = document.querySelectorAll("article");
const bookmarkField = document.querySelector("#bookmark-bucket");
let currentArticle;
let isDragging = false;

// listen to drag start event 
cardArticles.forEach((article, i) => {
    article.addEventListener("dragstart", (event) => {
        article.classList.add("free");
        bookmarkField.classList.remove("hidden");
        article.style.setProperty('--x', event.screenX);
        article.style.setProperty('--y', event.screenY);
        currentArticle = article;
    });
    article.addEventListener("drag", (event) => {
        event.preventDefault();
        if (!event.screenX == 0 || !event.screenY == 0) {
            const rect = article.getBoundingClientRect();
            article.style.setProperty('--x', event.clientX - rect.width / 2);
            article.style.setProperty('--y', event.clientY - rect.height / 2);
        }
    });
    article.addEventListener("dragend", (event) => {
        event.preventDefault();
        article.classList.remove("free");
        bookmarkField.classList.add("hidden");
        bookmarkField.classList.remove("hover");
        currentArticle.classList.remove("compact");
    });
});

bookmarkField.addEventListener("dragover", (event) => {
    event.preventDefault();
    bookmarkField.classList.add("hover");
    currentArticle.classList.add("compact");
});
bookmarkField.addEventListener("dragleave", () => {
    bookmarkField.classList.remove("hover");
    currentArticle.classList.remove("compact");
});
bookmarkField.addEventListener("drop", (event) => {
    event.preventDefault();
    currentArticle.querySelector(".bookmark svg:nth-of-type(1)").classList.add("hidden");
    currentArticle.querySelector(".bookmark svg:nth-of-type(2)").classList.remove("hidden");
});

// Bookmarking
const bookmarkButtons = document.querySelector(".bookmark");
cardArticles.forEach((button, i) => {
    button.addEventListener("click", () => {
        button.querySelector("svg:nth-of-type(1)").classList.toggle("hidden");
        button.querySelector("svg:nth-of-type(2)").classList.toggle("hidden");
    })
});
