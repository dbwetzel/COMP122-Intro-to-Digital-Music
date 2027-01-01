class SimplePlayButton{
  constructor(_p, _x, _y, _type, _pitch, _label){
    this.p = _p; // p5 instance
    this.x = _x;
    this.y = _y;
    this.w = 90; // width
    this.type = _type;
    this.pitch = _pitch;
    this.label = _label;
    this.col = this.p.color(this.p.random(200), this.p.random(200), this.p.random(200));
    this.playing = false;
    this.keyTrigger = 'a';
    this.button = this.p.createButton("");
    this.button.position(this.x - this.w/2, this.y - this.w/2);
    this.button.style("width:90px; height:90px; backgroundColor:transparent; border:none; outline:none")
  }
  
  display(){
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.rectMode(this.p.CENTER);
    this.p.fill(this.col);
    this.p.noStroke();
    this.p.rect(0, 0, this.w, this.w, 10);
    if(this.playing){
      this.p.fill(255, 255);
    } else {
      this.p.fill(255, 190);
    }
    this.p.ellipse(0, 0, 60);
    this.p.fill(this.col);
    this.p.textAlign(this.p.CENTER, this.p.CENTER);
    this.p.text(this.label, 0, 0);
    this.p.fill(255, 190);
    this.p.text(this.keyTrigger, 35, 35)
    this.p.pop();
  }
  
  click(_x, _y){
    let clicked = false;
    if(this.p.dist(this.x, this.y, _x, _y) < this.w/2){
      //console.log(this.label);
      clicked = true;
    }
    return clicked;
  }
  
  press(_key){
    let pressed = false;
    if(this.keyTrigger === _key){
      pressed = true;
    }
    return pressed;
  }
}

/**
 * deprecated play P5 button; 
 * replaced with CSS styled HTML button (.playstop) for mobile accessibility
 */
class PlayButton {
  constructor(_p, _x, _y){
    this.p = _p; // P5 object reference
    this.x = _x;
    this.y = _y;
    this.w = 50;
    this.col = this.p.color("#4caf50");
    this.playing = false;
    this.s = 0.8;
  }
  
  clicked(_x, _y) {
    if (this.p.dist(this.x, this.y, _x, _y) < (this.w * this.s) / 2) {
      return true;
    } else {
      return false;
    }
  }

  position(_x, _y) {
    this.x = _x;
    this.y = _y;
  }

  display(){
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.scale(this.s);
    this.p.fill("#fde4a9");
    this.p.stroke("#5d0024");
    this.p.strokeWeight(4);
    if(this.playing){
      this.p.rectMode(this.p.CENTER);
      this.p.rect(-this.w/4, 0, this.w/4, 40);     
      this.p.rect(this.w/4, 0, this.w/4, 40);    
      this.col = this.p.color("#4caff0");
    } else {

      this.p.ellipse(0, 0, this.w);
      //this.p.triangle(this.w/2, 0, -this.w/2, -this.w/2, -this.w/2, this.w/2);
      this.p.stroke(0, 150, 0);
      this.p.strokeJoin(this.p.ROUND);
      this.p.fill(this.col);
      this.p.beginShape();
      this.p.vertex((this.w/2 * 0.7), 0);
      let x = this.p.cos(this.p.PI - 1) * (this.w/2 * 0.75);
      let y = this.p.sin(this.p.PI - 1) * (this.w/2 * 0.75);
      this.p.vertex(x, y);
      x = this.p.cos(this.p.PI + 1) * this.w/2 * 0.75;
      y = this.p.sin(this.p.PI + 1) * this.w/2 * 0.75;
      this.p.vertex(x, y);
      this.p.endShape(this.p.CLOSE);
      this.p.textAlign(this.p.CENTER, this.p.CENTER);
      this.p.noStroke();
      this.p.fill(0, 150, 0);
      this.p.text("P", -2, 1);
      this.col = this.p.color("#4caf50");
    }
    this.p.pop();
  }
}

class PlayTimer {
  constructor(_p, _x, _y){
    this.p = _p;
    this.x = _x;
    this.y = _y;
    this.d = 48;
    this.col = this.p.color(190);
    this.playing = false;
    this.time = 0;
    this.elapsedTime = 0;
    this.startTime = 0;
  }

  start(time){
    this.time = time * 1000; // set the timer (convert seconds to msec)
    this.startTime = this.p.millis(); // get current clock time
    this.playing = true;
  }

