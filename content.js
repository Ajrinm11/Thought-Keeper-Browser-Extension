// content.js
const link=document.createElement('link');
link.href='https://fonts.googleapis.com/css2?family=Dongle:wght@400;700&display=swap';
link.rel='stylesheet';
document.head.appendChild(link);

//remove excess highlighting
document.addEventListener("mouseup",(event) => {
  if (event.target.id==="thoughtkeeper-btn") return;
  const selectedText = window.getSelection().toString().trim();
  if (!selectedText) return;

  // remove old lightbulb
  const oldBtn=document.getElementById("thoughtkeeper-btn");
  if (oldBtn) oldBtn.remove();
//make lightbulb btn 
  const btn=document.createElement("button");
  btn.id="thoughtkeeper-btn";
  btn.textContent="💡";
  btn.style.position="absolute";
  btn.style.top=`${event.pageY}px`;
  btn.style.left=`${event.pageX}px`;
  btn.className="tk-btn";
  document.body.appendChild(btn);
//SHOULD remove when clicking bg
  btn.addEventListener("click",()=>{
    event.stopPropagation(); //stop clicking event
    openPopup(selectedText);
    btn.remove();
  });
});

function openNoteModal(selectedText){
const existingModal = document.querySelector(".tk-note-modal");
if(existingModal) existingModal.remove();



const modalOverlay = document.createElement("div");
  modalOverlay.className = "tk-modal-overlay";
  modalOverlay.innerHTML = `
    <div class="tk-note-modal">
      <div class="tk-note-header">
        <span>Add Your Reflection ✏️</span>
        <button class="tk-close-note">×</button>
      </div>
      <p class="tk-note-snippet">${selectedText}</p>
      <textarea class="tk-note-input" placeholder="Write your note here..."></textarea>
      <div class="tk-note-actions">
        <button class="tk-save-note">💾 Save</button>
        <button class="tk-cancel-note">✖ Cancel</button>
      </div>
    </div>
  `;
  document.body.appendChild(modalOverlay);

  const modal = modalOverlay.querySelector(".tk-note-modal");
  modalOverlay.classList.add("show");

  // focus textarea
  modal.querySelector(".tk-note-input").focus();

  // close modal
  function closeModal() {
    modalOverlay.classList.remove("show");
    setTimeout(() => modalOverlay.remove(), 200);
  }

  modal.querySelector(".tk-close-note").addEventListener("click", closeModal);
  modal.querySelector(".tk-cancel-note").addEventListener("click", closeModal);
  // save note
  modal.querySelector(".tk-save-note").addEventListener("click", () => {
    const note = modal.querySelector(".tk-note-input").value.trim();
    if (note) {
      saveThought(selectedText, note);
      closeModal();
      alert("Note saved!");
    } else {
      alert("Please write something before saving!");
    }
  });

  // click outside to close
  modalOverlay.addEventListener("mousedown", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

}


//make the popup 
function openPopup(text) {
  const existing=document.querySelector(".tk-card");
  if (existing) existing.remove(); //if its already there remove it so no duplicates
  const card=document.createElement("div");
  card.className="tk-card";
  card.innerHTML= `
  <div class="tk-header">
    <span class="tk-title">Thought Keeper</span>
    <button class="tk-close">x</button>
  </div>
    <p class="tk-snippet">${text}</p>
    <div class="tk-actions">
      <button class="tk-option" id="explain">
        <span class="sparkle-icon" aria-hidden="true">
    <span class="sparkle-medium"></span>
    <span class="sparkle-tiny"></span>
   <span class="sparkle-large"></span>
 </span>
Explain Like I'm 5</button>

      <button class="tk-option" id="translate">Translate</button>
      <button class="tk-option" id="reflect">Add Note</button>
    </div>
  `
  document.body.appendChild(card);

document.addEventListener("mouseup", (e) => {
    const newText=window.getSelection().toString().trim();
    if (newText &&newText!==text) {
      card.remove();
    }
  }, { once:true });
//remove popup when x is clicked
  card.querySelector(".tk-close").addEventListener("click",()=>{
    card.remove();
    const btn=document.getElementById("thoughtkeeper-btn");
    if (btn) btn.remove();
  });


//add thoughts
  card.querySelector("#reflect").addEventListener("click", () => {
    //const note=prompt("Add your reflection:");
    //if (note) saveThought(text, note);
    //card.remove();
    e.stopPropagation();
    openNoteModal(text);

  });
//explain like i'm 5
  card.querySelector("#explain").addEventListener("click", () => {
    alert("This would simplify text (AI feature to add later).");
  });
//translate to different languages
  card.querySelector("#translate").addEventListener("click", () => {
    alert("This would translate text (to add later).");
  });
}


document.body.appendChild(modalOverlay);
modalOverlay.classList.add("show");


//save thoughts in vault
function saveThought(original, note) {
  chrome.storage.local.get(["thoughts"], (data)=>{
    const thoughts = data.thoughts || [];
    thoughts.push({
      original,
      note,
      url: window.location.href,
      date: new Date().toLocaleString()
    });
    chrome.storage.local.set({ thoughts });
    alert("Saved to Thought Vault!");
  });
}



