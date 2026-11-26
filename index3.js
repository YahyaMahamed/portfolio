let light_dark = document.getElementById("light-dark");

light_dark.addEventListener('click', function () {

    document.body.classList.toggle("light")
    document.getElementById("navbar").classList.toggle("lightnavbar")
    document.getElementById("projects").classList.toggle("lightallme")
    document.getElementById("skills").classList.toggle("lightallme")
    document.getElementById("goals").classList.toggle("lightallme")
    document.getElementById("interests").classList.toggle("lightallme")
    document.getElementById("addmore").classList.toggle("lightallme")
    document.getElementById("form").classList.toggle("lightallme")
    document.getElementById("name").classList.toggle("lightname")
    document.getElementById("aboutme").classList.toggle("lightname")

}
);