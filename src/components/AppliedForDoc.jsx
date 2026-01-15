import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAppointmentByUser } from "../api/appointmentAPI";
import { doctorList } from "../api/userAPI";
import { deleteDoctor, getUserAppforDoc, updateDocStatus, updateDoctor } from "../api/doctorAPI";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useNavigate } from "react-router-dom";


const AppliedForDoc = () => {
  const [doctors, setDoctors] = useState([]);
  const [doctorlist, setDoctorlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [speciality, setSpeciality] = useState('')
  const [fees, setFees] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [id, setId] = useState(null);


  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);

  const [showstatus, setShowStatus] = useState(false);

  const handleClosestatus = () => setShowStatus(false);
     // const handleShow = () => setShow(true);

  const navigate = useNavigate();

  const fetchDoctors = async () => {
    try {

      const res = await getUserAppforDoc();
      console.log("DOCTORS 👉", res.data.userForDoc);
     
      setDoctors(res.data.userForDoc || []);

    } catch (error) {
      console.log("error ", error);
     // toast.error(error.response?.data?.msg || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };

  const updateDoctorStatus = async (doctorId) => {
        try {
            const res = await updateDocStatus(doctorId);
            console.log(">>>", res.data);
            toast.success( res.data.msg)
          
        } catch (error) {
            console.log("error ", error);
        }
  } 

  const deleteDocApp = async (doctorId) => {
        try {
            const res = await deleteDoctor(doctorId);
            console.log(">>>", res.data);
            toast.success( res.data.msg)
          
        } catch (error) {
            console.log("error ", error);
        }
  }


   const fetchoneDoctor = async () => {
          try {
      
            const res = await getSingleAppDoc();
            console.log("USERS  👉", res.data.doctor);
            setDoctorlist(res.data.doctor || []);
      
          } catch (error) {
            toast.error(error.response?.data?.msg || "Error fetching appointments");
          } finally {
           // setLoading(false);
          }
        };


      const handleEditSubmit = async (e) => {
          e.preventDefault();
      
          if (!speciality || !fees) {
             toast.error("Please add speciality and fees");
             return;
          }
          try {
              const res = await updateDoctor(id, { speciality, fees });
              console.log("update  ----",res.data)
              if (res.data.success) {
                  toast.success(res.data.msg);
                  console.log(res.data.success);
                  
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


  const handleupdateStatus = async (e) => {
  e.preventDefault();
  try {
    // Include status in the update payload
    const res = await updateDocStatus(id, {status});
    
    if (res.data.success) {
      toast.success(res.data.msg);
      console.log(res.data.success);
      setShowStatus(false);
      fetchDoctors(); // Refresh the table
    } else {
      toast.error(res.data.msg);
    }
  } catch (error) {
    toast.error("Failed to update status");
  }
};



const handleStatusshow = (doc) => {
  setId(doc._id || doc.id); // Use the correct ID field from your API
  setName(doc.name || ""); 
  setStatus(doc.status || "Pending");
  setShowStatus(true);
};



  useEffect(() => {
     setShow(false);
     fetchDoctors();
  }, []);

  if (loading) return <p>Loading doctors list...</p>;

  return (
    <>
    <div className="card shadow">
      <div className="card-header">
        <h5>Applied for Doctors List</h5>
      </div>

      <div className="card-body">
        {doctors.length === 0 ? (
          <p className="text-center">No Doctors found</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th colSpan={2}>User </th>
                <th>User email</th>
                <th>Speciality</th>
                <th>Fees</th>
                <th>Status</th>
                <th >Action</th>
              </tr>
            </thead>
   
            <tbody>
              {doctors.map((a, index) => (
                <tr key={a.id}>
                  <td>{index + 1}.</td>    
                  <td><img src={a.imagePath} alt={a.name} style={{width:"45px"}} /></td>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{a.specialist}</td>
                  <td>$ {a.fees}</td>
                  {/* <td>{a.createdUser.role}</td> */}
                  <td> 
                    {/* <Button variant="link" onClick={() => updateDoctorStatus(a.id)} >
                     <span
                      className={`badge ${
                        a.status === "Accept"
                          ? "bg-success"
                          : a.status === "Reject"
                          ? "bg-danger"
                          : "bg-warning"
                      }`}>
                      {a.status}    
                    </span>
                    </Button>        updateDoctorStatus(a.id)}     */}
                    
                    <Button variant="link" onClick={() => handleStatusshow(a)} className={`badge ${
                          a.status === "Accept"
                            ? "bg-success"
                            : a.status === "Reject"
                            ? "bg-danger"
                            : "bg-warning"
                        }`}>{a.status} 
                      </Button>
                    
                     </td>

                  {/* <td> <Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={23}/> </Button></td> */}

                  <td><Button variant="danger" > <RiDeleteBin5Line onClick={() => deleteDocApp(a.id)} size={23}/> </Button></td>
                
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
            <Form  onSubmit={handleEditSubmit}>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Speciality *</Form.Label>
               <Form.Control type="text" value={speciality} onChange={(e) => setSpeciality(e.target.value)}  placeholder="Ortho" autoFocus />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Fees *</Form.Label>
               <Form.Control type="text" value={fees} onChange={(e) => setFees(e.target.value)} placeholder="* in INR *" autoFocus />
            </Form.Group>

             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Status</Form.Label>
               <Form.Control type="text" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="*" autoFocus disabled />
               <Form.Control type="hidden" value={id} onChange={(e) => setId(e.target.value)} placeholder="*" autoFocus disabled />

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

          {/* STATUS UPDATE MODAL */}
<div>
      <Modal show={showstatus} onHide={handleClosestatus} backdrop="static" keyboard={false}  >

        <Modal.Header closeButton>
          <Modal.Title>Edit Doctor Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form  onSubmit={handleupdateStatus}>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Name </Form.Label>
               <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)}  placeholder="Name" autoFocus />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="Pending">Pending</option>
                  <option value="Accept">Accept</option>
                  <option value="Reject">Reject</option>
                </Form.Select>
              </Form.Group>

             {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Status</Form.Label>
               <Form.Control type="text" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="*" autoFocus disabled />
               <Form.Control type="hidden" value={id} onChange={(e) => setId(e.target.value)} placeholder="*" autoFocus disabled />

            </Form.Group> */}

          <div style={{justifySelf:'end'}} className=''>
            <Button variant="secondary" onClick={handleClosestatus}>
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

export default AppliedForDoc;