  isFinished(){
    this.elapsedTime = this.p.millis() - this.startTime; //time now v time started
    if(this.elapsedTime > this.time){
      this.playing = false; // time's up!
      this.elapsedTime = 0; // reset to 0;
      this.startTime = 0;
      this.time = 0;
    }
    else this.playing = true;
  }

  display(){
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.scale(0.8);
    this.p.fill(this.col);
//    this.p.text(this.elapsedTime, 0, 0)
    let progress = this.elapsedTime / this.time * this.p.TWO_PI;
    this.p.stroke(100);
    this.p.ellipse(0, 0, this.d * 1.02);
    this.p.stroke(255);
    this.p.fill(120);
    this.p.arc(0, 0, this.d, this.d, 0, progress, this.p.PIE);
    this.p.pop();
  }
}

class OctaveButton {
  constructor(_p, _x, _y, _dir){
    this.p = _p;
    this.x = _x;
    this.y = _y;
    this.dir = _dir;
    this.w = 35;
    this.bgcol = this.p.color(190);
    this.acol = this.p.color(120);
    
  }

  display(o){
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.scale(0.8);
    this.label = "+8ve"
    this.colors = ["red", "orange", "yellow", "green", "blue", "purple", "indigo"];
    this.p.fill(this.bgcol);
    this.p.rectMode(this.p.CENTER);
    this.p.strokeWeight(5);
    this.p.rect(0, 0, this.w, this.w, this.w/4);
//    this.p.fill(this.acol);
    this.p.fill(this.colors[o+3]);
    this.p.strokeWeight(1);
    switch(this.dir){
      case "up" : 
      this.p.triangle(0, -this.w/4, -this.w/4, this.w/4, this.w/4, this.w/4);
      //this.p.rotate(0);
        this.label = "+8v"
        break;
      case "down" :
        //this.p.rotate(this.p.PI);
        this.p.triangle(0, this.w/4, -this.w/4, -this.w/4, this.w/4, -this.w/4);
        this.label = "-8v"
        break;
      default :
        this.p.rotate(0);
    }
    this.p.textAlign(this.p.CENTER, this.p.CENTER);
    this.p.textSize(12);
    this.p.fill(0)
    //this.p.text(this.label, 0, 0)
    this.p.pop();
  }
}

class LoopButton{
  constructor(_p, _x, _y){
    this.p = _p; //P5 instance context
    this.x = _x;
    this.y = _y;
    this.w = 35;
    this.bgcol = this.p.color(190);
    this.acol = this.p.color(100);

  }
  display(label, flag){
    if(flag){
      this.bgcol = this.p.color("#febc17");
      this.acol = this.p.color('#5d0024');
    }
    else{
      this.bgcol = this.p.color(190);
      this.acol = this.p.color(100);
    }
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.scale(0.8);
    this.p.fill(this.bgcol);
    this.p.rectMode(this.p.CENTER);
    this.p.strokeWeight(5);
    this.p.rect(0, 0, this.w, this.w, this.w/4);
    this.p.fill(this.acol);
    this.p.textAlign(this.p.CENTER, this.p.CENTER);
    this.p.textSize(16);
    this.p.text(label, 0, 0);
    this.p.pop();
  }
}

/**
 * graphic display for sequence player
 */
class PianoRoll {
  constructor(_p, _x, _y, _w, _h){
    this.p = _p;
    this.x = _x;
    this.y = _y;
    this.w = _w;
    this.h = _h;
    this.col = this.p.color("#4caf50");
    this.obj = {};
    this.cursor = 0; // start playhead cursor at 0
    this.playing = false;
    this.time = 1; // don't divide by 0!
    this.elapsedTime = 0;
    this.startTime = 0;
  }

