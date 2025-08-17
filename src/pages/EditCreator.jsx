import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../client';

const EditCreator = () => {
    const { id } = useParams();
    const [creator, setCreator] = useState({ id: null, name: "", url: "", description: "", imageURL: "" });

    useEffect(() => {
        const fetchCreator = async () => {
            const { data } = await supabase
                .from('creators')
                .select()
                .eq('id', id)
                .single(); // Use .single() to get one object instead of an array
            
            if (data) {
                setCreator(data);
            }
        };

        fetchCreator();
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setCreator((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const updateCreator = async (event) => {
        event.preventDefault();

        await supabase
            .from('creators')
            .update({ 
                name: creator.name, 
                url: creator.url, 
                description: creator.description, 
                imageURL: creator.imageURL 
            })
            .eq('id', id);

        window.location = "/";
    };

    const deleteCreator = async (event) => {
        event.preventDefault();

        const confirmDelete = window.confirm("Are you sure you want to delete this creator?");
        if (confirmDelete) {
            await supabase
                .from('creators')
                .delete()
                .eq('id', id);

            window.location = "/";
        }
    };

    return (
        <div>
            <h1>Edit Content Creator</h1>
            <form onSubmit={updateCreator}>
                <label htmlFor="name">Name</label> <br />
                <input type="text" id="name" name="name" value={creator.name} onChange={handleChange} required /><br />
                <br/>

                <label htmlFor="imageURL">Image URL (Optional)</label><br />
                <input type="text" id="imageURL" name="imageURL" value={creator.imageURL} onChange={handleChange} /><br />
                <br/>

                <label htmlFor="description">Description</label><br />
                <textarea rows="5" cols="50" id="description" name="description" value={creator.description} onChange={handleChange} required></textarea>
                <br/>

                <label htmlFor="url">URL</label><br />
                <input type="text" id="url" name="url" value={creator.url} onChange={handleChange} required /><br />
                <br/>
                
                <button type="submit">Update Creator</button>
                <button className="deleteButton" onClick={deleteCreator}>Delete Creator</button>
            </form>
        </div>
    );
};

export default EditCreator;