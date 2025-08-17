import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';
import './ViewCreator.css'; // We'll create this file for styling

const ViewCreator = () => {
    const { id } = useParams();
    const [creator, setCreator] = useState(null);

    useEffect(() => {
        const fetchCreator = async () => {
            const { data } = await supabase
                .from('creators')
                .select()
                .eq('id', id)
                .single();
            
            setCreator(data);
        };

        fetchCreator();
    }, [id]);

    if (!creator) {
        return <div>Loading...</div>;
    }

    return (
        <div className="ViewCreator">
            {creator.imageURL && <img src={creator.imageURL} alt={`Image of ${creator.name}`} className="creator-image"/>}
            <h1 className="creator-name">{creator.name}</h1>
            <p className="creator-description">{creator.description}</p>
            <a href={creator.url} target="_blank" rel="noopener noreferrer" className="button">
                Visit Channel 📺
            </a>
            <Link to={`/edit/${creator.id}`}>
                <button className="button edit-button">Edit Creator ✍️</button>
            </Link>
        </div>
    );
};

export default ViewCreator;