  display(dur, seq, vel){
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.fill(210, 110); // pale grey, translucent
    this.p.rect(0, 0, this.w, this.h, 5); //bounding rectangle
    let d = Tone.Time(dur).toSeconds();
    let measure = Tone.Time("1m").toSeconds(); // calculate 1m for current tempo
    let sixteenth = Tone.Time("16n").toSeconds(); // calculate 1 16th note
    let window = this.w;
    let barline = this.w / 2; // width of measure marker in px
    let num_measures = 2; // show 2 measures by default

    if (d > measure){
      // scale to window 
      num_measures = Math.trunc(d/measure);
      if(d % measure > 0){
        num_measures++; // pad out to whole number of measures
      }
      window = d/measure * this.w / num_measures;
      barline = this.w / num_measures;

    } else {
      // fit sequence to grid
      window = d/measure * this.w;
      num_measures = 1;
      barline = this.w;
    }
//    this.p.fill(222, 255, 222, 110); // pale green, translucent
//rgba(254,188,23,255)
    this.p.fill('#ffe4a2'); // pale yellow
    this.p.rect(0, 0, window, this.h, 5); //note window
    for(let i = 0; i < num_measures; i++){
      //barlines
      this.p.textSize(8)
      this.p.noStroke();
      this.p.fill(100)
      this.p.text("m." + (i +1), i * barline + 2, 2)
      this.p.stroke(150);
      this.p.line(i * barline, 0, i * barline, this.h);
    }
    //draw notes
    let low = 56; // default low note for vertical scaling purposes
    let high = 80; // default high note
    if(Array.isArray(seq)){
      for(let i = 0; i < seq.length; i++){
        let pit = Tone.Frequency(seq[i].pitch).toMidi();
        if(pit < low){
          low = pit; // set new low
        } else if (pit > high){
          high = pit; // set new high pitch
        }
      }
    }
    let r = 160;
    let g = 20;
    let b = 79;
    let tr = 50 + (125 * vel); 
    this.p.fill(r, g, b, tr);// velocity could affect this
//    this.p.fill("#a0144faf");// velocity could affect this
    this.p.noStroke();
    if(Array.isArray(seq)){
      for(let i = 0; i < seq.length; i++){
        //this.p.fill(0);
        let pit = Tone.Frequency(seq[i].pitch).toMidi();
        let t = Tone.Time(seq[i].time).toSeconds();
//        let x = this.p.map(t, 0, d, 2, this.w -10);//horizontal scaling
        let x = this.p.map(t, 0, d, 2, window);//horizontal scaling
/** find lowest note and highest note in sequence first and use those values here */
        let y = this.p.map(pit, high, low, 5, this.h - 8);
//        let l = (Tone.Time(seq[i].dur).toSeconds()/d * this.w) * .9;
        let l = (Tone.Time(seq[i].dur).toSeconds()/d * window) * .9; // note length
//        this.p.rect(10 + i * 15, y, 10, 2);
        this.p.noStroke();
        this.p.rectMode(this.p.CORNER);
        this.p.rect(x, y, l, this.h/12);
        //this.p.text(pit, 10 + i * 25, 10);
        //this.p.text(t, 10 + i * 25, 30);
      }
    }
    // add playhead cursor
    if(this.playing){
        this.cursor = this.elapsedTime / this.time * window;
        this.p.stroke(255, 0, 0);
        this.p.line(this.cursor, 0, this.cursor, this.h)      
    }

    this.p.pop();
  }

  start(time){
    this.time = time * 1000; // set the timer (convert seconds to msec)
    this.startTime = this.p.millis(); // get current clock time
    this.playing = true;
  }

  stop(){
    this.playing = false; 
    this.elapsedTime = 0; // reset to 0;
    this.startTime = 0;
    this.time = 0;    
  }

  isFinished(){
    this.elapsedTime = this.p.millis() - this.startTime; //time now v time started
    if(this.elapsedTime > this.time){
      this.playing = false; // time's up!
      this.elapsedTime = 0; // reset to 0;
      this.startTime = 0;
      this.time = 0;
    }
    else this.playing = true;
    
  }

}

class mMatrixSelect {
  constructor(_p5, _x, _y) {
    this.p5 = _p5;
    this.x = _x;
    this.y = _y;
    this.w = 80;
    this.showing = "pitches";
  }
  click(_mX, _mY) {
    if (
      _mX > this.x &&
      _mX < this.x + this.w &&
      _mY > this.y &&
      _mY < this.y + this.w / 3
    ) {
      if (this.showing == "pitches") {
        this.showing = "rhythm";
      } else {
        this.showing = "pitches";
      }
      return true;
    } else {
      this.selected = false;
      return false;
    }
  }
  
  position(_x, _y){
    this.x = _x;
    this.y = _y;
  }

  display() {
    this.p5.push();
    this.p5.translate(this.x, this.y);
    this.p5.textSize(12);
    if (this.showing == "pitches") {
      this.p5.fill("gold");
      this.p5.rect(0, 0, this.w, this.w / 3);
      this.p5.fill("maroon");
      this.p5.noStroke();
      this.p5.textAlign(this.p5.LEFT, this.p5.TOP);
      this.p5.text("show rhythm", 5, 8);
    } else {
      this.p5.fill("maroon");
      this.p5.rect(0, 0, this.w, this.w / 3);
      this.p5.fill("gold");
      this.p5.noStroke();
      this.p5.textAlign(this.p5.LEFT, this.p5.TOP);
      this.p5.text("show pitches", 5, 8);
    }
    this.p5.pop();
  }
}

