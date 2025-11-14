import React from 'react';
import { Search as SearchIcon } from 'lucide-react';

const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="flex justify-center mb-6">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for movies..."
                className="w-full max-w-xl px-4 py-2 rounded-full text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <SearchIcon className="w-6 h-6 text-yellow-400 ml-2" />
        </div>
    );
};

export default Search;

