const quotesList = [
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        quote: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        quote: "Strive not to be a success, but rather to be of value.",
        author: "Albert Einstein"
    },
    {
        quote: "Failure is simply the opportunity to begin again, this time more intelligently.",
        author: "Henry Ford"
    },
    {
        quote: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        quote: "You miss 100% of the shots you don't take.",
        author: "Wayne Gretzky"
    },
    {
        quote: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    }
];


const quoteDisplay = document.getElementById("quote-display");
const authorDisplay = document.getElementById("author-display");
const newQuoteBtn = document.getElementById("new-quote-btn");


function generateRandomQuote() {
   
    const randomIndex = Math.floor(Math.random() * quotesList.length);
    
   
    const randomData = quotesList[randomIndex];
    
   
    quoteDisplay.innerText = `"${randomData.quote}"`;
    authorDisplay.innerText = `— ${randomData.author}`;
}

newQuoteBtn.onclick = generateRandomQuote;


window.onload = generateRandomQuote;
