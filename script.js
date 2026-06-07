function addSubject() {

    let subject =
        document.getElementById("subject").value;

    let total =
        parseInt(document.getElementById("totalChapters").value);

    let completed =
        parseInt(document.getElementById("completedChapters").value);

    let studyHours =
        parseInt(document.getElementById("studyHours").value);

    let examDate =
        document.getElementById("examDate").value;

    if (
        subject === "" ||
        isNaN(total) ||
        isNaN(completed) ||
        isNaN(studyHours) ||
        examDate === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let today = new Date();

    let exam = new Date(examDate);

    let difference =
        exam - today;

    let daysLeft =
        Math.ceil(
            difference /
            (1000 * 60 * 60 * 24)
        );

    if (daysLeft <= 0) {
        alert("Exam date must be in future");
        return;
    }

    let preparation =
        Math.round(
            (completed / total) * 100
        );

    let remaining =
        total - completed;

    let chaptersPerDay =
        (remaining / daysLeft).toFixed(2);

    let risk;
    let colorClass;
    let grade;

    if(preparation >= 90)
    {
        risk="LOW RISK ✅";
        colorClass="low";
        grade="A";
    }
    else if(preparation >= 75)
    {
        risk="LOW RISK ✅";
        colorClass="low";
        grade="B";
    }
    else if(preparation >= 60)
    {
        risk="MEDIUM RISK ⚠️";
        colorClass="medium";
        grade="C";
    }
    else
    {
        risk="HIGH RISK ❌";
        colorClass="high";
        grade="D";
    }

    let card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `

    <h2>${subject}</h2>

    <div class="info">
    📖 Total Chapters: ${total}
    </div>

    <div class="info">
    ✅ Completed Chapters: ${completed}
    </div>

    <div class="info">
    ⏳ Days Left: ${daysLeft}
    </div>

    <div class="info">
    📚 Remaining Chapters: ${remaining}
    </div>

    <div class="info">
    🎯 Chapters Per Day Needed:
    ${chaptersPerDay}
    </div>

    <div class="info">
    🕒 Study Hours Per Day:
    ${studyHours}
    </div>

    <div class="info">
    🚨 ${risk}
    </div>

    <div class="info">
    🏆 Predicted Grade: ${grade}
    </div>

    <div class="progress-container">
        <div class="progress-bar ${colorClass}"
        style="width:${preparation}%">
        ${preparation}%
        </div>
    </div>

    <button class="delete-btn">
    Delete Subject
    </button>
    `;

    card
        .querySelector(".delete-btn")
        .addEventListener("click", function () {
            card.remove();
        });

    document
        .getElementById("cards")
        .appendChild(card);

    document.getElementById("subject").value = "";
    document.getElementById("totalChapters").value = "";
    document.getElementById("completedChapters").value = "";
    document.getElementById("studyHours").value = "";
    document.getElementById("examDate").value = "";
}

document
.getElementById("darkBtn")
.addEventListener("click", function(){

    document.body.classList.toggle("dark");

});