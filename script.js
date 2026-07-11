document.addEventListener("DOMContentLoaded", function () {

    // Typing Animation
    const text = [
        "Aspiring Cybersecurity Analyst",
        "Python Security Automation",
        "SOC Analyst",
        "Penetration Tester"
    ];

    let i = 0;
    let j = 0;
    let current = "";
    let isDeleting = false;

    const typing = document.querySelector(".typing");

    function type() {

        current = text[i];

        if (!isDeleting) {
            typing.textContent = current.substring(0, j++);
        } else {
            typing.textContent = current.substring(0, j--);
        }

        let speed = isDeleting ? 60 : 120;

        if (!isDeleting && j === current.length + 1) {
            speed = 1500;
            isDeleting = true;
        }

        if (isDeleting && j === 0) {
            isDeleting = false;
            i = (i + 1) % text.length;
        }

        setTimeout(type, speed);
    }

    type();

    // Smooth Scroll
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute("href"))
                .scrollIntoView({
                    behavior: "smooth"
                });
        });
    });

});