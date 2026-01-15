import axiosInstance from "./axiosInstance";

// 🔹 Register User
export const saveAppointment = (data) => {
  return axiosInstance.post("/appoint/createAppoint", data);
};

export const getAppointmentByUser = (data) => {
  return axiosInstance.get("/appoint/getAppointmentByUser", data);
};

export const showAppointmentsOfDoctor = (data) => {
  return axiosInstance.get("/appoint/showAppointmentsOfDoctor", data);
};

export const updateAppointment = (appID ,data) => {
  return axiosInstance.put(`/appoint/updateAppointment/${appID}`, data);
};

export const deleteAppoint = (appID ,data) => {
  return axiosInstance.delete(`/appoint/deleteAppoint/${appID}`, data);
};
