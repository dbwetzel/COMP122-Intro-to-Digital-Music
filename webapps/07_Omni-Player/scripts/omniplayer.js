// musical object players that can play individual patterns asynchronusly and simultaneously
// each has its own synth:
const samplePlayers = [];
const sequencePlayers = [];
const markovPlayers = [];
const vp_width = window.innerWidth;

/** generate custom QR code leading to the hosted page (wherever it is) */
console.log(parent.location.href);
let qrLink = document.getElementById("QRLink");
// let thisPage = "https://editor.p5js.org/dbwetzel/full/3R_7_GCXQ";
let thisPage = parent.location.href;
console.log("this page: " + thisPage);

var qrcode = new QRCode(qrLink, { 
  text: thisPage,
  width: 100,
  height: 100,
  colorDark : "#000000",
  colorLight : "#ffffff",
  correctLevel : QRCode.CorrectLevel.H
});

// menu button expands the section
let qrdiv = document.getElementById("showQR");
qrdiv.addEventListener('click', ()=>{
  let qr = document.getElementById("QRLink");
  console.log(qr.style.display);
  if(qr.style.display == "block"){
    qr.style.display="none";
  } else {
    qr.style.display = "block";
  }
})

// add the metronome
let metroDiv = document.getElementById("metronome");
metroDiv.style = "position:relative; display:none;";
let metro = new p5(metroGUI, metroDiv);


// menu button expands the section
let metromenu = document.getElementById("metro-menu");
metromenu.addEventListener('click', ()=>{
  let metro = document.getElementById("metronome");
  //console.log(qr.style.display);
  if(metro.style.display == "flex"){
    metro.style.display="none";
  } else {
    metro.style.display = "flex";
    //metro.style = "position:relative;";
  }
})

// Load default synth
const defaultSynth = {
  patch : "Default Synth",
  type : "Synth",
  settings : {
    // default synth patch
    volume: 0,
    detune: 0,
    portamento: 0,
    envelope: {
      attack: 0.005,
      attackCurve: "linear",
      decay: 0.1,
      decayCurve: "exponential",
      release: 1,
      releaseCurve: "exponential",
      sustain: 0.3,
    },
    oscillator: {
      partialCount: 0,
      partials: [],
      phase: 0,
      type: "triangle",
    }
  }
}
const patchLibrary = []; // synth patch library
patchLibrary.push(defaultSynth); // start with default

getJsonFromUrl("JSON/synths.json").then((data) => {
  // append data from json file to patch library
  if (data){
    // console.log("JSON markov data: ", data);
    if(checkObject(data, "synth")){
      console.log("synth library looks OK");
      // add graphs to markov section
      for(let i = 0; i < data.length; i++){
        // console.log(data[i].patch);
        patchLibrary.push(data[i]);
      }
      console.log(patchLibrary)
    }
  }
})


// add the simple player
let simplePlayerDiv = document.getElementById("simplePlayer");
simplePlayerDiv.style = "position:relative; display:flex;";
let sp = new p5(simplePlayerGUI, simplePlayerDiv);
//sp.setMute(true);

// menu button expands the section
let simplemenu = document.getElementById("notepad-menu");
simplemenu.addEventListener('click', ()=>{
  let simple = document.getElementById("simplePlayer");
  //console.log(qr.style.display);
  if(simple.style.display == "flex"){
    simple.style.display="none";
    sp.setMute(true);
  } else {
    simple.style.display = "flex";
    sp.setMute(false);
    //metro.style = "position:relative;";
  }
})

// Load the JSON library:
// const jsonUrl = "JSON/simplePlayer.json"; // look for the library
getJsonFromUrl("JSON/simplePlayer.json").then((data) => {
  if (data) {
    // console.log("JSON data:", data);
    // You can now work with the 'data' object
    if (checkObject(data, "simple")) {
      console.log("data looks OK");
      //jsonData = data;
      sp.setLibrary(data);
      // markovEditor gets a reference to the jsonData object
    } else {
      console.log("not a valid simplePlayer.json file");
    }
  } else {
    console.log("No file " + jsonUrl);
  }
});

getJsonFromUrl("JSON/synths.json").then((data) => {
  if (data){
    console.log("JSON synth data: ", data);
    if(checkObject(data, "synth")){
      console.log("synth library looks OK");
      // add synths to menusak
    }
  }
})

// Beat pattern player

let beatsDiv = document.getElementById("beats");
let beatControl = new p5(beatsGUI, beatsDiv);
// hand the test library to the controller module
//beatControl.setLibrary(structuredClone(testBeatLibrary));
beatControl.setMetro(metro); // connect the controller to the metro

// find the div for the individual beat patterns
let beatPartDiv = document.getElementById("beatParts");
// hand the div reference to the controller
beatControl.setPartsDiv(beatPartDiv);

