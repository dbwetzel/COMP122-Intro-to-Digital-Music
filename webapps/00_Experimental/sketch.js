var newBox, playbutton;
const testPlayers = [];

const testSeq = [
  {
    "name": "Twinkle",
    "loop": "4:0:0",
    "octave": 0,
    "sequence": [
      {
        "time": "0:0:0",
        "pitch": "C4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "0:1:0",
        "pitch": "C4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "0:2:0",
        "pitch": "G4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "0:3:0",
        "pitch": "G4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "1:0:0",
        "pitch": "A4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "1:1:0",
        "pitch": "A4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "1:2:0",
        "pitch": "G4",
        "dur": "0:1:3",
        "vel": 1
      },
      {
        "time": "2:0:0",
        "pitch": "F4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "2:1:0",
        "pitch": "F4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "2:2:0",
        "pitch": "E4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "2:3:0",
        "pitch": "E4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "3:0:0",
        "pitch": "D4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "3:1:0",
        "pitch": "D4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "3:2:0",
        "pitch": "C4",
        "dur": "0:2:0",
        "vel": 1
      }
    ]
  },
  {
    "name": "Row row",
    "loop": "4:0:0",
    "octave": 0,
    "sequence": [
      {
        "time": "0:0:0",
        "pitch": "C4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "0:1:0",
        "pitch": "C4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "0:2:0",
        "pitch": "C4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "0:2:3",
        "pitch": "D4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "0:3:0",
        "pitch": "E4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "1:0:0",
        "pitch": "E4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "1:0:3",
        "pitch": "D4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "1:1:0",
        "pitch": "E4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "1:1:3",
        "pitch": "F4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "1:2:0",
        "pitch": "G4",
        "dur": "0:1:3",
        "vel": 1
      },
      {
        "time": "2:1:0",
        "pitch": "G4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:1:1",
        "pitch": "G4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:1:2",
        "pitch": "G4",
        "dur": "0:0:2",
        "vel": 1
      },
      {
        "time": "2:0:0",
        "pitch": "C5",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:0:1",
        "pitch": "C5",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:0:2",
        "pitch": "C5",
        "dur": "0:0:2",
        "vel": 1
      },
      {
        "time": "2:2:0",
        "pitch": "E4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:2:1",
        "pitch": "E4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:2:2",
        "pitch": "E4",
        "dur": "0:0:2",
        "vel": 1
      },
      {
        "time": "2:3:0",
        "pitch": "C4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:3:1",
        "pitch": "C4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "2:3:2",
        "pitch": "C4",
        "dur": "0:0:2",
        "vel": 1
      },
      {
        "time": "3:0:0",
        "pitch": "G4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "3:0:3",
        "pitch": "F4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "3:1:0",
        "pitch": "E4",
        "dur": "0:0:3",
        "vel": 1
      },
      {
        "time": "3:1:3",
        "pitch": "D4",
        "dur": "0:0:1",
        "vel": 1
      },
      {
        "time": "3:2:0",
        "pitch": "C4",
        "dur": "0:1:3",
        "vel": 1
      }
    ]
  }
]

