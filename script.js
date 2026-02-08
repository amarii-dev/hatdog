const heartsLayer = document.querySelector(".hearts-layer");
const welcome = document.getElementById("welcome");
const thoughts = document.getElementById("thoughts");
const question = document.getElementById("question");
const buttons = document.querySelector(".buttons");
const whyNot = document.getElementById("whyNot");
const celebration = document.getElementById("celebration");
const extraTexts = document.getElementById("extraTexts");
const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");
const text3 = document.getElementById("text3");

const snoopyLeft = document.getElementById("snoopyLeft");
const snoopyRight = document.getElementById("snoopyRight");

const bgMusic = document.getElementById("bgMusic");
const popSound = document.getElementById("popSound");

const yes = document.getElementById("yes");
const no = document.getElementById("no");

let noCount = 0;
let sadMinions = [];

const sadMinionFiles = ["sad-minion.png","sad-minion2.png","sad-minion3.png"];
const celebrationVideos = ["minion1.mp4","minion2.mp4","minion3.mp4"];

/* Hearts */
["❤️","💖","💗","💕","🎉","🥳","🎈"].forEach(() => {
  const h = document.createElement("span");
  h.textContent = "💖";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 26 + "px";
  h.style.animationDuration = 8 + Math.random() * 6 + "s";
  heartsLayer.appendChild(h);
});

/* Timeline */
let started = false;
function startTimeline() {
  if(started) return; started = true;
  bgMusic.volume = 0.35; 
  bgMusic.play().catch(()=>{});
  setTimeout(()=>welcome.classList.add("hidden"),1200);
  setTimeout(()=>thoughts.classList.remove("hidden"),1200);
  setTimeout(()=>thoughts.classList.add("hidden"),7500);
  setTimeout(()=>question.classList.remove("hidden"),7600);
  setTimeout(()=>buttons.classList.remove("hidden"),7900);
  setTimeout(()=>{snoopyLeft.classList.remove("hidden"); snoopyRight.classList.remove("hidden");},1500);
}
document.addEventListener("click",startTimeline,{once:true});
document.addEventListener("touchstart",startTimeline,{once:true});

/* NO button */
no.onclick = () => {
  noCount++;
  no.style.position = "fixed";

  if(noCount > 1) {
    const yesRect = yes.getBoundingClientRect();
    const noWidth = no.offsetWidth;
    const noHeight = no.offsetHeight;

    let left, top;
    let safe = false;

    while(!safe){
      left = Math.random() * (window.innerWidth - noWidth);
      top = Math.random() * (window.innerHeight - noHeight);

      // Ensure No does NOT overlap Yes
      if(left + noWidth < yesRect.left || left > yesRect.right ||
         top + noHeight < yesRect.top || top > yesRect.bottom){
        safe = true;
      }
    }
    no.style.left = left + "px";
    no.style.top = top + "px";
  }

  if(noCount === 1) showPopup("WHAT?");
  if(noCount === 2) showPopup("really? :(");
  if(noCount === 3){
    whyNot.classList.remove("hidden");
    snoopyLeft.classList.add("hidden");
    snoopyRight.classList.add("hidden");
    showExtraTexts();
    ["sadLeft","sadRight","sadBottom"].forEach((id,i)=>{
      const img = document.createElement("img");
      img.src = `assets/images/${sadMinionFiles[i]}`;
      img.className = "sad-zone";
      img.id = id;
      document.body.appendChild(img);
      sadMinions.push(img);
    });
  }
};

/* Show Popup */
const popup = document.createElement("div"); 
document.body.appendChild(popup);
popup.className = "popup hidden";
function showPopup(msg){
  popup.textContent = msg;
  popup.classList.remove("hidden");
  setTimeout(()=>popup.classList.add("hidden"),1200);
}

/* Show Extra texts */
function showExtraTexts(){
  extraTexts.classList.remove("hidden");
  [text1,text2,text3].forEach((t,i)=>{
    setTimeout(()=>{ 
      t.style.opacity = 1; 
    }, i*600);
  });
}

/* Hide Extra texts */
function hideExtraTexts(){
  [text1,text2,text3].forEach(t=>t.style.opacity=0);
  setTimeout(()=>extraTexts.classList.add("hidden"),800);
}

/* YES button */
yes.onclick = () => {
  question.classList.add("hidden");
  whyNot.classList.add("hidden");
  hideExtraTexts();
  sadMinions.forEach(m=>m.remove());
  celebration.classList.remove("hidden");

  /* YEYY background */
  for(let i=0;i<14;i++){
    const y = document.createElement("div");
    y.className = "yey";
    y.textContent = "YEYY 💖";
    y.style.left = Math.random()*100 + "vw";
    y.style.bottom = "-10vh";
    y.style.animationDuration = 8 + Math.random()*6 + "s";
    document.body.appendChild(y);
  }

  /* Celebration videos */
celebrationVideos.forEach((vid,i)=>{
  const v = document.createElement("video");
  v.src = `assets/images/${vid}`;
  v.autoplay = v.loop = v.muted = true;
  v.playsInline = true;
  v.className = "celebrate-media";
  v.id = `celebrate${i+1}`;
  celebration.appendChild(v);

  // Center the 2nd video
  if(i === 1){ 
    v.style.left = "50%";
    v.style.transform = "translateX(-50%)";
  }

  // Adjust first and third for better spacing
  if(i === 0) v.style.left = "15%";
  if(i === 2) v.style.left = "75%";
});


  snoopyLeft.classList.remove("hidden");
  snoopyRight.classList.remove("hidden");
};
