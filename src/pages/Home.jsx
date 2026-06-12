import React, { useEffect, useState } from 'react'
import { getProducts } from '../services/productService'
import { Button, Col, Row ,Card, Container} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Home = () => {

  const navigate = useNavigate();
  const [products, setProducts]=useState([])

  const fetchProducts = async ()=>{
    const data = await getProducts();
    console.log(data);

    setProducts(data)
    
  }
useEffect(()=>{
  fetchProducts();
},[])

  return (
    
      <Container fluid className="px-5 py-4">
      <h1 className='text-4xl font-bold text-pink-600'> Welcome To Our Store</h1>
      <p className='mt-4 text-gray-600'>Buy premium Products</p>
      <Row>  
        {products.map((product)=>(
          <Col lg={3} md={4} sm={6} xs={12}  key={product.id}>
<Card className='h-100 shadow-sm'>
  <Card.Img variant="top" src={product.image}  style={{
      height: "250px",
      objectFit: "contain"
    }} />
  <Card.Body className="d-flex flex-column">
    <Card.Title>{product.title}</Card.Title>
    <Card.Text style={{ minHeight: "120px" }}>
      {product.description.slice(0,100)}
    </Card.Text>
    <Button variant="primary"   className="mt-auto" onClick={()=> navigate(`/product/${product.id}`)}>Buy Now</Button>
  </Card.Body>
</Card>

          </Col>
        
      ))}
      </Row>
    </Container>
   
  )
}

export default Home
