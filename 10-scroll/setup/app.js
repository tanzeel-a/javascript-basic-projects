// Element.getBoundingClientRect() method returns the size of an element and its position relative to the viewport.
// pageYOffset is a read - only window property that returns the number of pixels the document has been scrolled vertically.
// slice extracts a section of a string without modifying original string
//offsetTop - A Number, representing the top position of the element, in pixels

// ********** set date ************
const dater = document.getElementById('date');
console.log(dater);
dater.innerHTML = new Date().getFullYear(); // getFullYear is a function, need parentheses

// ********** close links ************
const navToggle = document.querySelector('.nav-toggle');
const linksContainer = document.querySelector('.links-container');
const links = document.querySelector('.links');


navToggle.addEventListener('click', function(){
    // linksContainer.classList.toggle("show-links");
const containerHeight = linksContainer.getBoundingClientRect().height;
console.log(containerHeight);
const linksHeight = links.getBoundingClientRect().height;
console.log(linksHeight);

if (containerHeight === 0){
    linksContainer.style.height = `${linksHeight}px`;
}
else{
    linksContainer.style.height = 0;
}
});
const navbar = document.getElementById('nav');
const topLink = document.querySelector('.top-link');
// ********** fixed navbar ************
window.addEventListener('scroll', function () {
    const scrollHeight = (this.window.pageYOffset);
    const navHeight = navbar.getBoundingClientRect().height;
if (scrollHeight > navHeight){
    navbar.classList.add('fixed-nav');
}
else{
    navbar.classList.remove('fixed-nav');
}
    
if (scrollHeight >500){
    topLink.classList.add("show-link");
}

else{
    topLink.classList.remove("show-link");
}
});

// ********** smooth scroll ************

// select links
// The issue is a typo in the selector: ".sroll-link" should be ".scroll-link"
const scrollLinks = document.querySelectorAll(".scroll-link");

scrollLinks.forEach(function(link){
    link.addEventListener("click", function(e){
        e.preventDefault();
        // navigate to specific spot;
        const id = e.currentTarget.getAttribute("href").slice(1);
        const element = document.getElementById(id);
        // The code logs the `id` and computes the element's offsetTop.
        // However, it doesn't account for the fixed navbar height, 
        // which will cover up part of the scrolled-to element.
        // Also, this code doesn't actually scroll to the element.
        // This is only for debugging, so nothing is technically "wrong" if debugging.
        // But for a real scroll, adjustments are needed here.
        console.log(id);
        let position = element.offsetTop;
        console.log(position);
    })

})