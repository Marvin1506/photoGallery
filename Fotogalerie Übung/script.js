let images = ['img/Bild1.jpg', 'img/Bild2.jpg', 'img/Bild3.jpg', 'img/Bild4.jpg', 'img/Bild5.jpg'];

function load() {
    let content = document.getElementById('First-Container');
    content.innerHTML = '';

    for (let i = 0; i < images.length; i++) {
        const image = images[i]; // src= ist dafür verantwortlich dass das Array weiß das ich Bilder einfüge.

        content.innerHTML += `
        <div>
            <div id="show-image-container">
                <img id="showImage" onclick="showImage(${i})" class="picture-size" src="${image}">
            </div>
        </div>
        `; // showImage(${i}) ${i} sind Variablen die den Entsprechenden Wert erkennen und so das entsprechende Bild bei onclick ausgewählt wird.
    }
}

function showImage(i) {
    let content = document.getElementById('show-image-container');
    const image = images;
    
        content.innerHTML += `
        <div id="big-image-container" class="big-image-container">
            <img onclick="lastImage(${i})" class="arrow-left" id="arrow-left" src="img/Pfeil-Links.png">
            <button class="close-galery-button" onclick="closeImage()">Zurück zur Galerie</button>
            <img onclick="nextImage(${i})" class="arrow-right" id="arrow-right" src="img/Pfeil-Rechts.png">
            <img id="big-image" class="big-image" src="${image[i]}">
        </div>`;
}

function nextImage(i) {
    let content = document.getElementById('big-image-container');
    content.innerHTML = "";
    if (i < images.length - 1) { 

        i++;

        content.innerHTML += `
        <div id="big-image-container" class="big-image-container">
            <img onclick="lastImage(${i})" class="arrow-left" id="arrow-left" src="img/Pfeil-Links.png">
            <button class="close-galery-button" onclick="closeImage()">Zurück zur Galerie</button>
            <img onclick="nextImage(${i})" class="arrow-right" id="arrow-right" src="img/Pfeil-Rechts.png">
            <img id="big-image" class="big-image" src="${images[i]}">
        </div>`;
    }

    else {
        i = 0;
    
        content.innerHTML += `
        <div id="big-image-container" class="big-image-container">
            <img onclick="lastImage(${i})" class="arrow-left" id="arrow-left" src="img/Pfeil-Links.png">
            <button class="close-galery-button" onclick="closeImage()">Zurück zur Galerie</button>
            <img onclick="nextImage(${i})" class="arrow-right" id="arrow-right" src="img/Pfeil-Rechts.png">
            <img id="big-image" class="big-image" src="${images[i]}">
        </div>`;

    }
}
function lastImage(i) {
    let content = document.getElementById('big-image-container');
    content.innerHTML = "";
    if(i > 0) {

        i--;

        content.innerHTML += `
        <div id="big-image-container" class="big-image-container">
            <img onclick="lastImage(${i})" class="arrow-left" id="arrow-left" src="img/Pfeil-Links.png">
            <button class="close-galery-button" onclick="closeImage()">Zurück zur Galerie</button>
            <img onclick="nextImage(${i})" class="arrow-right" id="arrow-right" src="img/Pfeil-Rechts.png">
            <img id="big-image" class="big-image" src="${images[i]}">
        </div>`;
    }

    else {
        i = 4;

        content.innerHTML += `
        <div id="big-image-container" class="big-image-container">
            <img onclick="lastImage(${i})" class="arrow-left" id="arrow-left" src="img/Pfeil-Links.png">
            <button id="close-galery-button" class="close-galery-button" onclick="closeImage()">Zurück zur Galerie</button>
            <img onclick="nextImage(${i})" class="arrow-right" id="arrow-right" src="img/Pfeil-Rechts.png">
            <img id="big-image" class="big-image" src="${images[i]}">
        </div>`;

    }



}

function closeImage() {
let content = document.getElementById('big-image-container');
content.remove();
document.getElementById('First-Container').classList.remove("hide-background");
}

