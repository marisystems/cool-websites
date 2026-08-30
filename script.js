let websiteGrid = document.querySelector(".grid-websites");
let soundToggle = document.querySelector(".sound-toggle");
let clickSound = document.querySelector(".click-sound");
let cardState;

function getWebsitesFromFile(filePath) {
    let linksArr = []

    fetch(filePath)
    .then(res => res.text())
    .then(data => {
        
        let textArray = data.split("\n")

        for (let i = 0; i < textArray.length; i += 3) {
            let title = textArray[i+1].split(/[\[\]]/);
            let desc = textArray[i+2].replace("-", '')

            let titleName = title[1];
            let titleLink = title[2].replace(/\(|\)/g, '');
            linksArr.push({titleName, titleLink, desc})
        }

        linksArr.forEach( (entry) => {
            // console.log(entry.titleName)
            createWebsiteEntry(entry.titleName, entry.titleLink, entry.desc);
        })        
    })
}

function createWebsiteEntry(webTitle, webLink, webDesc) {

    let test = document.createElement("div");
    test.classList.add("hover")

    let link = document.createElement("a");
    link.classList.add("card");
    link.classList.add("noise")
    link.setAttribute("target", "_blank")
    link.setAttribute("rel", "noopener");
    link.href = webLink

    let title = document.createElement("p");
    title.classList.add("website-title");
    title.textContent = webTitle;

    let desc = document.createElement("p");
    desc.classList.add("website-desc");
    desc.textContent = webDesc

    link.appendChild(title);
    link.appendChild(desc);
    test.appendChild(link);
    websiteGrid.appendChild(test);
}


getWebsitesFromFile("./websites.txt");


soundToggle.addEventListener("click", () => {
    toggleSound();
})
