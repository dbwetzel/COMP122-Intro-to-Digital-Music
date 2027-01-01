var newBox, playbutton;
const seqPlayers = [];
const mPlayers = [];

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

const testGraphs = [
  {
    "name": "bass",
    "pitchSet": {
      "state": "C3",
      "matrix": {
        "C3": [
          "C3",
          "E3",
          "G3",
          "E3"
        ],
        "B2": [
          "C3",
          "B2",
          "C3"
        ],
        "E3": [
          "E3",
          "C3",
          "B2",
          "F3",
          "G3"
        ],
        "F3": [
          "F3",
          "F3",
          "G3",
          "E3",
          "C3"
        ],
        "G3": [
          "G3",
          "G3",
          "B2",
          "C3"
        ]
      }
    },
    "rhythmSet": {
      "state": "4n",
      "matrix": {
        "4n": [
          "4n",
          "4n",
          "8n",
          "8n",
          "8n."
        ],
        "8n": [
          "8n",
          "8n",
          "8n.",
          "8n.",
          "8n.",
          "4n"
        ],
        "8n.": [
          "8n",
          "16n",
          "16n",
          "16n",
          "8n.",
          "8n.",
          "8n.",
          "8n.",
          "8n."
        ],
        "16n": [
          "16n",
          "16n",
          "16n",
          "16n",
          "8n.",
          "4n",
          "4n",
          "16n"
        ]
      }
    },
    "number": 0
  },
  {
    "name": "twinkle, twinkle",
    "pitchSet": {
      "state": "C4",
      "matrix": {
        "C4": [
          "C4",
          "G4"
        ],
        "G4": [
          "G4",
          "A4",
          "F4"
        ],
        "A4": [
          "A4",
          "G4"
        ],
        "F4": [
          "F4",
          "E4"
        ],
        "E4": [
          "E4",
          "D4"
        ],
        "D4": [
          "D4",
          "C4"
        ]
      }
    },
    "rhythmSet": {
      "state": "4n",
      "matrix": {
        "4n": [
          "4n",
          "4n",
          "1n",
          "2n",
          "4n."
        ],
        "8n": [
          "8n",
          "8n.",
          "16n",
          "4n"
        ],
        "8n.": [
          "8n.",
          "8n.",
          "8n.",
          "16n",
          "16n",
          "8n"
        ],
        "16n": [
          "16n",
          "16n",
          "16n",
          "16n",
          "16n",
          "8n",
          "8n.",
          "4n"
        ],
        "2n": [
          "2n",
          "4n",
          "4n.",
          "8n",
          "1n",
          "4n"
        ],
        "1n": [
          "2n"
        ],
        "4n.": [
          "4n.",
          "8n",
          "8n",
          "8n"
        ]
      }
    },
    "number": 1
  },
  {
    "name": "descant",
    "pitchSet": {
      "state": "C4",
      "matrix": {
        "C4": [
          "C4",
          "C5",
          "D5"
        ],
        "C5": [
          "C4",
          "C5",
          "C5",
          "D5",
          "D5",
          "D5",
          "E5",
          "D5",
          "F5"
        ],
        "D5": [
          "D5",
          "F5",
          "C5",
          "B4",
          "F5",
          "E5"
        ],
        "B4": [
          "B4",
          "C5",
          "C5"
        ],
        "F5": [
          "F5",
          "D5",
          "C5",
          "E5"
        ],
        "E5": [
          "E5",
          "D5",
          "C5",
          "B4"
        ]
      }
    },
    "rhythmSet": {
      "state": "4n",
      "matrix": {
        "4n": [
          "4n",
          "4n.",
          "2n",
          "8n"
        ],
        "4n.": [
          "4n.",
          "4n.",
          "8n",
          "8n"
        ],
        "2n": [
          "2n",
          "2n",
          "8n",
          "4n.",
          "4n",
          "1n"
        ],
        "8n": [
          "8n",
          "4n.",
          "4n.",
          "2n",
          "4n"
        ],
        "1n": [
          "1n",
          "2n",
          "4n"
        ]
      }
    },
    "number": 2
  },
  {
    "name": "rising star",
    "pitchSet": {
      "state": "C4",
      "matrix": {
        "C4": [
          "C4",
          "D4"
        ],
        "D4": [
          "D4",
          "E4"
        ],
        "E4": [
          "E4",
          "F4"
        ],
        "F4": [
          "F4",
          "G4"
        ],
        "G4": [
          "G4",
          "A4",
          "C4"
        ],
        "A4": [
          "A4",
          "G4"
        ]
      }
    },
    "rhythmSet": {
      "state": "4n",
      "matrix": {
        "4n": [
          "4n",
          "2n",
          "4n.",
          "8n"
        ],
        "2n": [
          "2n",
          "4n.",
          "8n",
          "4n"
        ],
        "4n.": [
          "4n.",
          "4n.",
          "4n.",
          "8n",
          "16n",
          "8n.",
          "8n.",
          "8n"
        ],
        "8n": [
          "8n",
          "8n",
          "16n",
          "8n.",
          "8n."
        ],
        "8n.": [
          "8n.",
          "8n.",
          "8n.",
          "16n"
        ],
        "16n": [
          "16n",
          "16n",
          "16n",
          "16n",
          "16n",
          "16n",
          "8n",
          "4n"
        ]
      }
    },
    "number": 3
  }
]

let seqdiv = document.getElementById("seqDiv");

for(let i = 0; i < testSeq.length; i++){
  let div = document.createElement("div");
  div.style = "position:relative; display:flex; padding:2px";
  let player = new p5(seqPlayer, div);
  seqPlayers.push(player);
  player.setObj(testSeq[i]);
  //player.setPartNum(i);
  //player.setSample("samples/" + data[i].fileName);
  seqdiv.appendChild(div);
  for (const child of seqdiv.children) {
    child.style.visibility = "visible";
  }
}

let markovdiv = document.getElementById("markovDiv");

for(let i = 0; i < testGraphs.length; i++){
  let div = document.createElement("div");
  div.style = "position:relative; display:flex; padding:2px";
  let player = new p5(mPlayer, div);
  mPlayers.push(player);
  player.setGraph(testGraphs[i]);
  //player.setPartNum(i);
  //player.setSample("samples/" + data[i].fileName);
  markovdiv.appendChild(div);
  for (const child of markovdiv.children) {
    child.style.visibility = "visible";
  }
}

