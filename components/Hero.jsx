import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Star, TrendingUp, Search as SearchIcon, Sparkles } from 'lucide-react';

import Search from './Search';
import MovieCard from './MovieCard';
import Spinner from './Spinner';

import { getTrendingMovies, updateSearchCount } from '../utils/AppwriteFunctions';

const API_BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const location = useLocation();

    const [searchTerm, setSearchTerm] = useState(location.state?.searchTerm || localStorage.getItem('lastSearchTerm') || '');
    const [movieList, setMovieList] = useState(location.state?.movies || JSON.parse(localStorage.getItem('searchResults') || '[]'));
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [hasSearched, setHasSearched] = useState(location.state?.preserveSearch || movieList.length > 0 || localStorage.getItem('hasSearched') === 'true');

    useEffect(() => {
        if (location.state?.preserveSearch) {
            const newState = { ...location.state };
            delete newState.preserveSearch;
            delete newState.movies;
            delete newState.searchTerm;
            window.history.replaceState(newState, document.title);
        }
    }, [location.state]);

    useEffect(() => {
        localStorage.setItem('searchResults', JSON.stringify(movieList));
        localStorage.setItem('hasSearched', hasSearched);
    }, [movieList]);

    useEffect(() => {
        if (searchTerm) localStorage.setItem('lastSearchTerm', searchTerm);
    }, [searchTerm]);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearchTerm(searchTerm), 500);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    const fetchMovies = async (query = '') => {
        setIsLoading(true);
        setErrorMessage('');
        try {
            const res = await fetch(`${API_BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
            const data = await res.json();
            if (data.Response === 'False') {
                setErrorMessage(data.Error || 'Failed to fetch movies');
                setMovieList([]);
                setHasSearched(true);
                return;
            }
            setMovieList(data.Search || []);
            setHasSearched(true);
            if (query && data.Search && data.Search.length > 0) await updateSearchCount(query, data.Search[0]);
        } catch (err) {
            console.error(err);
            setErrorMessage('Error fetching movies. Please try again later.');
            setHasSearched(true);
        } finally {
            setIsLoading(false);
        }
    };

    const loadTrendingMovies = async () => {
        try {
            const movies = await getTrendingMovies();
            setTrendingMovies(movies);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (!location.state?.preserveSearch && debouncedSearchTerm) fetchMovies(debouncedSearchTerm);
    }, [debouncedSearchTerm]);

    useEffect(() => {
        loadTrendingMovies();
    }, []);

    useEffect(() => {
        gsap.utils.toArray('.scroll-fade').forEach(section => {
            gsap.fromTo(
                section,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' } }
            );
        });
    }, [movieList, trendingMovies]);

    const clearSearch = () => {
        setSearchTerm('');
        setMovieList([]);
        setHasSearched(false);
        setErrorMessage('');
        localStorage.removeItem('searchResults');
        localStorage.removeItem('lastSearchTerm');
        localStorage.removeItem('hasSearched');
    };

    return (
        <div className="max-w-7xl mx-auto">
            {/* Hero Section */}
            <motion.section
                className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <div className="absolute inset-0">
                    {/* Animated background shapes */}
                    <motion.div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full opacity-60"
                        animate={{ y: [0, -20, 0], scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
                    <motion.div className="absolute top-40 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-50"
                        animate={{ y: [0, 30, 0], x: [0, -10, 0], scale: [1, 0.8, 1] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
                    <motion.div className="absolute bottom-40 left-1/4 w-3 h-3 bg-pink-400 rounded-full opacity-70"
                        animate={{ rotate: 360, scale: [1, 1.5, 1] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-4">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex items-center justify-center mb-6">
                        <Sparkles className="w-8 h-8 text-yellow-400 mr-2" />
                        <span className="text-lg font-medium text-purple-300 tracking-wide">
                            Your Gateway to Cinematic Excellence
                        </span>
                        <Sparkles className="w-8 h-8 text-yellow-400 ml-2" />
                    </motion.div>

                    <motion.h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}>
                        <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent block">Explore</span>
                        <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent block">The World of</span>
                        <span className="bg-gradient-to-r from-green-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent block">Movies</span>
                    </motion.h1>

                    <motion.p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
                        Dive into a cinematic experience like never before. Discover trending movies, curated recommendations, and hidden gems—all in one place.
                    </motion.p>

                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="mb-16">
                        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                        {isLoading && <Spinner />}
                        {hasSearched && movieList.length > 0 && <motion.button onClick={clearSearch} className="mt-4 px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-full text-sm font-medium transition-colors duration-300" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Clear Search & Show All</motion.button>}
                    </motion.div>

                    {/* Feature Cards */}
                    <motion.div className="grid md:grid-cols-3 gap-8 mb-20" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1 }}>
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                            <TrendingUp className="w-12 h-12 text-yellow-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-white mb-2">Trending Now</h3>
                            <p className="text-gray-300">Stay updated with the hottest movies everyone's talking about</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                            <SearchIcon className="w-12 h-12 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-white mb-2">Smart Search</h3>
                            <p className="text-gray-300">Find exactly what you're looking for with our intelligent search engine</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                            <Star className="w-12 h-12 text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-white mb-2">Personal Watchlist</h3>
                            <p className="text-gray-300">Curate your personal collection of must-watch movies</p>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1.2 }}>
                        <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-bold rounded-full text-lg overflow-hidden hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
                            <span className="relative z-10 flex items-center">
                                <Play className="w-5 h-5 mr-2" />
                                Start Exploring
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-pink-700 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </button>
                    </motion.div>
                </div>
            </motion.section>

            {/* Display movie cards */}
            {hasSearched && movieList.length > 0 && (
                <div className="grid md:grid-cols-4 gap-6 mb-20 px-4">
                    {movieList.map(movie => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            )}

            {/* Trending movies section */}
            {trendingMovies.length > 0 && (
                <section className="px-4 mb-20">
                    <h2 className="text-3xl font-bold text-white mb-6">Trending Movies</h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {trendingMovies.map(movie => (
                            <MovieCard key={movie.imdb_id} movie={{
                                Title: movie.title,
                                Year: movie.year,
                                Poster: movie.poster_url,
                                imdbID: movie.imdb_id
                            }} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default Hero;
