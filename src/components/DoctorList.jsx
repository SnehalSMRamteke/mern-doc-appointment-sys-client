import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAppointmentByUser } from "../api/appointmentAPI";
import { doctorList } from "../api/userAPI";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { TbCameraPlus } from "react-icons/tb";
import { deleteDoctor, updateDoctor } from "../api/doctorAPI";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);

  const [id, setId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [fees, setFees] = useState("");
  const [userID, setUserID] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");


  
  const handleClose = () => setShow(false);
       // const handleShow = () => setShow(true);

  const fetchDoctors = async () => {
    try {

      const res = await doctorList();
      console.log("DOCTORS 👉", res.data.doctors);
      setDoctors(res.data.doctors || []);

    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };

  const handleEditSubmit = async (e) => {
            e.preventDefault();
        
            try {

              const formData = new FormData();
              formData.append("name", name);
              formData.append("email", email);
              formData.append("address", address);
              formData.append("contactNumber", contactNumber);
              formData.append("specialist", specialist);
              formData.append("fees", fees);
              formData.append("userID", userID);

              if (imageFile) {
                formData.append("imagePath", imageFile);
              }

              const res = await updateDoctor(id, formData);

              //const res = await updateDoctor(id, { specialist, fees, name,email , address , contactNumber , imagePath ,userID});
                console.log("update  ----",res.data)
                if (res.data.success) {
                    toast.success("Doctor detail updated successfully");
  
                    setShow(false);
                    fetchDoctors();
                    
                } else {
                  toast.error(res.data.msg);
                  setShow(false);
                }
            } catch (error) {
                console.log(error)
                toast.error("Failed to update Doctors details");
                setShow(false);
            } 
          };

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
      }
    };

  
      const handleShow = (doc) => {
  
        setId(doc._id);
        setUserID(doc.userID);
        setName(doc.name);
        setEmail(doc.email);
        setAddress(doc.address);
        setSpecialist(doc.specialist)
        setFees(doc.fees)
        setContactNumber(doc.contactNumber)
        setImagePath(doc.imagePath)
        setShow(true);
  
      console.log(doc.specialist, doc.name, doc.email ,doc._id) ;
  
    }

    const deleteDoclist = async (doctorId) => {
        try {
            const res = await deleteDoctor(doctorId);
            console.log(">>>", res.data);
            toast.success( res.data.msg)
            fetchDoctors();
          
        } catch (error) {
            console.log("error ", error);
        }
      }
    

  useEffect(() => {
    setShow(false);
    fetchDoctors();
  }, []);

  if (loading) return <p>Loading doctors list...</p>;

  return (

    <>
    <div className="card shadow">
      <div className="card-header">
        <h5>Doctors List</h5>
      </div>

      <div className="card-body">
        {doctors.length === 0 ? (
          <p className="text-center">No Doctors found</p>
        ) : (
          <table className="table table-bordered table-hover" >
            <thead className="table-primary" >
              <tr>
                <th>#</th>
                <th>Doctor name</th>
                <th>Doctor Speciality</th>
                <th>Doctor email</th>
                <th>Address</th>
                <th>Contact no.</th>
                <th colSpan={2}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((a, index) => (
                <tr key={a._id}>
                  <td>{index + 1}.</td>
                  <td>{a.name}</td>
                  <td>{a.specialist}</td>
                  <td>{a.email}</td>
                  <td>{a.address}</td>
                  <td>{a.contactNumber}</td>
                  <td> <Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={23}/> </Button></td>

                  <td><Button variant="danger"> <RiDeleteBin5Line onClick={() => deleteDoclist(a._id)} size={23}/></Button></td>
                 
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>


   <div>
      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}  >

        <Modal.Header closeButton>
          <Modal.Title>Edit Doctor details</Modal.Title>
        </Modal.Header>
        <Modal.Body>

             {/* <Form  onSubmit={handleEditSubmit}>
                   <img src={imagePath} alt={imagePath} style={{display:"block" }}  width={"200px"} />
                    <input type="file" className="form-control" name="imagePath" accept="image/*" onChange={handleChange} >  
                    <TbCameraPlus  size={35} style={{ position: "absolute", top: "70%",left: "65%" , cursor:"pointer"}} />
                  </input>
              </Form> */}



            <Form  onSubmit={handleEditSubmit}>
           <div  style={{ justifySelf:"center" ,position:"relative"}}>

            <img
            src={preview || imagePath}
            alt="profile"
            className="rounded-circle border"
            width="200"
            height="200"
            style={{ objectFit: "cover" }}
          />
          {/* Hidden File Input */}
          <Form.Control
            type="file"
            name="imagePath"
            accept="image/*"
            className="d-none"
            id="profileImageUpload"
            onChange={handleImageChange}
          />

{/* 
        <img src={imagePath} alt="profile" className="rounded-circle border" width="200" height="200" style={{ objectFit: "cover" }}/>

   
    <Form.Control type="file" name="imagePath" accept="image/*" className="d-none" id="profileImageUpload" 
    // onChange={handleChange}
     /> */}

    {/* Camera Icon */}
    <label htmlFor="profileImageUpload">
      <TbCameraPlus size={35} className="bg-white rounded-circle p-1 shadow"
        style={{ position: "absolute", bottom: "10px", right: "10px", cursor: "pointer",  }} />
    </label>
            </div>
             
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Doctor Name </Form.Label>
               <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)}  placeholder="Name" autoFocus />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Email address</Form.Label>
               <Form.Control type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="abc@gmail.com" autoFocus disabled />
            </Form.Group>

             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Address</Form.Label>
               <Form.Control type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123,city" autoFocus  />
              </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Contact No.</Form.Label>
               <Form.Control type="text" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} placeholder="+91 " autoFocus disabled />
            </Form.Group>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Speciality</Form.Label>
               <Form.Control type="text" value={specialist} onChange={(e) => setSpecialist(e.target.value)} placeholder="Dr." autoFocus  />
            </Form.Group>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Consultation fees</Form.Label>
               <Form.Control type="text" value={fees} onChange={(e) => setFees(e.target.value)} placeholder="Rs." autoFocus  />
             
               <Form.Control type="hidden" value={userID} onChange={(e) => setUserID(e.target.value)} placeholder="*" autoFocus disabled />
            </Form.Group>

          <div style={{justifySelf:'end'}} className=''>
            <Button variant="secondary" onClick={handleClose}>
                Cancel
            </Button>
            <Button variant="primary" className="ms-2" type='submit'>Submit</Button>
          </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>


</>
  );
};

export default DoctorList;