/**
 * node button for markov editor
 */
class mButton {
  constructor(_p, X, Y, _lbl) {
    this.p = _p; // P5 object reference
    this.x = X;
    this.y = Y;
    this.w = 100;
    this.tSize = 12;
    this.label = _lbl
    this.col = this.p.color(this.p.random(100), this.p.random(100), this.p.random(100));
    this.playing = false;
    this.node = null; // will be replaced on instantiation
    this.durSymbols = ["𝅝", "𝅗𝅥.", "𝅗𝅥", "𝅘𝅥.", "𝅘𝅥", "𝅘𝅥𝅮.", "𝅘𝅥𝅮", "𝅘𝅥𝅯.", "𝅘𝅥𝅯"];
    this.durNames = ["1n", "2n.", "2n", "4n.", "4n", "8n.", "8n", "16n.", "16n"];
    
    if(this.durNames.includes(_lbl)){
      // its a duration from the rhythm set!
      let i = this.durNames.indexOf(_lbl);
      this.label = this.durSymbols[i];
      this.tSize = 18;
    }
  }

  clicked(_mX, _mY) {
    if(this.p.dist(_mX, _mY, this.x, this.y) < this.w / 2){
      return true;
    } else return false;
  }
  
  display() {
    this.p.strokeWeight(1);
    this.p.stroke(0);
    let c = this.col;
    if (this.playing) {
      this.p.strokeWeight(5);
      this.p.stroke(255);
      this.p.fill(
        this.p.red(this.col) * 3,
        this.p.green(this.col) * 3,
        this.p.blue(this.col) * 3
      );
    } else {
      this.p.fill(this.col);
      this.p.strokeWeight(1);
    }
    this.p.ellipse(this.x, this.y, this.w);
    this.p.textAlign(this.p.CENTER, this.p.CENTER);
    this.p.textSize(this.tSize);
    this.p.strokeWeight(1);
    this.p.stroke(0);
    this.p.fill(255);
    if(this.durNames.includes(this.label)){
      this.p.text()
    }
    this.p.text(this.label, this.x, this.y);
  }
}

/**
 * vertical fader for markov player
 */
class mSlider {
  constructor(_p, X, Y) {
    this.p = _p;
    this.x = X;
    this.y = Y;
    this.val = 1; // slider value
    this.pos = 0;
    this.c = this.p.color("#acacac");
  }
  
  position(_x, _y){
    this.x = _x;
    this.y = _y;
  }

  clicked(_x, _y){
    let xDist = this.p.abs(_x - this.x);
    let yDist = _y - this.y;
    let flag = false;
    if(xDist < 10 && yDist < 50 && yDist > 0){
      this.c = "red";
      this.pos = yDist;
      this.val = this.p.map(this.pos, 0, 50, 1, 0);
      flag = true;
    } else {
      this.c = this.p.color("#acacac");
       flag = false;
    }
     return flag;
  }

  display() {
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.stroke(0);
    this.p.strokeWeight(5);
    this.p.line(0, -5, 0, 50);
    this.p.strokeWeight(1);
    this.p.noStroke();
    this.p.fill(0);
    this.p.textSize(12);
    this.p.textAlign(this.p.CENTER);
    //this.p.text("volume", 0, 20);
    this.p.fill(this.c); //fader color
    this.p.rectMode(this.p.CENTER);
    //this.pos = this.p.map(this.val, 0, 1, -50, 50)
    this.p.rect(0, this.pos, 20, 10);
   // this.p.text(this.val, -5, -10);
    this.p.pop();
  }

  move(_pos) {
    this.pos = _pos;
    this.val = this.p.map(this.pos, -50, 50, 0, 1);
  }
}

/**
 * mute button for markov player
 */
class mMuteButton {
  constructor(_p, _x, _y) {
    this.p = _p; // P5 object reference
    this.x = _x;
    this.y = _y;
    this.w = 50;
    this.col = this.p.color("#E1C9CF");
    this.muted = false;
    this.s = 0.4; // scale factor
  }

  clicked(_x, _y) {
    if (this.p.dist(this.x, this.y, _x, _y) < (this.w * this.s) / 2) {
      this.muted = !this.muted;
      return true;
    } else {
      return false;
    }
  }

  position(_x, _y) {
    this.x = _x;
    this.y = _y;
  }

