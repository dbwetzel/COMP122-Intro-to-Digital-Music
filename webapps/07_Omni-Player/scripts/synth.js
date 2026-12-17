
var synthLibrary = [] // store the complete JSON file as a library

const fileSelect = document.getElementById("upload");
const fileElem = document.getElementById("fileElem");

fileSelect.addEventListener(
    "click",
    (e) => {
      if (fileElem) {
        fileElem.click();
      }
    },
    false,
);

fileElem.addEventListener("change", handleFiles, false);

function handleFiles() {
    const file = this.files[0]
    console.log("loading file: " + file.name + " file type: " + file.type);
  
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        let obj = JSON.parse(e.target.result); // if JSON is valid, make an object
        if (checkObject(obj)){
            console.log("checks out OK");
            // replace the current library
            synthLibrary = obj;
            //updateJSON();
            // clear the menu
            // patchMenu.remove(i)
            let length = patchMenu.options.length;
            for(let i = length-1; i > 0; i--){
                patchMenu.remove(i);
            }
            for(let i = 0; i < obj.length; i++){
                if(obj[i].hasOwnProperty("name")){
                    // add patch names to menu
                    let opt = document.createElement("option");
                    opt.value = i;
                    opt.text = obj[i].name;
                    patchMenu.add(opt);
                }
            }
        } // make sure it's a valid library
        return obj;
      }
      catch (error) {
        let e = 'error - invalid JSON file ${file.name}<br /> copy and paste your JSON to <a href = "https://jsonlint.com/" target="_blank">jsonlint.com</a>';
        console.log(e);
        return;
      }
    };
    reader.readAsText(file);
  }

function checkObject(obj){
    // is this a valid synth library?
    let flag = false
    if(Array.isArray(obj) && obj.length > 0){
        // library should be an array
        for(let i = 0; i < obj.length; i++){
            if(obj[i].hasOwnProperty("settings")){
                if(obj[i].settings.hasOwnProperty("oscillator") &&
            obj[i].settings.hasOwnProperty("envelope")){
                    flag = true;
                }
            }
        }
        // console.log(obj);
    } 
    return flag; 
}

// Load the JSON library:
const jsonUrl = "JSON/synths.json"; // look for the synth library
getJsonFromUrl(jsonUrl)
  .then(data => {
    if (data) {
      console.log("JSON data:", data);
      // You can now work with the 'data' object
      // sketch.loadLibrary(data);
    } else {
      console.log("No file " + jsonUrl);
    }
  });


