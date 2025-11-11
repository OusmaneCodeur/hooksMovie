import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

const Filter = ({ setFilter, addMovie }) => {
    const [titleFilter, setTitleFilter] = useState('');
    const [noteFilter, setNoteFilter] = useState(0);

        // Fonction pour filtrer
    const handleFilter = (e) => {
        e.preventDefault();
        setFilter({ title: titleFilter, note: noteFilter });
    };

    // le formulaire d’ajout de film
    const [newMovie, setNewMovie] = useState({
        title: '',
        description: '',
        posterURL: '',
        note: 0,
    });

    // Fonction pour ajouter un film
    const handleAddFilms = (e) => {
        e.preventDefault();
        if (newMovie.title && newMovie.posterURL && newMovie.note > 0) {
            addMovie(newMovie);
            setNewMovie({ title: '', description: '', posterURL: '', note: 0 });
        }
    };

    return (
        <div style={{ margin: '20px 0' }}>
            {/* Filtrage */}
            <h5>Filtrer</h5>
            <Form onSubmit={handleFilter}>
                <Row className="align-items-end">
                    <Col sm={5} md={4}>
                        <Form.Group controlId="filterTitle">
                            <Form.Label>Titre</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Rechercher par titre"
                                value={titleFilter}
                                onChange={(e) => setTitleFilter(e.target.value)}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={3} md={2}>
                        <Form.Group controlId="filterNote">
                            <Form.Label>Note</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="0"
                                value={noteFilter}
                                min={0}
                                max={10}
                                step={1}
                                onChange={(e) => setNoteFilter(Number(e.target.value))}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={2} md={2}>
                        <Button variant="success" type="submit">
                            Filtrer
                        </Button>
                    </Col>
                </Row>
            </Form>

            <hr />

            {/* Ajout d'un film */}
            <h5>Ajouter un nouveau film</h5>
            <Form onSubmit={handleAddFilms}>
                <Row className="align-items-end">
                    <Col sm={6} md={3}>
                        <Form.Group controlId="newTitle">
                            <Form.Label>Titre</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Titre"
                                value={newMovie.title}
                                onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={6} md={3}>
                        <Form.Group controlId="newDescription">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Description"
                                value={newMovie.description}
                                onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={6} md={3}>
                        <Form.Group controlId="newPoster">
                            <Form.Label>URL de l’affiche</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="URL"
                                value={newMovie.posterURL}
                                onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={3} md={2}>
                        <Form.Group controlId="newNote">
                            <Form.Label>Note</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="0"
                                value={newMovie.note}
                                min={0}
                                max={10}
                                step={1}
                                onChange={(e) => setNewMovie({ ...newMovie, note: Number(e.target.value) })}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={3} md={1}>
                        <Button variant="primary" type="submit">
                            Ajouter
                        </Button>
                    </Col>
                </Row>
            </Form>
        </div>
    );
};

export default Filter;