  display() {
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.scale(this.s);
    this.p.fill(this.col);
    this.p.stroke("#5d0024");
    this.p.strokeWeight(4);
    this.p.ellipse(0, 0, this.w);
    this.p.textAlign(this.p.CENTER, this.p.CENTER);
    this.p.textSize(24);
    if (this.muted) {
      this.col = this.p.color("#BB6177");
      this.p.fill(50);
      this.p.strokeWeight(2);
      this.p.text("M", 0, 0);
    } else {
      this.col = this.p.color("#E1C9CF");
      this.p.fill(50);
      this.p.noStroke();
      this.p.text("m", 0, 0);
    }
    this.p.pop();
  }
}

class mTimer {
  constructor(_p, _time){
    this.p = _p;
    this.startTime = this.p.millis(); // find this when the clock starts
    this.elapsedTime = 0; // keep track of elapsed time
    this.time = _time; // incoming arg goes here
  }  
  start(_t) {
    this.time = _t;
    this.startTime = this.p.millis(); // get the current clock
  }
  
  isFinished() {
    //timer expired
    this.elapsedTime = this.p.millis() - this.startTime;
    if (this.elapsedTime > this.time) {
      return true; // time's up!
    } else {
      return false; // time's not up yet
    }
  }
}

class PlusButton {
  constructor(_p, _x, _y) {
    this.p = _p; // p5 instance
    this.x = _x;
    this.y = _y;
    this.r = 0; // rotation
    this.d = 30; // diameter
  }

  display() {
    //looks like a big plus sign
    //rotates into an X when clicked
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.rotate(this.r);
    this.p.strokeWeight(5);
    this.p.line(-this.d / 2, 0, this.d / 2, 0);
    this.p.line(0, -this.d / 2, 0, this.d / 2);
    this.p.pop();
  }
  click() {
    if (this.r > 0) {
      this.r = 0;
    } else {
      this.r = p.PI / 4;
    }
  }
}

class beatCell {
  /** 
  individual cell in a beat pattern interface
  */
  constructor(_p, _x, _y, _w) {
    this.p = _p; // p5 instance
    this.x = _x;
    this.y = _y;
    this.w = _w; // width (default)
    this.h = 20; // height
    this.plays = false; // cell plays a note (default false)
    this.on = false; // is this cell the focus on this 16th note?
    this.accented = false;
  }

  clicked(_x, _y) {
    if (
      _x > this.x &&
      _x < this.x + this.w &&
      _y > this.y &&
      _y < this.y + this.h
    ) {
      return true;
    } else {
      return false;
    }
  }

  display() {
    if (this.on) {
      if (this.plays) {
        this.p.fill(this.p.color("#4caf50")); // active player, green
      } else {
        this.p.fill(150); // non-player, active (gray)
      }
    } else {
      // not on
      if (this.plays) this.p.fill(this.p.color("#ba64e8"));
      // non-active player, purple
      else this.p.fill(255); //non-player, not active (white)
    }
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.rect(0, 0, this.w, this.h, 2);
    this.p.fill(0);
    //this.p.text(Math.trunc(this.w), 0, 0);
    if (this.plays && this.accented) {
      this.p.stroke(200);
      this.p.textAlign(this.p.CENTER, this.p.CENTER);
      this.p.text(">", this.w / 2, this.h / 2);
    }
    this.p.pop();
  }
}

class beatMuteButton {
  constructor(_p, _x, _y) {
    this.p = _p; // P5 object reference
    this.x = _x;
    this.y = _y;
    this.w = 50;
    this.col = this.p.color("#E1C9CF");
    this.muted = false;
    this.s = 0.4; // scale factor
  }

  clicked(_x, _y) {
    if (this.p.dist(this.x, this.y, _x, _y) < (this.w * this.s) / 2) {
      this.muted = !this.muted;
      return true;
    } else {
      return false;
    }
  }

  setMute(_state){
    this.muted = _state;
  }
  
  position(_x, _y) {
    this.x = _x;
    this.y = _y;
  }

  display() {
    this.p.push();
    this.p.translate(this.x, this.y);
    this.p.scale(this.s);
    this.p.fill(this.col);
    this.p.stroke("#5d0024");
    this.p.strokeWeight(4);
    this.p.ellipse(0, 0, this.w);
    this.p.textAlign(this.p.CENTER, this.p.CENTER);
    this.p.textSize(24);
    if (this.muted) {
      this.col = this.p.color("#BB6177");
      this.p.fill(50);
      this.p.strokeWeight(2);
      this.p.text("M", 0, 0);
    } else {
      this.col = this.p.color("#E1C9CF");
      this.p.fill(50);
      this.p.noStroke();
      this.p.text("m", 0, 0);
    }
    this.p.pop();
  }
}