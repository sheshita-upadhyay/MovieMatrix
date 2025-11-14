import { Client, Databases, ID, Query } from 'appwrite';

// ----------------------
// Appwrite client setup
// ----------------------
const client = new Client();
client
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

const databases = new Databases(client);

// ----------------------
// ENV Variables
// ----------------------
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TRENDING_MOVIES_COLLECTION_ID = import.meta.env.VITE_APPWRITE_TRENDING_MOVIES_COLLECTION_ID;
const SEARCH_HISTORY_COLLECTION_ID = import.meta.env.VITE_APPWRITE_SEARCH_HISTORY_COLLECTION_ID;
const WATCHLIST_COLLECTION_ID = import.meta.env.VITE_APPWRITE_USER_FAVORITES_COLLECTION_ID;

export { client };

// -----------------------------------------------------
// 1) ADD MOVIE TO WATCHLIST
// -----------------------------------------------------
export const addMovieToWatchlist = async (userId, movie) => {
  try {
    return await databases.createDocument(
      DATABASE_ID,
      WATCHLIST_COLLECTION_ID,
      ID.unique(),
      {
        user_id: userId,
        movie_imdb_id: movie.imdbID,
        movie_title: movie.Title,
        movie_poster: movie.Poster !== 'N/A' ? movie.Poster : './fallback.png',
        movie_year: movie.Year
      }
    );
  } catch (error) {
    console.error("Error adding movie:", error);
    throw error;
  }
};

// -----------------------------------------------------
// 2) GET WATCHLIST
// -----------------------------------------------------
export const getWatchlist = async (userId) => {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      WATCHLIST_COLLECTION_ID,
      [Query.equal('user_id', userId)]
    );
    return response.documents;
  } catch (error) {
    console.error("Error fetching watchlist:", error);
    return [];
  }
};

// -----------------------------------------------------
// 3) REMOVE MOVIE FROM WATCHLIST  ✅ this was missing
// -----------------------------------------------------
export const removeMovieFromWatchlist = async (docId) => {
  try {
    await databases.deleteDocument(
      DATABASE_ID,
      WATCHLIST_COLLECTION_ID,
      docId
    );
    return true;
  } catch (error) {
    console.error("Error removing movie:", error);
    return false;
  }
};

// -----------------------------------------------------
// 4) GET TRENDING MOVIES
// -----------------------------------------------------
export const getTrendingMovies = async () => {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      TRENDING_MOVIES_COLLECTION_ID,
      [Query.orderDesc('count'), Query.limit(10)]
    );
    return response.documents;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    return [];
  }
};

// -----------------------------------------------------
// 5) UPDATE SEARCH COUNT + TRENDING UPDATE
// -----------------------------------------------------
export const updateSearchCount = async (searchTerm, movieDetails) => {
  try {
    // --------------------
    // Search History Update
    // --------------------
    const existingSearch = await databases.listDocuments(
      DATABASE_ID,
      SEARCH_HISTORY_COLLECTION_ID,
      [Query.equal('search_term', searchTerm.toLowerCase()), Query.limit(1)]
    );

    let searchDocId = ID.unique();
    let count = 1;

    if (existingSearch.documents.length > 0) {
      const doc = existingSearch.documents[0];
      searchDocId = doc.$id;
      count = doc.count + 1;

      await databases.updateDocument(DATABASE_ID, SEARCH_HISTORY_COLLECTION_ID, searchDocId, {
        count,
        searched_at: new Date().toISOString()
      });

    } else {
      await databases.createDocument(DATABASE_ID, SEARCH_HISTORY_COLLECTION_ID, searchDocId, {
        search_term: searchTerm.toLowerCase(),
        count,
        movie_title: movieDetails.Title,
        movie_poster: movieDetails.Poster !== 'N/A' ? movieDetails.Poster : './fallback.png',
        movie_imdb_id: movieDetails.imdbID,
        searched_at: new Date().toISOString()
      });
    }

    // --------------------
    // Trending Movies Update
    // --------------------
    const existingTrending = await databases.listDocuments(
      DATABASE_ID,
      TRENDING_MOVIES_COLLECTION_ID,
      [Query.equal('imdb_id', movieDetails.imdbID), Query.limit(1)]
    );

    if (existingTrending.documents.length > 0) {
      const doc = existingTrending.documents[0];
      await databases.updateDocument(DATABASE_ID, TRENDING_MOVIES_COLLECTION_ID, doc.$id, {
        count: doc.count + 1,
        last_searched: new Date().toISOString()
      });
    } else {
      await databases.createDocument(DATABASE_ID, TRENDING_MOVIES_COLLECTION_ID, ID.unique(), {
        imdb_id: movieDetails.imdbID,
        title: movieDetails.Title,
        poster_url: movieDetails.Poster !== 'N/A' ? movieDetails.Poster : './fallback.png',
        year: movieDetails.Year,
        type: movieDetails.Type,
        count: 1,
        created_at: new Date().toISOString(),
        last_searched: new Date().toISOString()
      });
    }

  } catch (error) {
    console.error("Error in updateSearchCount:", error);
  }
};
