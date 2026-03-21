let burger = document.getElementById("burger")
let place = document.getElementById("menu-place")


let comment = document.createComment("")
place.appendChild(comment)
let open = false
let menu
burger.addEventListener("click", function () {
  if (!open) {
    menu = document.createElement("div")
    menu.className = "menu"
    menu.innerHTML = `
        <div>
        <img class="closebut" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAYAAACpSkzOAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACLSURBVHgBzdJLCoAwDEXR4Eq6/011KU+EFhzYfB/BguAk90iNAJjrGUI+T3P3Zb2Ajb0QbGiwsWOTiZktBuZuVLDwbAZLf2BksHzlngBAWiItREO0IB1RMD5ywMLIJX86LVfXsgwt6+0JlbFIII1lBsMzlatwz4Lwc80GAzFbTETF2MgJ2xAV+cDmDaWLPW7ovWELAAAAAElFTkSuQmCC" alt="">
            </div>
            <div>
            <a href="product.html">OUR PRODUCTS</a>
            <a href="about.html">ABOUT US</a>
            <a href="contact.html">CONTACT US</a>
            </div>
        `
    place.replaceChild(menu, comment)
    menu.querySelector(".closebut").addEventListener("click", () => {
      place.replaceChild(comment, menu)
      open = false
    })
    open = true
  }
})












const slider = document.querySelector('.slider');
const slides = document.querySelector('.slides');

let isDragging = false;
let startPos = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID;
let currentIndex = 0;

// Listeners
slider.addEventListener('mousedown', dragStart);
slider.addEventListener('touchstart', dragStart);

slider.addEventListener('mouseup', dragEnd);
slider.addEventListener('mouseleave', dragEnd);
slider.addEventListener('touchend', dragEnd);

slider.addEventListener('mousemove', dragAction);
slider.addEventListener('touchmove', dragAction);

function dragStart(e) {
  isDragging = true;
  startPos = getPositionX(e);
  slider.classList.add('grabbing');
  animationID = requestAnimationFrame(animation);
}

function dragEnd() {
  if (!isDragging) return;
  isDragging = false;
  cancelAnimationFrame(animationID);

  const movedBy = currentTranslate - prevTranslate;

  if (movedBy < -100 && currentIndex < slides.children.length - 1) currentIndex += 1;
  if (movedBy > 100 && currentIndex > 0) currentIndex -= 1;

  setPositionByIndex();
  slider.classList.remove('grabbing');
}

function dragAction(e) {
  if (!isDragging) return;
  const currentPosition = getPositionX(e);
  currentTranslate = prevTranslate + currentPosition - startPos;
}

function getPositionX(e) {
  return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
}

function animation() {
  setSliderPosition();
  if (isDragging) requestAnimationFrame(animation);
}

function setSliderPosition() {
  slides.style.transform = `translateX(${currentTranslate}px)`;
}

function setPositionByIndex() {
  currentTranslate = -currentIndex * slider.offsetWidth;
  prevTranslate = currentTranslate;
  setSliderPosition();
}




let but = document.querySelector(".but")
but.addEventListener("click", () => {
  window.location.href = "natural.html"
})

let butbj = document.querySelector(".butbj")
butbj.addEventListener("click", () => {
  window.location.href = "sparkling.html"
})