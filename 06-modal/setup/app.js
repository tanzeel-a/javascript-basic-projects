// select modal-btn,modal-overlay,close-btn
const toggleBtn = document.querySelector(".modal-btn")
const modaloverlay = document.querySelector(".modal-overlay")
const closeBtn = document.querySelector(".close-btn")
// listen for click events on modal-btn and close-btn
toggleBtn.addEventListener("click",function(){
    console.log("clicked")
    modaloverlay.classList.add("open-modal")
})
// when user clicks modal-btn add .open-modal to modal-overlay
// when user clicks close-btn remove .open-modal from modal-overlay
closeBtn.addEventListener("click", function(){
    console.log("close")
    modaloverlay.classList.remove("open-modal")
})

