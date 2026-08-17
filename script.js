
const fraudForm = document.getElementById("fraudForm");
const reportsList = document.getElementById("reportsList");
const searchInput = document.getElementById("searchInput");

// Temporary data for now
let reports = [];

fraudForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const reporterName = document.getElementById("reporterName").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const incidentDate = document.getElementById("incidentDate").value;
    const transactionInfo = document.getElementById("transactionInfo").value.trim();
    const amount = document.getElementById("amount").value;
    const incidentType = document.getElementById("incidentType").value;
    const description = document.getElementById("description").value.trim();
    const additionalInfo = document.getElementById("additionalInfo").value.trim();

    // Basic validation
    if (
        !reporterName ||
        !contact ||
        !incidentDate ||
        !transactionInfo ||
        !amount ||
        !incidentType ||
        !description
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    const newReport = {
        id: Date.now(),
        reporterName,
        contact,
        incidentDate,
        transactionInfo,
        amount,
        incidentType,
        description,
        additionalInfo,
        status: "Pending"
    };

    reports.push(newReport);

    displayReports(reports);

    fraudForm.reset();

    alert("Fraud report submitted successfully!");
});

// Display reports dynamically
function displayReports(data) {
    reportsList.innerHTML = "";

    if (data.length === 0) {
        reportsList.innerHTML = "<p>No fraud reports found.</p>";
        return;
    }

    data.forEach(function (report) {
        const card = document.createElement("div");
        card.className = "report-card";

        card.innerHTML = `
            <h3>${report.incidentType}</h3>
            <p><strong>Reporter:</strong> ${report.reporterName}</p>
            <p><strong>Date:</strong> ${report.incidentDate}</p>
            <p><strong>Amount:</strong> ₹${report.amount}</p>
            <p><strong>Description:</strong> ${report.description}</p>
            <span class="status">${report.status}</span>
        `;

        reportsList.appendChild(card);
    });
}

// Search reports
searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase();

    const filteredReports = reports.filter(function (report) {
        return (
            report.reporterName.toLowerCase().includes(searchText) ||
            report.incidentType.toLowerCase().includes(searchText) ||
            report.description.toLowerCase().includes(searchText)
        );
    });

    displayReports(filteredReports);
});