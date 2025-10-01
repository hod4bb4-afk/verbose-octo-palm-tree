
// Slider
let currentSlide = 0;
const slidesEl = document.querySelector(".slides");
const dots = Array.from(document.querySelectorAll(".dots button"));
const captionBox = document.getElementById("captionBox");
const infoText = document.getElementById("infoText");
const infoBox = document.getElementById("infoBox");

const captions = [
  "🌍 Climate Modelling, Weather and Extreme Events",
  "🎓 World-Class Education and Research Opportunities",
  "📅 Discover Events, Conferences, and Latest News"
];
const infos = [
  "This research focuses on predicting extreme weather events using advanced climate models.",
  "Our institution offers top-ranked programs with global recognition and innovative teaching.",
  "Stay updated with the latest conferences, seminars, and academic events worldwide."
];

function updateSlide(){
  slidesEl.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((d,i)=>d.classList.toggle("active", i===currentSlide));
  if(captionBox) captionBox.textContent = captions[currentSlide];
  if(infoText) infoText.textContent = infos[currentSlide];
}
function moveSlide(step){ currentSlide = (currentSlide + step + captions.length) % captions.length; updateSlide(); }
function goToSlide(n){ currentSlide = n; updateSlide(); }
function toggleInfo(){ if(infoBox) infoBox.style.display = (infoBox.style.display==="block")?"none":"block"; }
setInterval(()=>moveSlide(1), 5000);

// Discover right-only
const discover = document.getElementById("discoverContainer");
const nextBtn = document.getElementById("discoverNext");
function updateDiscoverBtn(){
  if(!discover || !nextBtn) return;
  const atEnd = Math.ceil(discover.scrollLeft + discover.clientWidth) >= discover.scrollWidth;
  nextBtn.style.display = atEnd ? "none" : "flex";
}
function scrollRight(){
  if(!discover) return;
  discover.scrollBy({left: 320, behavior: "smooth"});
  setTimeout(updateDiscoverBtn, 350);
}
if(discover){
  discover.addEventListener("scroll", updateDiscoverBtn);
  window.addEventListener("resize", updateDiscoverBtn);
  updateDiscoverBtn();
}

// Expose functions to global
window.moveSlide = moveSlide;
window.goToSlide = goToSlide;
window.toggleInfo = toggleInfo;
window.scrollRight = scrollRight;
