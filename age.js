document.getElementById("today").valueAsDate = new Date();
document.getElementById("dob").max = new Date().toISOString().split("T")[0];

function validateDOB(dob, today) {
    if (!dob) return "Please select Date of Birth";
    if (dob > today) return "Date of Birth cannot be future date";
    if (dob.toDateString() === today.toDateString())
        return "Date of Birth cannot be today";
    return "";
}

function timeToNextBirthday(birthDate, today) {
    let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < today)
        nextBirthday.setFullYear(today.getFullYear() + 1);

    let months = (nextBirthday.getFullYear() - today.getFullYear()) * 12 +
                 (nextBirthday.getMonth() - today.getMonth());

    let temp = new Date(today);
    temp.setMonth(today.getMonth() + months);

    let days = Math.floor((nextBirthday - temp) / (1000 * 60 * 60 * 24));

    if (days < 0) {
        months--;
        days += new Date(nextBirthday.getFullYear(), nextBirthday.getMonth(), 0).getDate();
    }

    return `${months} Months ${days} Days`;
}

function nexFiveBirthdays(birthDate, today) {
    let dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let birthYear = birthDate.getFullYear();

    let table = `
    <table border="1">
        <tr>
            <th>#</th>
            <th>Date</th>
            <th>Day</th>
            <th>Age</th>
        </tr>
    `;

    for (let i = 1; i <= 5; i++) {
        let year = today.getFullYear() + i;
        let bday = new Date(year, birthDate.getMonth(), birthDate.getDate());

        table += `
        <tr>
            <td>${i}</td>
            <td>${bday.toDateString()}</td>
            <td>${dayNames[bday.getDay()]}</td>
            <td>${year - birthYear}</td>
        </tr>`;
    }

    table += `</table>`;
    return table;
}

function calculateAge() {
    let dobValue = document.getElementById("dob").value;
    let todayValue = document.getElementById("today").value;

    let birthDate = new Date(dobValue);
    let today = new Date(todayValue);

    let error = validateDOB(birthDate, today);
    if (error) {
        document.getElementById("result").innerHTML = error;
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    let totalMonths = years * 12 + months;
    let totalDays = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));

    let nextTime = timeToNextBirthday(birthDate, today);
    let table = nexFiveBirthdays(birthDate, today);

    document.getElementById("result").innerHTML = `
        <span class="highlight">Age:</span> ${years} Years ${months} Months ${days} Days <br>
        <span class="highlight">Total Months:</span> ${totalMonths} <br>
        <span class="highlight">Total Days:</span> ${totalDays} <br>
        <span class="highlight">Next Birthday In:</span> ${nextTime}
        <h3>🎂 Next 5 Birthdays</h3>
        ${table}
    `;
}

function resetForm() {
    document.getElementById("dob").value = "";
    document.getElementById("today").valueAsDate = new Date();
    document.getElementById("result").innerHTML = "";
}
