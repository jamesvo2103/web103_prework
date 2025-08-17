import { useState, useEffect } from 'react'; // Import useEffect
import { useRoutes, Link } from 'react-router-dom';
import { supabase } from './client'; // Import supabase client
import ShowCreators from './pages/ShowCreators';
import AddCreator from './pages/AddCreator';
import EditCreator from './pages/EditCreator';
import ViewCreator from './pages/ViewCreator';
import './App.css';

const App = () => {
  // Set state to an empty array initially
  const [creators, setCreators] = useState([]);

  useEffect(() => {
    const fetchCreators = async () => {
      const { data } = await supabase
        .from('creators')
        .select();

      // Set state with the fetched data
      setCreators(data);
    };

    fetchCreators();
  }, []); // The empty array ensures this effect runs only once

  // Sets up routes
  let element = useRoutes([
    {
      path: "/",
      element: <ShowCreators data={creators} />
    },
    {
      path: "/new",
      element: <AddCreator />
    },
    {
      path: "/edit/:id",
      element: <EditCreator data={creators} />
    },
    {
      path: "/view/:id",
      element: <ViewCreator data={creators} />
    }
  ]);

  return (
    <div className="App">
      <header>
        <h1>Creatorverse 💫</h1>
        <nav>
          <Link to="/"><button className="headerBtn">View All Creators</button></Link>
          <Link to="/new"><button className="headerBtn">Add a Creator</button></Link>
        </nav>
      </header>

      <main>
        {element}
      </main>
    </div>
  );
};

export default App;