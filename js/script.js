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

const renderSkills = () => {
    const skillsList = document.getElementById("skills-list");

    if (!skillsList) return;

    skills.forEach(skill => {
        const card = document.createElement("article");
        card.className = "card";

        card.innerHTML = `
            <h3>${skill.name}</h3>
            <p>Mức độ: ${skill.level}</p>
        `;

        skillsList.appendChild(card);
    });
};

renderSkills();