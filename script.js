const firebaseConfig = {
  apiKey: "AIzaSyDc1lertRboQNGEpRlDyFqCyBU7jbzQhEA",
  authDomain: "underneath-the-tree.firebaseapp.com",
  databaseURL: "https://underneath-the-tree-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "underneath-the-tree",
  storageBucket: "underneath-the-tree.firebasestorage.app",
  messagingSenderId: "596381623950",
  appId: "1:596381623950:web:f94a804116d186ebabcbdf"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");


const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangbutton = document.getElementById("hangbutton");
const cancelbutton = document.getElementById("cancelbutton");

const writebox = document.getElementById("writebox");
const form = document.getElementById("form");
const nameinput = document.getElementById("nameinput");
const messageinput = document.getElementById("messageinput");
const formcancel = document.getElementById("formcancel");

const readbox = document.getElementById("readbox");
const readgift = document.getElementById("readornament");
const readmessage = document.getElementById("readmessage");
const readname = document.getElementById("readname");
const closebutton = document.getElementById("closebutton");
const honkk = new Audio("honk.mp3");

let tapX=0;
let tapY=0;
let giftcount = 0;
let placing=false;

function showgift(gift) {
    const image=document.createElement("img");
    image.src = gift.picture;
    image.className='gift';
    image.style.left = gift.x  + "%";
    image.style.top = gift.y + "%";

  image.addEventListener("click", function () {
        readgift.src = gift.picture;
        readmessage.textContent = gift.message;
        readname.textContent = "from " + gift.name;
        readbox.showModal();
    });

    tree.appendChild(image);
    giftcount= giftcount+1;
    count.textContent='messages:⠀' + giftcount + ' ⠀ (❁´◡`❁)';
}

notebook.on("child_added", function (snapshot) {
    showgift(snapshot.val());
});


hangbutton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden=false;
    hangbutton.hidden=true;
    cancelbutton.hidden=false;

});



document.getElementById("honkk").addEventListener("click", function(event) {
    event.stopPropagation();
    honkk.currentTime = 0;
    honkk.play();
});

function stopplacing() {
    placing=false;
    tree.classList.remove("placing");
    hint.hidden=true;
    hangbutton.hidden=false;
    cancelbutton.hidden=true;
}
cancelbutton.addEventListener("click", stopplacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width*100);
    tapY = Math.round((event.clientY -box.top)/ box.height * 100);
    stopplacing();
    writebox.showModal();
});


form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
    notebook.push({
        name: nameinput.value.trim(),
        message: messageinput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY,
    });
    messageinput.value = "";
    writebox.close();
})


formcancel.addEventListener("click", function () {
    writebox.close();
});

closebutton.addEventListener("click", function () {
    readbox.close();
});


