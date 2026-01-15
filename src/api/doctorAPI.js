
import axiosInstance from './axiosInstance'

    //
    export const applyforDoctor = (data)=>{
        return axiosInstance.post("/doc/apply" ,data)
    }

    export const getUserAppforDoc = (data)=>{
        return axiosInstance.get("/doc/getUserAppforDoc" ,data)     // apllied , reject dcootrs list on applied page
    }

    export const getSingleAppDoc = (doctorId, data)=>{
        return axiosInstance.get(`/doc/getOneDoc/${doctorId}` ,data) // one doc for edit modal
    }

    export const updateDocStatus = (doctorId, data)=>{              //update only status
        return axiosInstance.patch(`/doc/docStatus/${doctorId}` ,data)
    }

    export const updateDoctor = (doctorId, data)=>{                 // can update all fields
        return axiosInstance.put(`/doc/update/${doctorId}` ,data ,{headers: {
        "Content-Type": "multipart/form-data", }},)
    }

    export const deleteDoctor = (doctorId) => {                      //delete
         return axiosInstance.delete(`/doc/delete/${doctorId}`);
    };

    