getJsonFromUrl("JSON/beats.json").then((data) => {
  if (data){
    console.log("JSON synth data: ", data);
    if(checkObject(data, "beats")){
      console.log("beats library looks OK");
      // add beats to beat section
        beatControl.setLibrary(data); // load the library
        beatControl.setMenu(); // update the pattern set menu
    }
  }
})

// Sample Players

let samplerDiv = document.getElementById("samplePlayer");
getJsonFromUrl("JSON/samples.json").then((data) => {
  if (data){
    // console.log("JSON sampler data: ", data);
    if(checkObject(data, "sampler")){
      console.log("sampler library looks OK");
      // add graphs to samplePlayer section
      for(let i = 0; i < data.length; i++){
        let div = document.createElement("div");
        div.style = "position:relative; display:flex; padding:2px";
        let player = new p5(samplePlayer, div);
        samplePlayers.push(player);
        player.loadfromJSON(data[i]);
        player.setPartNum(i);
        player.setSample("samples/" + data[i].fileName);
        samplerDiv.appendChild(div);
        for (const child of div.children) {
          child.style.visibility = "visible";
        }
      }
    }
  } else {
    console.log("No Sampler file");
  }
})



// Sequence Players

let sequenceDiv = document.getElementById("sequences");
getJsonFromUrl("JSON/sequences.json").then((data) => {
  if (data){
    // console.log("JSON markov data: ", data);
    if(checkObject(data, "sequences")){
      console.log("sequence library looks OK");
      // add graphs to sequences section
      for(let i = 0; i < data.length; i++){
        let div = document.createElement("div");
        div.style = "position:relative; display:flex; padding:2px";
        let player = new p5(seqPlayer, div);
        sequencePlayers.push(player);
        player.setObj(data[i]);
        sequenceDiv.appendChild(div);
        for (const child of div.children) {
          child.style.visibility = "visible";
        }
        if(patchLibrary.length > 1){
          // console.log("load synth library to mPlayer " + i);
          // player.setSynthLibrary(patchLibrary);
        }
      }
    }
  }
})

// Markov players

let markovDiv = document.getElementById("markov");

getJsonFromUrl("JSON/markov.json").then((data) => {
  if (data){
    // console.log("JSON markov data: ", data);
    if(checkObject(data, "markov")){
      console.log("markov library looks OK");
      // add graphs to markov section
      for(let i = 0; i < data.length; i++){
        let div = document.createElement("div");
        div.style = "position:relative; display:flex; padding:2px";
        let player = new p5(mPlayer, div);
        markovPlayers.push(player);
        player.setGraph(data[i]);
        markovDiv.appendChild(div);
        for (const child of div.children) {
          child.style.visibility = "visible";
        }
        if(patchLibrary.length > 1){
          // console.log("load synth library to mPlayer " + i);
          player.setSynthLibrary(patchLibrary);
        }
      }
    }
  }
})

// general purpose function for fetching JSON data for each instrument

async function getJsonFromUrl(url) {
  // generic function to get json data from the server
  try {
    const response = await fetch(url); // Make the HTTP request
    if (!response.ok) {
      // Check if the request was successful
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json(); // Parse the response as JSON
    return data;
  } catch (error) {
    //console.error("Error fetching JSON:", error);
    return null; // Or handle the error as appropriate
  }
}

function checkObject(obj, _type){
  // is this a valid library?
  let flag = false
  switch(_type){
    case "simple" :
      if (obj.hasOwnProperty("samples") && obj.hasOwnProperty("buttons")) {
        flag = true;
      }
      break;
    case "sampler" :
      if(Array.isArray(obj) && obj.length > 0){
        for(let i = 0; i < obj.length; i++){
          if(obj[i].hasOwnProperty("fileName")){
            flag = true;
          } else {
            flag = false;
          }
        }
      }
      break;
    case "synth" :
      if(Array.isArray(obj) && obj.length > 0){
        for(let i = 0; i < obj.length; i++){
          if(obj[i].hasOwnProperty("settings")){
            if(obj[i].settings.hasOwnProperty("oscillator") &&
    obj[i].settings.hasOwnProperty("envelope")) {
              flag = true;
            }
          }
        }
      }
      break;
    case "beats" :
      if(Array.isArray(obj) && obj.length > 0){
        for(let i = 0; i < obj.length; i++){
          if(obj[i].hasOwnProperty("beats")){
            flag = true;
          }
        }
      }
      break;
    case "sequences" :
      if(Array.isArray(obj) && obj.length > 0){
        for(let i = 0; i < obj.length; i++){
          if(obj[i].hasOwnProperty("sequence")){
            flag = true;
          }
        }
      }
      break;
    case "markov" :
      if(Array.isArray(obj) && obj.length > 0){
        for(let i = 0; i < obj.length; i++){
          if(obj[i].hasOwnProperty("pitchSet")){
            flag = true;
          } else {
            flag = false;
          }
        }
      }
      break;
  }            
  return flag; 
}