const testPlayer = p => {
  var obj = {}; // sequence object
  var playButton, playTimer;
  var loopButton, augButton, shift8nButton, upOctave, downOctave; // buttons
  // var playButton;
  var part; //Tone.js Part reference
  var instrument = new Tone.PolySynth(Tone.Synth).toDestination(); // synth to use for this sequence
  var container = null; // get containing div for this player instance
  //var part; // reference to the playing part
  var proll; // piano roll rendering of sequence
  var volSlider; // volume slider for individual sequences
  var looping = false; // loop the sequence
  var augmented = false; // double the duration and note lengths
  var shifted = false; // shift onset later by 1 eighth note
  var onNext = "m"; // play on next measure by default
  var playing = false;
  var timerGUI;
  var velocity = 1;
  var name, playerDiv;
  var enabled = true; // only play if within view
  var LButton, AButton, SButton, OctupButton, OctdnButton, PButton;
  let cnv = null; // P5 canvas
  let loopEnd = null;

  p.setObj = function(_obj){
    obj = _obj; // receive object from sequences.js script
    //obj['vel'] = 1;  
    part = new Tone.Part(((time, note) => {
      // the notes given as the second element in the array
      // will be passed in as the second argument 
      instrument.triggerAttackRelease(Tone.Frequency(note.pitch).transpose(obj.octave * 12), note.dur, time, 0.2);
    }), obj.sequence);
    part.loopEnd = obj.loop; // changed from In C player (.duration)

    timerGUI = new Tone.Part(((time, setTime) =>{
      let d = setTime.dur
      if(augmented){
        d *= 2;
      }
      //playTimer.start(d);
      //proll.start(d);
      //console.log("playTimer dur: " + setTime.dur);
    }), [{"time" : 0, "dur" : part.loopEnd}]);
    
    timerGUI.loopEnd = part.loopEnd;

    if(obj.hasOwnProperty("name")){
      name = obj.name;
      console.log ("object keys: " + Object.keys(obj));
      console.log("name: " + name);

    }
    // cnv.style("visibility: visible;");
  }

  p.getObj = function(){
    return obj;
  }

  p.enable = function(){
    enabled = true;
  }

  p.disable = function(){
    enabled = false; 
  }

  p.setSynth = function(_s){
    instrument = _s;
  }
  
  p.setup = function(){
    cnv = p.createCanvas(400, 90);
    cnv.style("visibility: visible;"); 
    container = cnv.elt.parentElement; // get the div containing the canvas
    if(container){
      console.log("parent of cnv found");
    } else {
      console.log("no parent for cnv")
    }
    playButton = makePlayButton(15, 25, container); 

    // control play and stop actions
    // see also loop button actions
    playButton.addEventListener('change', (event)=>{
      if(event.target.checked){
        console.log(`play sequence ${name}`);
        if(enabled){
          p.play();
        } 
      } else {
        console.log(`stop sequence ${name}`);
        if(part.state == "started"){
          // kill
          part.dispose();
          timerGUI.dispose();
          proll.stop();
//        playButton.playing = false;
          playing = false;
          looping = false;
          LButton.style("background-color: #cfcfcf;");
        }
      }
    })

    // playButton = new PlayButton(p, p.width/11, p.height/1.7);
    playTimer = new PlayTimer(p, p.width/11, p.height/2);
    proll = new PianoRoll(p, p.width/6, p.height/5, p.width/2.2, 48);
    // upOctave = new OctaveButton(p, p.width * 11/12, p.height/4, "up");
    // downOctave = new OctaveButton(p, p.width * 11/12, p.height* 3/4, "down");
    // loopButton = new LoopButton(p, p.width * 8.4/12, p.height/4);
    // augButton = new LoopButton(p, p.width * 9.7/12, p.height/4);
    // shift8nButton = new LoopButton(p, p.width * 8.4/12, p.height * 3/4);
    volSlider = p.createSlider(0, 1, 1, 0.01);
    volSlider.position(90, 76);
    volSlider.size(p.width/3); 
//    volSlider.style("padding: 0;")
    volSlider.input(()=>{
      velocity = volSlider.value();
    });
    p.controlButtons(); 
  }

  p.reset = function(){
    part.loop = false;
    timerGUI.loop = false;
    shifted = false;
    looping = false;
    augmented = false;
    obj.octave = 0;
    LButton.style("background-color: #cfcfcf;");
    AButton.style("background-color: #cfcfcf;");
    SButton.style("background-color: #cfcfcf;");
    OctupButton.style("background-color: #cfcfcf;");
    OctdnButton.style("background-color: #cfcfcf;");
  }

  p.controlButtons = function(){

    let style = "width: 35px; height:35px; "
    style += "border: 4px solid #606060;"
    style += "border-radius: 10px;"
    style += "padding: 2px;";
    style += "background-color: #cfcfcf;"
    style += "font-size: 10pt; text-transform: none;"
    LButton = p.createButton("L");
    LButton.position(260, 5);
    //LButton.className = "ctlButton"
    LButton.style(style);
    LButton.mousePressed(() => {
      if(enabled){
       if(looping){
          looping = false;
          if(part.state === "started"){
            Tone.getTransport().schedule((time)=>{
              part.stop();
              timerGUI.stop(); 
              proll.stop();
              playing = false;
              playButton.checked = false;
            }, loopEnd);
            // part.set({loop: false});
            // timerGUI.set({loop: false});
            // console.log(part.state);
            
          }
          LButton.style("background-color: #cfcfcf;");
          console.log("Looping: " + looping);
        } else {
          looping = true;
          if(part.state === "started"){
             part.loop = true; 
             timerGUI.loop = true; 
          }          
          LButton.style("background-color: #febc17;"); 
          console.log("Looping: " + looping);
        } 
      }
    });
    // Rhythmic Augmentation
    AButton = p.createButton(".5x");
    AButton.position(300, 5);
    AButton.style(style);
    AButton.mousePressed(() =>{
      if(enabled){
          if(augmented){
          augmented = false;
          AButton.style("background-color: #cfcfcf;");
          console.log("augmented: " + augmented);
        } else {
          augmented = true;
          AButton.style("background-color: #febc17;");
          LButton.style("background-color: #cfcfcf;");
          looping = false;
          part.dispose(); // restart the part
          timerGUI.dispose();
//          LButton.mousePressed();
          console.log("augmented: " + augmented);
        }
      }
    })
    //SButton, OctupButton, OctdnButton

    // +8n shift button re-purposed to "onNext" ('m' or 'b')
    // controls whether sequence plays on next measure or next beat
    SButton = p.createButton("M"); // default
    SButton.position(340, 5);
    SButton.style(style);
    SButton.mousePressed(()=>{
      shifted = false; // don't need this any more
      if(enabled){
        if(onNext == "m"){ // switch to "b"
          // shifted = false;
          SButton.style("background-color: #febc17;");
          SButton.html("B")
          onNext = "b"
          // console.log("onNext: " + onNext);
        } else {
          // shifted = true;
          SButton.style("background-color: #cfcfcf;");
          // console.log("shifted: " + shifted);
          SButton.html("M");
          onNext = "m";
        }
      }

    });
    OctdnButton = p.createButton("Dn");
    OctdnButton.position(260, 45);
    OctdnButton.style(style); 
    OctdnButton.mousePressed(()=>{
      if(enabled){
        p.downOctave();
        p.octButtonColor();
      }    
    });
    OctupButton = p.createButton("Up"); 
    OctupButton.position(340, 45);
    OctupButton.style(style); 
    OctupButton.mousePressed(()=>{
      if(enabled){
        p.upOctave();
        p.octButtonColor();
      }
    });
    }
  
  p.makePlayButton = function(_x, _y, _div){
    let p_button_container = document.createElement("label");
    p_button_container.className = "toggle";
    p_button_container.style = `position:relative; left: ${_x}px; top: ${_y}px`;
    let button = document.createElement('input');
    button.type = "checkbox";
    let span = document.createElement('span');
    span.className = "playstop";
    p_button_container.appendChild(button);
    p_button_container.appendChild(span);
    _div.appendChild(p_button_container);

    return button;
  }

  p.octButtonColor = function(){
    if(obj.hasOwnProperty("octave")){
      console.log("octave up: " + obj.octave);
      switch(obj.octave){
        case -1:
          OctdnButton.style("background-color: yellow;"); //yellow
          OctupButton.style("background-color: #cfcfcf;");
          break;
        case -2:
          OctdnButton.style("background-color: orange;"); //orange
          OctupButton.style("background-color: #cfcfcf;");
          break;
        case -3:
          OctdnButton.style("background-color: red;"); //red
          OctupButton.style("background-color: #cfcfcf;");
          break;
        case 1:
          OctupButton.style("background-color: green;"); //green
          OctdnButton.style("background-color: #cfcfcf;");
          break;
        case 2:
          OctupButton.style("background-color: blue"); //blue
          OctdnButton.style("background-color: #cfcfcf;");
          break;
        case 3:
          OctupButton.style("background-color: violet"); // violet
          OctdnButton.style("background-color: #cfcfcf;");
          break;
        default:
          OctupButton.style("background-color: #cfcfcf;");
          OctdnButton.style("background-color: #cfcfcf;");
      }
    }
  }
  
  p.draw = function(){
    p.background(200); 
    //p.stroke(0)
    //p.rect(10, 5, 380, 40);
    if(obj.hasOwnProperty("name") && obj.hasOwnProperty("loop")){
      //console.log("draw")
      p.textAlign(p.LEFT, p.TOP);
      p.textSize(12);
      p.fill(255);
      p.text(obj.name, 5, 4);
      //p.text(obj.duration, 20, 5);
      proll.display(obj.loop, obj.sequence, velocity);
    }
    // playTimer.display(); // progress display
    playTimer.isFinished(); // double check the timer
    proll.isFinished(); // drive the cursor
    // playButton.display(); // play button
    // playButton.playing = playing;

    //loopButton.display("L", looping); // loop button
    //augButton.display("A", augmented); // augmentation button
    // shift8nButton.display("+8n", shifted); // 8n shift button
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(8);
    p.text("octave:", 318, p.height * 2.2/4);
    p.textSize(20);
    let octave = obj.octave;
    if(octave > 0){
      octave = "+" + octave;
    }
    p.text(octave, 318, p.height* 3/4);
    // upOctave.display(obj.octave);
    // downOctave.display(obj.octave);
    p.textAlign(p.LEFT, p.CENTER);
    p.textSize(12);
    p.text("vel", 65, 77); 
    //velocity = volSlider.value();
//    p.text(part.state, 30, p.height/2)
  //   p.text(volSlider.value(), 20, 7); // percentage
    // white border line on top and bottom:
    //p.stroke('white');
    p.strokeWeight(4);
    p.stroke('wihite');
    p.line(0, p.height, p.width, p.height);
    p.strokeWeight(1);
    p.noStroke();
  }

  p.play = function(){
    playing = true;
    if(Tone.Transport.state == "stopped"){
      Tone.Transport.start();
    }
  
    let t;
    if(onNext == "m"){
      t = p.nextMeasure();
    } else {
      t = p.nextBeat(shifted);
    }

    let count = 0;
    part = new Tone.Part(((time, note) => {
        // the notes given as the second element in the array
        // will be passed in as the second argument 
      let d = note.dur;
      if(augmented){
        d = Tone.Time(note.dur).toSeconds() * 2;
      }
      instrument.triggerAttackRelease(Tone.Frequency(note.pitch).transpose(obj.octave * 12), d, time, velocity);
      count ++;
      //console.log(count);
      if(count === obj.sequence.length){
          console.log("sequence end");
      }

      }), obj.sequence).start(t);
    // console.log("start sequence " + obj.sequence.length + " notes"); 
    part.loopEnd = obj.loop;
    
    let loopCount = 0;
    timerGUI = new Tone.Part(((time, setTime) =>{
      
      if(setTime.point === "start"){
        let d = setTime.dur;
        loopCount++; // how many iterations?
        // keep track for ending loops cleanly
        if(augmented){
          d *= 2;
        }
        proll.start(d);
        // console.log("d: " + d);
        //console.log(Tone.getTransport().seconds);
        loopEnd = Tone.getTransport().toSeconds(t) + (d * loopCount) - 0.001;
        // console.log("loopEnd: " + loopEnd);
      } else {
        console.log("loop end");
        playing = false;
        part.stop();
        playButton.checked=false;

      } 
      //console.log("playTimer dur: " + setTime.dur);
    }), [{"time" : 0, "dur" : part.loopEnd, "point" : "start"}, {"time" : part.loopEnd, "dur" : part.loopEnd, "point" : "end"}]).start(t);
    
    // find the Transport location for the end of the loop
    loopEnd = Tone.getTransport().toSeconds(t) + Tone.getTransport().toSeconds(obj.loop);
    // loopEnd = Tone.TransportTime().toBarsBeatsSixteenths(loopEnd);
    console.log("loopEnd: " + loopEnd);
    
    timerGUI.loopEnd = part.loopEnd;

    if(augmented){
      part.playbackRate = 0.5;
      timerGUI.playbackRate = 0.5;
    } else {
      part.playbackRate = 1;
      timerGUI.playbackRate = 1;
    }

    if(looping){
      part.loop = true;
      timerGUI.loop = true;
    }

  }

  p.noLoop = function(){
    looping = false;
    part.loop = false;
    timerGUI.loop = false;
  }

  p.upOctave = function(){
    if(obj.hasOwnProperty("octave")){
      if(obj.octave < 3){
        obj.octave ++;
      }
    }
  }

  p.downOctave = function(){
    if(obj.hasOwnProperty("octave")){
      if(obj.octave > -3)
        obj.octave --;
    }
  }

  p.nextMeasure = function(){
    let t = Tone.Transport.position;
    let times = t.split(':');
    times[2] = 0; // set to downbeat;
    times[1] = 0; // set to first beat
    times[0] = Number(times[0]) + 1; // move up to the next measure;
    t = times[0] + ":" + times[1] + ":" + times[2];    
    return t
  }
  
  p.nextBeat = function (shift){
    let t = Tone.Transport.position;
  
    let times = t.split(':');
    times[2] = 0; // set to downbeat;
    times[1] = Number(times[1]) + 1; // move up to the next downbeat;
    if (times[1] > 3) {
      times[1] = 0;
      times[0] = Number(times[0]) + 1;
    }
    if(shift){
      times[2] = 2; // shift one eighth note
    }
    t = times[0] + ":" + times[1] + ":" + times[2];
    return t; 
  }

}

