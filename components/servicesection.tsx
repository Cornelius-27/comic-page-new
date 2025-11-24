"use client";
import { Container, Row, Col, Image } from 'react-bootstrap';

function ServiceSection() {
    return (
        <Container className='my-5'>
            <Row>
                {/* Kolom 1 */}
                <Col md={4} className="mb-3 text-center py-3">
                    <Image 
                        src="images/shopping-cart.png" 
                        alt="Service 1" 
                        className="mb-3"
                        style={{ width: "250px", height: "250px", objectFit: "contain" }} 
                    />
                    <h3>Buy/Sell/Trade Old Comics</h3>
                    <p>Our stores buy used comics, rare issues, or allow trade-ins.</p>
                </Col>

                {/* Kolom 2 */}
                <Col md={4} className="mb-3 text-center py-3">
                    <Image 
                        src="images/compilant.png" 
                        alt="Service 2" 
                        className="mb-3"
                        style={{ width: "250px", height: "250px", objectFit: "contain" }} 
                    />
                    <h3>Verified Reseller</h3>
                    <p>ensuring every comic you purchase is authentic, sourced responsibly, and handled by a trusted seller.</p>
                </Col>

                {/* Kolom 3 */}
                <Col md={4} className="mb-3 text-center py-3">
                    <Image 
                        src="images/ecology.png" 
                        alt="Service 3" 
                        className="mb-3"
                        style={{ width: "250px", height: "250px", objectFit: "contain" }} 
                    />
                    <h3>Comic Grading & Protection Supplies</h3>
                    <p>Providing comic sleeves, top loaders, bags and boards, and sometimes offering grading service assistance (CGC, CBCS).</p>
                </Col>
            </Row>
        </Container>
    )
}

export default ServiceSection;