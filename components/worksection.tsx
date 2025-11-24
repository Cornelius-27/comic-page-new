'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    return (
        <Container >
            <Row className='mb-3'>
                <Col md={12} className="text-center">
                    <h2>What We Work</h2>
                    <p>We focus on delivering a complete and trustworthy comic-shopping experience. Our team curates one of Indonesia’s most comprehensive comic collections, featuring major publishers, exclusive titles, and fan favorites.</p>
                </Col>
            </Row>
            <Row>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-44.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Curate a Complete Comic Collection
                            </Card.Title>
                            <Card.Text>
                                We provide one of Indonesia’s most comprehensive selections of comics, from major publishers to exclusive titles.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-45.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Support Comic Fans & Collectors
                            </Card.Title>
                            <Card.Text>
                                We guide fans with recommendations, popular picks, and updates on new releases.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-46.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Offer Detailed Comic Information
                            </Card.Title>
                            <Card.Text>
                                We help readers make the right choice by providing clear, complete details about every comic before purchase.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default WorkSection;