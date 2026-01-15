import axiosInstance from './axiosInstance'

//register user
export const registerUser = (data) => {
  return axiosInstance.post("/user/register", data, {headers: {
    "Content-Type": "multipart/form-data",
  }},);
};

//login user
export const loginUser = (data)=>{
    return axiosInstance.post("user/login" ,data)
}

export const getloggedUser = ()=>{
    return axiosInstance.get("user/getUserInfo")
}

export const userList = ()=>{
    return axiosInstance.get("user/userList")
}

export const updateUser = (userId, data)=>{                 // can update all fields
        return axiosInstance.put(`/user/updateUser/${userId}` ,data ,{headers: {
        "Content-Type": "multipart/form-data", }},)
}

export const doctorList = ()=>{
    return axiosInstance.get("user/doctorList")
}

export const userDelete = (userId) => {                          //delete
         return axiosInstance.delete(`/user/delete/${userId}`);
};