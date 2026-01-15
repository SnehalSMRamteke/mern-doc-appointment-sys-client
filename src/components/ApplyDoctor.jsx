import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
//import { applyforDoctor } from '../api/doctorAPI';
import { useNavigate } from 'react-router-dom';
import { Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { applyforDoctor } from '../api/doctorAPI';


const ApplyDoctor = () => {

    const [specialist, setSpecialist] = useState('')
    const [fees, setFees] = useState("");


      const [show, setShow] = useState(false);

      const handleClose = () => setShow(false);
      //const handleShow = () => setShow(true);

      const  navigate = useNavigate()

      // const handleSubmit = async () => {
      //     navigate('/dashboard')
      // }


      const handleSubmit = async (e) => {
          e.preventDefault();
      
           if (!specialist || !fees) {
            return toast.warning("All fields are required");
          }
          try {
              const res = await applyforDoctor({ specialist, fees });
        
              if (res.data.success) {
                  toast.success("Doctor application created successfully");

                  setShow(false);
                  
              } else {
                toast.error(res.data.msg);
                console.log(error)
                setShow(false);
              }
          } catch (error) {
              toast.error("Failed to create Doctor application");
              setShow(false);
          } 
        };


      // 🔥 OPEN MODAL WHEN PAGE LOADS
      useEffect(() => {
        setShow(true);
      }, []);

  return (
    <div>
      
        {/* <Button variant="primary" onClick={handleShow}>
          Launch static backdrop modal
        </Button> */}

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}  >

        <Modal.Header closeButton>
          <Modal.Title>Do you want to apply for Doctor ?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form  onSubmit={handleSubmit}>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Speciality you work for *</Form.Label>
               <Form.Control type="text" value={specialist} onChange={(e) => setSpecialist(e.target.value)}  placeholder="Eg. Orthopedics" autoFocus />
            </Form.Group>
             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Fees *</Form.Label>
               <Form.Control type="text" value={fees} onChange={(e) => setFees(e.target.value)} placeholder="* in INR *" autoFocus />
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
  )
}

export default ApplyDoctor