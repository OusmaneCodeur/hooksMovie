import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from './MovieCard';

const MovieList = ({ movies }) => {
    return (
        <Container className="mt-4">
            <Row>
                {movies.map((movie, index) => (
                    <Col key={index} sm={12} md={6} lg={4} xl={3}>
                        <MovieCard movie={movie} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default MovieList;
