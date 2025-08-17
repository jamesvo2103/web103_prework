import React, { useState, useEffect } from 'react';
import Card from '../components/Card.jsx'; // Make sure the path is correct

const ShowCreators = ({ data }) => {
  return (
    <div className="ShowCreators">
      {
        data && data.length > 0 ?
        data.map((creator) =>
          <Card key={creator.id} id={creator.id} name={creator.name} url={creator.url} description={creator.description} imageURL={creator.imageURL}/>
        ) : <h2>{'No Creators Yet 😞'}</h2>
      }
    </div>
  );
};

export default ShowCreators;