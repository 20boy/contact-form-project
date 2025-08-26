import "bootstrap/dist/css/bootstrap.min.css"

import {Button, Col, Container, DropdownButton, Row} from "react-bootstrap"

import axios from "axios"
import { useState } from "react"

export const Community = () => {
    const [contacts, setContacts] = useState("?")

    const handleSubmit =  async (e) => {
        e.preventDefault()
        try {
        const response = await axios.get("http://localhost:8800/contacts")
        console.log(response.data.length)
        setContacts(response.data.length)
        }catch (error) {
            console.log(error);
            setContacts(error)
        }
    }

  return (
    <Container>
      <div className="bg-primary rounded text-white py-5 px-4 mt-4">
        <div className="text-center">
          <h1 className="display-4 fw-bold mb-3">Welcome to Our Community</h1>
          <p className="lead mb-4">Connect, share, and grow together with fellow members</p>
          <Row className="justify-content-center">
            <Col xs="auto" className="text-center">
                <Button
                variant="warning"
                onClick={handleSubmit}
                >View Active Members</Button>
              <div className="h2 fw-bold">{contacts}</div>
              <div className="text-light">Active Members</div>
            </Col>
          </Row>
        </div>
      </div>
    </Container>

  )
}
