import React, { useEffect, useState } from "react";
import { Card, Form, Button, Row, Col, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { doctorList } from "../api/userAPI";
import { saveAppointment } from "../api/appointmentAPI";

const CreateAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch doctors list
  const fetchDoctors = async () => {
    try {
      const res = await doctorList();
      if (res.data.success) {
        setDoctors(res.data.doctors);
      }
    } catch (error) {
      toast.error("Failed to load doctors");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // 🔹 Submit appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!doctorId || !dateTime) {
      toast.error("Please select doctor and date");
      return;
    }

    try {
      setLoading(true);
      const res = await saveAppointment({ doctorId, dateTime });
    //  console.log(doctorId, dateTime )

      if (res.data.success) {
          toast.success("Appointment created successfully");
          setDoctorId("");
          setDateTime("");
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to create appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row className="justify-content-center mt-5">
      <Col md={6} lg={5}>
        <Card className="shadow-lg border-0 rounded-4">
          <Card.Body>
            <h4 className="text-center mb-4 fw-bold">
              Create Appointment
            </h4>

            <Form onSubmit={handleSubmit}>
              {/* Doctor Select */}
              <Form.Group className="mb-3">
                  <Form.Label>Select Doctor</Form.Label>
                    <Form.Select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} >
                      <option value="">-- Select Doctor --</option>
                      {doctors.map((doc) => (
                        <option key={doc._id} value={doc._id} >
                                Dr. &nbsp; 
                        {doc.name.charAt(0).toUpperCase() + doc.name.slice(1)}
                        </option>
                      ))}
                    </Form.Select>
              </Form.Group>

              {/* Date & Time */}
              <Form.Group className="mb-4">
                <Form.Label>Date & Time</Form.Label>
                <Form.Control type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} />
              </Form.Group>

              <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading} >
                {loading ? <Spinner size="sm" /> : "Book Appointment"}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default CreateAppointment;
