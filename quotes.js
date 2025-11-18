

const quotesData = [
    {
        "q": "If you want to keep your memories, you first have to live them.",
        "a": "Bob Dylan"
    },
    {
        "q": "We should not look back unless it is to derive useful lessons from past errors.",
        "a": "George Washington"
    },
    {
        "q": "A clear conscience is the sure sign of a bad memory.",
        "a": "Mark Twain"
    },
    {
        "q": "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.",
        "a": "Buddha"
    },
    {
        "q": "Do not regret the past. Look to the future.",
        "a": "Soyen Shaku"
    },
    {
        "q": "f you are depressed, you are living in the past. If you are anxious, you are living in the future. if you are at peace, you are living in the present.",
        "a": "Lao Tzu"
    },
    {
        "q": "Sometimes you will never know the value of something, until it becomes a memory.",
        "a": "Dr. Seuss"
    },
    {
        "q": "Kindness is in our power, even when fondness is not.",
        "a": "Samuel Johnson"
    },
    {
        "q": "So we beat on, boats against the current, borne back ceaselessly into the past.",
        "a": "F. Scott Fitzgerald"
    },
    {
        "q": "Reflect upon your present blessings of which every man has many - not on your past misfortunes, of which all men have some.",
        "a": "Charles Dickens"
    }
];

const container = document.getElementById("quotes-container");

// Loop through quotes and display them
quotesData.forEach(item => {
    const box = document.createElement("div");
    box.classList.add("quote-box");

    const quoteText = document.createElement("p");
    quoteText.textContent = `"${item.q}"`;

    const authorText = document.createElement("p");
    authorText.classList.add("author");
    authorText.textContent = `- ${item.a}`;

    box.appendChild(quoteText);
    box.appendChild(authorText);

    container.appendChild(box);
});
