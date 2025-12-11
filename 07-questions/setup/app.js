//using selectors inside the element
const questions = document.querySelectorAll('.question');

questions.forEach(function (banana) {
    const btn = banana.querySelector(".question-btn");

    btn.addEventListener('click', function () {
         questions.forEach(function(item){
            if (item !==banana){
                item.classList.remove("show-text");
            }
        });
        banana.classList.toggle('show-text');
    });
});


// traversing the dom

// const btns = document.querySelectorAll(".question-btn")

// btns.forEach(function(btn){
//     btn.addEventListener("click", function(e){
//         const question = e.currentTarget.parentElement.parentElement;
//         console.log("clicked")
//         question.classList.toggle('show-text');
//     });
// });