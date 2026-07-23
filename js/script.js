const skills = [
    {
        name: "HTML5",
        level: "Khá"
    },
    {
        name: "CSS3 / SCSS",
        level: "Khá"
    },
    {
        name: "JavaScript",
        level: "Khá"
    }
];

const skillNames = skills.map(skill => skill.name);

console.log(skillNames);

const goodSkills = skills.filter(skill => skill.level === "Khá");

console.log(goodSkills);

const skillsList = document.getElementById("skills-list");

skills.forEach(skill => {

    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
        <h3>${skill.name}</h3>
        <p>Mức độ: ${skill.level}</p>
    `;

    skillsList.appendChild(card);

});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const birthday = document.getElementById("birthday").value;
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (fullname.length < 3) {
            formMessage.textContent = "Họ và tên phải có ít nhất 3 ký tự.";
            formMessage.style.color = "red";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            formMessage.textContent = "Email không hợp lệ.";
            formMessage.style.color = "red";
            return;
        }

        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phone)) {
            formMessage.textContent = "Số điện thoại phải gồm đúng 10 chữ số.";
            formMessage.style.color = "red";
            return;
        }

        if (message.length < 10) {
            formMessage.textContent = "Nội dung phải có ít nhất 10 ký tự.";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent = "Gửi liên hệ thành công!";
        formMessage.style.color = "green";

        contactForm.reset();
    });
}

const loadSkills = async () => {

    const skillsList = document.getElementById("skills-list");
    const errorMessage = document.getElementById("error-message");

    try {

        const response = await fetch("js/data.json");

        if (!response.ok) {
            throw new Error("Không thể tải file dữ liệu.");
        }

        const skills = await response.json();

        if (!skillsList) return;

        skillsList.innerHTML = "";
        errorMessage.textContent = "";

        skills.forEach(skill => {

            const card = document.createElement("article");
            card.className = "card";

            card.innerHTML = `
                <h3>${skill.name}</h3>
                <p>Mức độ: ${skill.level}</p>
                <p>${skill.description}</p>
            `;

            skillsList.appendChild(card);
        });

    } catch (error) {
        console.error("Lỗi:", error);
        if (errorMessage) {
            errorMessage.textContent = "Không thể tải dữ liệu kỹ năng. Vui lòng thử lại sau.";
        }

    }

};
loadSkills();

const themeButton = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️ Light Mode";
}

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");
        themeButton.textContent = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "light");
        themeButton.textContent = "🌙 Dark Mode";

    }

});