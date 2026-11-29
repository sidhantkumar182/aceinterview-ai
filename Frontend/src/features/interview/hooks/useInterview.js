
import {
    generateInterviewReport,
    generateResumePdf,
    getAllInterviewReports,
    getInterviewReportById
} from "../services/interview.api";

import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { InterviewContext } from "../interview.context";

export const useInterview = () => {

    const context = useContext(InterviewContext);
    const { interviewId } = useParams();

    const [downloadingResume, setDownloadingResume] = useState(false);

    // Separate loading states
    const [generatingReport, setGeneratingReport] = useState(false);
    const [fetchingReport, setFetchingReport] = useState(false);

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const {
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports
    } = context;

    // Generate interview report
    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setGeneratingReport(true);

        try {
            const response = await generateInterviewReport({
                jobDescription,
                selfDescription,
                resumeFile
            });

            setReport(response.interviewReport);

            return response.interviewReport;

        } catch (error) {
            console.error("Generate report error:", error);
            throw error;

        } finally {
            setGeneratingReport(false);
        }
    };

    // Get individual interview report
    const getReportById = async (interviewId) => {
        setFetchingReport(true);
        let response = null;

        try {
            response = await getInterviewReportById(interviewId);
            setReport(response.interviewReport);

            return response.interviewReport;

        } catch (error) {
            console.error("Get report error:", error);
            throw error;

        } finally {
            setFetchingReport(false);
        }
    };

    // Get all interview reports
    const getReports = async () => {
        setLoading(true);

        try {
            const response = await getAllInterviewReports();
            setReports(response.interviewReports);

            return response.interviewReports;

        } catch (error) {
            console.error("Get reports error:", error);
            throw error;

        } finally {
            setLoading(false);
        }
    };

    // Download generated resume PDF
    const getResumePdf = async (interviewReportId) => {
        setDownloadingResume(true);

        try {
            const response = await generateResumePdf({ interviewReportId });

            const url = window.URL.createObjectURL(
                new Blob([response], { type: "application/pdf" })
            );

            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `resume_${interviewReportId}.pdf`);

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);

        } catch (error) {
            console.error("Resume download error:", error);
            alert("Unable to download resume. Please try again.");

        } finally {
            setDownloadingResume(false);
        }
    };

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId).catch(() => {});
        } else {
            getReports().catch(() => {});
        }
    }, [interviewId]);

    return {
        loading,
        generatingReport,
        fetchingReport,
        downloadingResume,
        report,
        reports,
        generateReport,
        getReportById,
        getReports,
        getResumePdf
    };
};
