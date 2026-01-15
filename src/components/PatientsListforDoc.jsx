

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { showAppointmentsOfDoctor, updateAppointment } from "../api/appointmentAPI";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { doctorList } from "../api/userAPI";


const PatientsListforDoc = () => {
  const [docAppointments, setDocAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

    const [patientname, setPatientname] = useState("");
    const [doctorsname, setDoctorsname] = useState("");
    const [appointmentId, setAppointmentId] = useState(null);
    const [dateTime, setDateTime] = useState("");
    const [appointmentStatus, setAppointmentStatus] = useState("");
    const [doctors , setDoctors] = useState([])
    const [doctorId, setDoctorId] = useState("");
  
// contactNumber: "586547976"
// createdAt: "2026-01-09T06:10:39.054Z"
// createdBy: "695e087ab6cf815bcb2ef211"
// dateTime: "2026-01-10T21:30:00.000Z"
// doctorId: "69610b9a95d95a4acec418c1"
// doctorsname: "Jennie"
// patientname: "Maggie"
// status: "Pending"
// updatedAt: "2026-01-12T14:23:31.720Z"
// updatedBy: "69606fba7ef96a22ec746f7a"
// _id: "69609bdf34ef4ceb522beda5"


   const [show, setShow] = useState(false);
   const handleClose = () => setShow(false);
   // const handleShow = () => setShow(true);

  const fetchAppointments = async () => {
    try {

      const res = await showAppointmentsOfDoctor();
      console.log(res.data.appointments)
      console.log("APPOINTMENTS 👉", res.data.appointments);
      setDocAppointments(res.data.appointments || []);

    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch doctors list
      const fetchDoctors = async () => {
        try {
          const res = await doctorList();
          if (res.data.success) {
            setDoctors(res.data.doctors);
            console.log(res.data.data)
  
          }
        } catch (error) {
          toast.error("Failed to load doctors");
        }
      };
    

  const handleEditSubmit = async (e) => {
        e.preventDefault();
  
        try {
          const payload = { doctorId, dateTime, appointmentStatus};
  
          console.log("UPDATE DATA:", payload, "aapid ",appointmentId );
  
           const res = await updateAppointment(appointmentId, payload);
  
            if (res.data.success) {
                  toast.success( res.data.msg);
                setShow(false);
                fetchAppointments();
                
            } else {
              toast.error(res.data.msg);
              setShow(false);
            }
  
        } catch (error) {
          toast.error("Failed to update appointment");
          setShow(false);
        }
    };


  const handleShow = (user) => {
  
        setAppointmentId(user._id);
        setPatientname(user.patientname);
        setDoctorId(user.doctorId); 
        setDoctorsname(user.doctorsname);
        setDateTime( new Date(user.dateTime).toISOString().slice(0, 16)); // ✅ datetime-local format
        setAppointmentStatus(user.status)
        setShow(true);

      console.log("modal", user.patientname, user.doctorsname ,user._id) ;
  }


  useEffect(() => {
    fetchAppointments();
    fetchDoctors()
  }, []);

  if (loading) return <p>Loading appointments...</p>;

  return (
    <>
    <div className="card shadow">
      <div className="card-header">
        <h5>Appointment List for Doctors</h5>
      </div>

      <div className="card-body">
        {docAppointments.length === 0 ? (
          <p className="text-center">No appointments found</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Patient name</th>
                <th>Patient Contact no.</th>
                <th>Doctor name</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th colSpan={2}>Actions</th>
              </tr>
            </thead>



            <tbody>
              {docAppointments.map((a, index) => (
                <tr key={a._id}>
                  <td>{index + 1}.</td>
                  <td>{a.patientname}</td>
                  <td>{a.contactNumber}</td>
                  <td>{a.doctorsname}</td>
                  <td>{new Date(a.dateTime).toLocaleString()}</td>
                  <td>
                     
                    <span
                      className={`badge ${
                        a.status === "Complete"? "bg-success"
                      : a.status === "Accept"  ? "bg-info"
                      : a.status === "Pending" ? "bg-warning"
                      : "bg-danger"

                      }`}>
                      {a.status}
                    </span>
                  </td>
                   <td><Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={18}/></Button></td>

                  <td><Button variant="danger" > <RiDeleteBin5Line onClick={() => deleteDocApp(a.id)} size={18}/></Button></td>
                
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
        <Modal.Title>Appointment details Edit</Modal.Title>
      </Modal.Header>
        <Modal.Body>
          <Form  onSubmit={handleEditSubmit} >
            
              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                  <Form.Label>Patient Name </Form.Label>
                  <Form.Control type="text" value={patientname} onChange={(e) => setPatientname(e.target.value)}  placeholder="Name" autoFocus disabled/>
                <Form.Control type="hidden" value={appointmentId} onChange={(e) => setAppointmentId(e.target.value)} placeholder="123,city" autoFocus  disabled />

              </Form.Group>
              {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                  <Form.Label>Doctor Name </Form.Label>
                  <Form.Control type="text" value={doctorName} onChange={(e) => setName(e.target.value)}  placeholder="Name" autoFocus />
                      <Form.Select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} >
                          <option value="">-- Select Doctor --</option>
                          {doctors.map((doc) => (
                            <option key={doc._id} value={doc._id} >
                                    Dr. &nbsp; 
                            {doc.name.charAt(0).toUpperCase() + doc.name.slice(1)}
                            </option>
                          ))}
                      </Form.Select>
              </Form.Group> */}

              {/* Doctor Select */}
      <Form.Group className="mb-3">
        <Form.Label>Select Doctor</Form.Label>
        <Form.Select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required >
          <option value="">-- Select Doctor --</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              Dr. {doc.name}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
                  
              {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                  <Form.Label>Date and Time</Form.Label>
                  <Form.Control  type="datetime-local" value={dateTime} onChange={(e) => setEmail(e.target.value)} placeholder="abc@gmail.com" autoFocus  />
              </Form.Group>
  
              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                  <Form.Label>Status</Form.Label>
                  <Form.Control type="text" value={appointmentStatus} onChange={(e) => setAddress(e.target.value)} placeholder="123,city" autoFocus  />
                  
              </Form.Group> */}

          {/* Date & Time */}
      <Form.Group className="mb-3">
        <Form.Label>Date & Time</Form.Label>
        <Form.Control
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          required
        />
      </Form.Group>

              {/* Status */}
      <Form.Group className="mb-3">
        <Form.Label>Status</Form.Label>
        <Form.Select
          value={appointmentStatus}
          onChange={(e) => setAppointmentStatus(e.target.value)} >
          <option value="Pending">Pending</option>
          <option value="Accept">Accept</option>
          <option value="Reject">Reject</option>
        </Form.Select>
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

export default PatientsListforDoc;
