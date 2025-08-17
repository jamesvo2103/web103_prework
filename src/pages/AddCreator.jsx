import React, { useState } from 'react';
import { supabase } from '../client';

const AddCreator = () => {
    const [creator, setCreator] = useState({ name: "", url: "", description: "", imageURL: "" });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setCreator((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const addCreator = async (event) => {
        event.preventDefault();

        await supabase
            .from('creators')
            .insert({ 
                name: creator.name, 
                url: creator.url, 
                description: creator.description, 
                imageURL: creator.imageURL 
            });

        // Redirect to the homepage after submission
        window.location = "/";
    };

    return (
        <div>
            <h1>Add a New Content Creator</h1>
            <form onSubmit={addCreator}>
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
                
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default AddCreator;