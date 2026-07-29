import {Row, Col,  Typography } from 'antd'
import React from 'react'

const {Title} = Typography

const NoPage = () => {
  return (
    <div className='py-5'>
        <div className="container">
            <Row>
                <Col span={24}>
                <Title level={1} className='text-center'>NoPage</Title>
                </Col>
            </Row>
        </div>
    </div>
  )
}

export default NoPage