import React from 'react';
import { Card, Badge } from 'react-bootstrap';

const MovieCard = ({ movie }) => {
    return (
        <Card style={{ width: '18rem', margin: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
            <Card.Img
                variant="top"
                src={movie.posterURL}
                alt={movie.title}
                style={{ height: '360px', objectFit: 'cover' }}
            />
            <Card.Body>
                <Card.Title>{movie.title}</Card.Title>
                <Card.Text style={{ minHeight: '70px' }}>{movie.description}</Card.Text>
                <Badge bg="warning" text="dark" style={{ fontSize: '1rem', marginBottom: '10px' }}>
                    🌟 {movie.note}/10
                </Badge>
            </Card.Body>
        </Card>
    );
};

export default MovieCard;
