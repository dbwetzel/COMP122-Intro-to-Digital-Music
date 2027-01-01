/*
 * P5.js Markov music generator interface
 * Jan 2027
 * updated mobile-friendly player interface
 * player only. no editor
 */
var mPlayer = (p) => {
  //compact player interface for the entire library
  // allows for simultaneous playback
  var name = "default"
  var graph = {}
  var pNodes = [], rNodes = []
  var playButton, volSlider;
  var pitch = "C4", rhythm = "4n"; // defaults
  var toneLoop = null;
  var noteLength = "legato";
  var instrument = new Tone.PolySynth(Tone.Synth).toDestination();
  var displayPitch = null, displayRhythm = null;
  var nextPindex = null, nextRindex = null;
  var delay; // Timer for animation
  var synthMenu, articulation;
  var articulations = ["legato", "marcato", "staccato"];
  var synthLib = null;
  
  p.setGraph = function(_graph){
    graph = _graph;    
    pitch = graph.pitchSet.state;
    rhythm = graph.rhythmSet.state;
    displayPitch = pitch;
    displayRhythm = rhythm;
    
    if (toneLoop) {
      toneLoop.stop(); // if the loop already exists, stop it
      toneLoop.dispose();
    }
    toneLoop = new Tone.Loop((time) => {
      let dur = rhythm; // duration may be scaled

      switch (noteLength) {
        case "legato": // full length
          dur = rhythm; 
          break;
        case "staccato": // 16th note or 0.7 * 16th note
          if (Tone.Time(rhythm).toSeconds() <= Tone.Time("16n").toSeconds()) {
            dur = Tone.Time(rhythm).toSeconds() * 0.7;
          } else {
            dur = "16n";
          }
          break;
        case "marcato": // dur is 0.7 * rhythmic value
          dur = Tone.Time(rhythm).toSeconds() * 0.7;
          break;
        default:
          dur = rhythm;
      }
      
      let v = p.getVol();
      // add volume slider and reinstate this
      // let v = 1; // for now
      
      // let instr = p.getInst();
      instrument.triggerAttackRelease(pitch, dur, time, v);
      // Tone.Transport.schedule
      toneLoop.interval = rhythm; // set the interval to a new value
      //p.onButton(pitch); // light it up!
      //p.onButton(rhythm);
      displayPitch = pitch;
      displayRhythm = rhythm;
      
      //rhythm = p.markov(rhythm, graph.rhythmSet.matrix)[0]; // get the next duration value
      let mRhythm = p.markov(rhythm, graph.rhythmSet.matrix);
      rhythm = mRhythm[0];
      nextRindex = mRhythm[1];
      let mPitch = p.markov(pitch, graph.pitchSet.matrix); // get the next pitch value
      pitch = mPitch[0];
      nextPindex = mPitch[1];
      
      // set delay
      delay.start((0.5 * Tone.Time(rhythm).toSeconds()) * 1000)
    }, rhythm);
    toneLoop.state = "stopped";
  }
  
  p.setSynthLibrary = function(_lib){
    synthLib = _lib; // hand a reference to global patch library;
    if (synthMenu) {
      synthMenu.remove(); // kill it!
    } // and make a new one ...
    synthMenu = p.createSelect();
    synthMenu.class("menu");
    synthMenu.position(p.width - 150, 4); 

    for(let i = 0; i < _lib.length; i++){
      console.log("mPlayer loading synth " + _lib[i].patch);
      synthMenu.option(_lib[i].patch, i);
    }
    synthMenu.changed(p.loadSynth);
  }

  p.loadSynth = function(){
    //console.log("load synth " + synthMenu.selected());
    let i = synthMenu.selected();
    if(synthLib){
      instrument.set(synthLib[i].settings); 
    }
    
  }

  p.setNoteLength = function(){
    noteLength = articulations[articulation.selected()];
    console.log(noteLength);
  }

  p.setup = function(){
    let cnv = p.createCanvas(500, 100);
    synthMenu = p.createSelect();
    synthMenu.class("menu");
    synthMenu.option("default synth", 0);
    synthMenu.position(250, 4);

    articulation = p.createSelect();
    articulation.class("menu");
    articulation.option("legato", 0);
    articulation.option("marcato", 1);
    articulation.option("staccato", 2);
    articulation.position(150, 4); 
    articulation.changed(p.setNoteLength);

    playButton = p.makePlayButton(10, 35, cnv.elt.parentElement);
    playButton.addEventListener('change', (event)=>{
      if(event.target.checked){
        p.play();
      } else {
        p.stop();
      }
    })
    delay = new mTimer(p, 250); // new delay timer for 1 8n @120bpm
    volSlider = new mSlider(p, 66, 35);
  }
  
  p.makePlayButton = function(_x, _y, _div){
    let p_button_container = document.createElement("label");
    p_button_container.className = "toggle";
    p_button_container.style = `position:absolute; left: ${_x}px; top: ${_y}px`;
    let button = document.createElement('input');
    button.type = "checkbox";
    let span = document.createElement('span');
    span.className = "playstop";
    p_button_container.appendChild(button);
    p_button_container.appendChild(span);
    _div.appendChild(p_button_container);

    return button;
  }

  p.draw = function(){
    p.background("lightblue");
    p.stroke("darkblue");
    p.noFill();
    p.rect(0, 0, p.width, p.height);
    p.noStroke();
    p.fill(40);
    pNodes = Object.keys(graph.pitchSet.matrix);
    rNodes = Object.keys(graph.rhythmSet.matrix);

    p.textAlign(p.LEFT, p.BOTTOM);
    p.text(graph.name, 10, 15);
    for(let i = 0; i < pNodes.length; i++){
      //p.text(pNodes[i] + ":", 100, 40 + (i * 15))
      //p.text(graph.pitchSet.matrix[pNodes[i]], 120, 40 + (i * 15))
    }
    // Pitch matrix
    p.push()
    p.translate(100, 40);
    p.noStroke();
    p.fill("red");
    p.rectMode(p.CENTER);
    p.rect(0, 0, 30, 30, 5)
    p.textAlign(p.CENTER, p.CENTER);
    p.fill("white");
    p.text(displayPitch, 0, 0);
    let transitions = []
    if(!graph.pitchSet.matrix.hasOwnProperty(displayPitch)){
      displayPitch = Object.keys(graph.pitchSet.matrix)[0];
    } 
    transitions = graph.pitchSet.matrix[displayPitch];
    for(let i = 0; i < transitions.length; i++){
      if(delay.isFinished() && nextPindex == i){
        p.fill("red");
      } else {
        p.fill("black");
      }
      p.rect(40 + (i * 30), 0, 25, 25, 5);
      p.fill("white")
      p.text(transitions[i], 40 + (i * 30), 0);
    }
    //p.text(transitions, 50, 0)
    //p.text(Array.isArray(transitions), 50, -20)
    p.pop();

    // Rythm matrix
    p.push()
    p.translate(100, 80);
    p.noStroke();
    p.fill("red");
    p.rectMode(p.CENTER);
    p.rect(0, 0, 30, 30, 5)
    p.textAlign(p.CENTER, p.CENTER);
    p.fill("white");
    p.text(displayRhythm, 0, 0);
    transitions = []
    if(!graph.rhythmSet.matrix.hasOwnProperty(displayRhythm)){
      displayRhythm = Object.keys(graph.rhythmSet.matrix)[0];
    } 
    transitions = graph.rhythmSet.matrix[displayRhythm];
    for(let i = 0; i < transitions.length; i++){
      if(delay.isFinished() && nextRindex == i){
        p.fill("red");
      } else {
        p.fill("black");
      }
      p.rect(40 + (i * 30), 0, 25, 25, 5);
      p.fill("white");
      p.text(transitions[i], 40 + (i * 30), 0);
    }
    //p.text(transitions, 50, 0)
    //p.text(Array.isArray(transitions), 50, -20)
    p.pop();

    
    // playButton.display();
    volSlider.display();

    if(p.mouseIsPressed){
      volSlider.clicked(p.mouseX, p.mouseY)
    } else{
      volSlider.c = p.color("#acacac");
    }
  }

  p.play = function(){
    if (Tone.getTransport().state == "stopped") {
      Tone.getTransport().start();
    }
    if (toneLoop && toneLoop.state == "stopped") {
      let t = Tone.Transport.position;
      let times = t.split(":");
      times[2] = 0; // set to downbeat;
      times[1] = Number(times[1]) + 1; // move up to the next downbeat;
      if (times[1] > 3) {
        times[1] = 0;
        times[0] = Number(times[0]) + 1;
      }
      t = times[0] + ":" + times[1] + ":" + times[2];
      toneLoop.start(t); // start on next downbeat
    }
  }

  p.stop = function(){
    if (toneLoop && toneLoop.state == "started") {
      toneLoop.stop();
      nextPindex = -1;
      nextRindex = -1;
    }
  }
  
  p.markov = function (state, matrix) {
    // takes a {pitchSet} or {rhythmSet} matrix and chooses a new state
    //console.log(obj.state); 
    let edge = -1;
    let nodes = Object.keys(matrix); // get a list of possible nodes in the matrix
    if(nodes.length > 0 && nodes.includes(state)){
      let i = nodes.indexOf(state); // find the position current state in the matrix list
      let edges = matrix[nodes[i]]; // get all the possible next values for a given state as an array
      if(edges.length > 0){
        edge = Math.floor(Math.random() * edges.length)
        state = edges[edge];
        // choose a value at random from the list & assign it as the next "state"
      } 
    }
    return [state, edge]; // return the value chosen for the loop
  };

  p.getVol = function(){
    return volSlider.val; // default volume
  }
}