function setup() {
  createCanvas(400, 80);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");

  let p_button_container = document.createElement("label");
  p_button_container.className = "toggle";
  // newBox.innerText = "Play";
  p_button_container.style = "position:absolute; left: 50px; top: 25px";
  playbutton = document.createElement('input');
  playbutton.type = "checkbox";
  let playspan = document.createElement('span');
  playspan.className = "playstop";
  p_button_container.appendChild(playbutton);
  p_button_container.appendChild(playspan);
  document.body.appendChild(p_button_container);

  let newPButton = makePlayButton(200, 25, document.body);
  newPButton.addEventListener('change', (event) => {
    if(event.target.checked){
      console.log("new pbutton checked");
    } else {
      console.log("new pbutton unchecked");
    }
  })

  playbutton.addEventListener('change', (event) => {
  if (event.target.checked) {
    console.log('Checked! Value:', event.target.value);
  } else {
    console.log('Unchecked!');
  }
});
  
  setTimeout(()=>{
    console.log("check!");
    // playbutton.checked = true;
    playbutton.click(); 
  }, 3000);
}

function makePlayButton(_x, _y, _elem){
  let p_button_container = document.createElement("label");
  p_button_container.className = "toggle";
  p_button_container.style = `position:absolute; left: ${_x}px; top: ${_y}px`;
  let button = document.createElement('input');
  button.type = "checkbox";
  let span = document.createElement('span');
  span.className = "playstop";
  p_button_container.appendChild(button);
  p_button_container.appendChild(span);
  _elem.appendChild(p_button_container);

  return button;
}

function draw() {
  background(220);
  if(playbutton.checked){
    background(100);
  }
}

let pdiv = document.getElementById("testDiv");
// pdiv.style = "position:relative";
//let player = new p5(testPlayer, pdiv);
//player.setObj(testSeq[0]);

for(let i = 0; i < testSeq.length; i++){
  let div = document.createElement("div");
  div.style = "position:relative; display:flex; padding:2px";
  let player = new p5(testPlayer, div);
  testPlayers.push(player);
  player.setObj(testSeq[i]);
  //player.setPartNum(i);
  //player.setSample("samples/" + data[i].fileName);
  pdiv.appendChild(div);
  for (const child of pdiv.children) {
    child.style.visibility = "visible";
  }
}

