import API from "./api";

// Get Dashboard Report
export const getReports = async () => {

    const response = await API.get(
        "/reports"
    );

    return response.data;

};

// Get Monthly Report
export const getMonthlyReport = async () => {

    const response = await API.get(
        "/reports/monthly"
    );

    return response.data;

};

// Get Yearly Report
export const getYearlyReport = async () => {

    const response = await API.get(
        "/reports/yearly"
    );

    return response.data;

};

// Download Report PDF
export const downloadReport = async () => {

    const response = await API.get(
        "/reports/download",
        {
            responseType: "blob"
        }
    );

    return response;

};