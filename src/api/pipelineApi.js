import { apiClient } from "./client";

export const submitPipeline = async (pipelineData) => {
    return apiClient({
        endpoint: "/pipelines/parse",
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: pipelineData,
    });
};