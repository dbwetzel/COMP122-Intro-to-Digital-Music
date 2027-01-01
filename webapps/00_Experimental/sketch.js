var newBox, playbutton;
const seqPlayers = [];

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

let pdiv = document.getElementById("testDiv");

for(let i = 0; i < testSeq.length; i++){
  let div = document.createElement("div");
  div.style = "position:relative; display:flex; padding:2px";
  let player = new p5(seqPlayer, div);
  seqPlayers.push(player);
  player.setObj(testSeq[i]);
  //player.setPartNum(i);
  //player.setSample("samples/" + data[i].fileName);
  pdiv.appendChild(div);
  for (const child of pdiv.children) {
    child.style.visibility = "visible";
  }
}

