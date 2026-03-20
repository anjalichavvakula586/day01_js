function switchoff(){
    document.getElementById("bulbImage").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
    document.getElementById("catImage").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
    document.getElementById("switch-status").textContent="switched off";
    document.getElementById("switchonn").style.backgroundColor="#22c55e";
    document.getElementById("switchoff").style.backgroundColor="#cbd2d9";
}
function switchonn(){
    document.getElementById("bulbImage").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
    document.getElementById("catImage").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
    document.getElementById("switch-status").textContent="switched on";
    document.getElementById("switchoff").style.backgroundColor="red";
    document.getElementById("switchonn").style.backgroundColor="#cbd2d9";
}
