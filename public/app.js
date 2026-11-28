const stage=document.getElementById("stage");
const heading=document.getElementById("heading");
const copy=document.getElementById("copy");
const mode=document.getElementById("mode");
const toggle=document.getElementById("toggle");
const events=document.getElementById("events");
let state=false, active=null;
function log(message){const item=document.createElement("li");item.textContent=new Date().toLocaleTimeString()+" · "+message;events.prepend(item);}
function updateScene(){
  state=!state;
  stage.classList.toggle("alt",state);
  mode.textContent=state?"STATE B":"STATE A";
  heading.textContent=state?"A different scene":"A calm starting point";
  copy.textContent=state?"The DOM changed inside the transition update callback.":"Change the scene to see how the browser animates between DOM states.";
  toggle.textContent=state?"Return to state A":"Transition to state B";
}
toggle.addEventListener("click",()=>{
  if(document.getElementById("reduced").checked || !document.startViewTransition){
    log(document.getElementById("reduced").checked?"Reduced motion selected; updated without animation.":"View Transitions API unavailable; used immediate fallback.");
    updateScene();return;
  }
  log("startViewTransition() called");
  active=document.startViewTransition(()=>{
    log("update callback: DOM update begins");
    updateScene();
    log("update callback: DOM update complete");
  });
  active.ready.then(()=>log("ready: new view is ready")).catch(()=>log("ready: transition skipped or rejected"));
  active.finished.then(()=>log("finished: transition completed")).catch(()=>log("finished: transition did not complete"));
});
document.getElementById("skip").addEventListener("click",()=>{
  if(active){active.skipTransition();log("skipTransition() requested");}else log("No active transition handle.");
});
document.getElementById("clear").addEventListener("click",()=>{events.replaceChildren();log("Log cleared.");});
document.getElementById("support").textContent=document.startViewTransition?"This browser exposes document.startViewTransition().":"This browser does not expose document.startViewTransition(); the immediate-update fallback remains available.";
