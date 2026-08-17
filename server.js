
const express = require("express");

const app = express();

app.use(express.json());

let reports = [];

// GET - Get all fraud reports
app.get("/api/reports", (req, res) => {
    res.status(200).json(reports);
});

// GET - Get one fraud report
app.get("/api/reports/:id", (req, res) => {
    const id = Number(req.params.id);

    const report = reports.find((report) => report.id === id);

    if (!report) {
        return res.status(404).json({
            message: "Fraud report not found"
        });
    }

    res.status(200).json(report);
});

// POST - Create a fraud report
app.post("/api/reports", (req, res) => {
    const {
        reporterName,
        contact,
        incidentDate,
        transactionInfo,
        amount,
        incidentType,
        description,
        additionalInfo
    } = req.body;

    if (
        !reporterName ||
        !contact ||
        !incidentDate ||
        !transactionInfo ||
        !amount ||
        !incidentType ||
        !description
    ) {
        return res.status(400).json({
            message: "Please provide all required fields"
        });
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
        additionalInfo: additionalInfo || "",
        status: "Pending"
    };

    reports.push(newReport);

    res.status(201).json({
        message: "Fraud report created successfully",
        report: newReport
    });
});

// PUT - Update a fraud report
app.put("/api/reports/:id", (req, res) => {
    const id = Number(req.params.id);

    const reportIndex = reports.findIndex((report) => report.id === id);

    if (reportIndex === -1) {
        return res.status(404).json({
            message: "Fraud report not found"
        });
    }

    reports[reportIndex] = {
        ...reports[reportIndex],
        ...req.body,
        id: id
    };

    res.status(200).json({
        message: "Fraud report updated successfully",
        report: reports[reportIndex]
    });
});

// DELETE - Delete a fraud report
app.delete("/api/reports/:id", (req, res) => {
    const id = Number(req.params.id);

    const reportIndex = reports.findIndex((report) => report.id === id);

    if (reportIndex === -1) {
        return res.status(404).json({
            message: "Fraud report not found"
        });
    }

    const deletedReport = reports.splice(reportIndex, 1);

    res.status(200).json({
        message: "Fraud report deleted successfully",
        report: deletedReport[0]
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});