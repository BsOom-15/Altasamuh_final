import React, { useEffect, useState } from 'react';
import './ExhibitionsSection.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Exhibitions = () => {
  const [exhibitions, setExhibitions] = useState([]);
  const [loading, setLoading] = useState(true);

  const textLimit = (text, wordLimit) => {
    const words = text.split(' ');
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(' ') + '...';
  };

  useEffect(() => {
    const fetchExhibitions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/exhibitions?limit=6');
        setExhibitions(res.data.data); // افترضنا إن الـ response فيه { data: [...] }
      } catch (err) {
        console.error('Failed to fetch exhibitions:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchExhibitions();
  }, []);

  if (loading) return <p>Loading exhibitions...</p>;

  return (
    <div className='exhibitions-container'>
      {exhibitions.map((item) => (
        <div className="exibitions-content" key={item._id}>
          <div className="title-exhibitions">
            <Link to={`/exhibitions/overview/${item._id}`}>
              <div className="title-name">
                <h1>{item.name || item.title}</h1>
              </div>
              <div className="name-artists">
                <h2>{item.artist?.name || 'Unknown Artist'}</h2>
              </div>
              <div className="artist-date">
                <h2>{item.date || item.year}</h2>
              </div>
              <div className="artist-overflow">
                <p>{textLimit(item.overview || item.description, 39)}</p>
              </div>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Exhibitions;
