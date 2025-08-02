let socket = io();

let totalClients = document.getElementById("clients-total")
let messegeInput = document.getElementById("messege-input")
let messegeForm = document.getElementById("messege-form")
let mainContainer = document.getElementById("messege-container")
let feedback = document.getElementById("feedback")


messegeForm.addEventListener("submit", (e) => {
    e.preventDefault()
    sendMessege()
})
socket.on('total-socket', (data) => {
    totalClients.innerText = 'total cliets is: '+ data;
})

function sendMessege() {
    if(messegeInput.value === '') return
    const data = {
        messege : messegeInput.value,
        dateTime : new Date(),
        mySocketId : socket.id,
        profile : "default.webp"
    }
    socket.emit("messege", data)
    console.log(data)
    messegeInput.value = ''
}

let Socketid;
socket.on("connect", () => {
    Socketid = socket.id
})
socket.on("messeges", (data) => {
    let OwnMessege = data.mySocketId === socket.id;
    messegeToUI(OwnMessege, data)
})

function messegeToUI(ownMessege, data) {
        let element = `
                <li class="${ownMessege ? "messege-right": "messege-left"}">
                    <p class="messege">
                        ${data.messege}
                    </p>
                </li>
        `
        mainContainer.innerHTML += element
}

messegeInput.addEventListener("focus", (e) => {
    socket.emit('feedback', {
        feedback: `
                <div id="writing-left">
                    <span class = "typing">t</span>
                    <span class = "typing">y</span>
                    <span class = "typing">p</span>
                    <span class = "typing">i</span>
                    <span class = "typing">n</span>
                    <span class = "typing">g</span>
                    <span class = "typing">.</span>
                    <span class = "typing">.</span>
                    <span class = "typing">.</span>
                </div>`,
        userid : socket.id,
    })
})

messegeInput.addEventListener("blur", (e) => {
    socket.emit('feedback', {
        feedback: ``,
        userid : socket.id,
    })
})
messegeInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        socket.emit('feedback', {
            feedback: ``,
            userid : socket.id,
        })
    }
  });

socket.on("feedback", (data) => {
    clearfeedback()
    if(Socketid === data.userid){
        return
    }else{
        let element = `${data.feedback}`  
        mainContainer.innerHTML += element;
        let span = document.querySelectorAll(".typing")
        animate(span)
    }
})

function clearfeedback() {
    document.querySelectorAll("#writing-left").forEach(element => {
        element.parentNode.removeChild(element);
    })
}

function animate(span) {
    gsap.from(span, {
        y: 3, 
        duration: 0.7,
        yoyo: true,
        repeat: -1, // Infinite loop
        color : 'red',
        stagger: {
          each: 0.1, // Delay between each span
          repeat: -1,
          yoyo: true
        }
    })
} 