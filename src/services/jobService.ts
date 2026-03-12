import apiClient from "./apiClient"
import { Job } from "@/types/job"

export const getJobs = async (): Promise<Job[]> => {
  const response = await apiClient.get("/jobs")
  return response.data
}

export const getJobById = async (id: number): Promise<Job> => {
  const response = await apiClient.get(`/jobs/${id}`)
  return response.data
}

export const applyJob = async (jobId: number) => {
  const response = await apiClient.post("/apply-job", {
    jobId
  })

  return response.data
}