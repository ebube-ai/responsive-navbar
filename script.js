var navBar = document.querySelector("header nav.navbar");
document.querySelector("#menu").onclick = () => {
    navBar.classList.add("active")
}

document.querySelector("#close").onclick=()=>{
    navBar.classList.remove("active")
}