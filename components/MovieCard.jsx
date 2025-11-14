import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

const MovieCard = ({ movie }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/movie/${movie.imdbID}`);
    };

    return (
        <div onClick={handleClick} className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300">
            <img src={movie.Poster !== 'N/A' ? movie.Poster : './fallback.png'} alt={movie.Title} className="w-full h-72 object-cover" />
            <div className="p-4">
                <h3 className="text-white font-bold text-lg">{movie.Title}</h3>
                <p className="text-gray-300">{movie.Year}</p>
                <div className="flex items-center mt-2">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-gray-300 text-sm">Popular</span>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
