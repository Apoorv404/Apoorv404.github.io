import { useEffect, useRef, useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Fade } from "react-bootstrap";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { useForm, ValidationError } from "@formspree/react";
import { profile } from "../data/profile";
import AnimatedTitle from "../components/AnimatedTitle";
import "./Contact.css";

function SubmissionAlert({ succeeded }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Alert variant={succeeded ? "success" : "danger"} show={visible} transition={Fade}>
      {succeeded
        ? "✅ Thank you! Your message has been sent."
        : "❌ Oops! Something went wrong. Try again."}
    </Alert>
  );
}

export default function Contact() {
  const [state, handleSubmit] = useForm("myzdvlka");
  const formRef = useRef(null);

  useEffect(() => {
    if (state.result) formRef.current?.reset();
  }, [state.result]);

  return (
    <section id="contact" className="contact-modern py-5" data-aos="fade-up">
      <Container>
        <AnimatedTitle className="section-title text-center mb-5">
          Message Me
        </AnimatedTitle>
        <Row className="align-items-center">
          {/* Left Info */}
          <Col md={6} className="mb-5 mb-md-0">
            <h3 className="gradient-text mb-4">Let's Talk</h3>
            <p>
              I'm open to discussing projects, collaborations, or partnership opportunities.
            </p>

            <div className="contact-item mt-4">
              <FaEnvelope className="icon" />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>

            <div className="contact-item">
              <FaPhoneAlt className="icon" />
              <span>{profile.phone}</span>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt className="icon" />
              <span>{profile.location}</span>
            </div>
          </Col>

          {/* Right Form */}
          <Col md={6}>
            {!state.submitting && (state.succeeded || state.errors) && (
              <SubmissionAlert succeeded={state.succeeded} />
            )}

            <Form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Your Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="contact-input"
                  required
                />
                <ValidationError prefix="Name" field="name" errors={state.errors} />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="contact-input"
                  required
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </Form.Group>

              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="message"
                  placeholder="Enter your message"
                  className="contact-input"
                  required
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </Form.Group>

              <Button
                type="submit"
                className="btn-gradient"
                disabled={state.submitting}
              >
                {state.submitting ? "Sending..." : "Send"}
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
