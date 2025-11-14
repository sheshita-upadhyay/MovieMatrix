# 🎬 MovieMatrix

A modern movie discovery web app built with **React**, **Appwrite**, and **OMDb API**. Users can search movies, add them to their personal watchlist, and explore trending movies.

---

## ✨ Features

* User authentication with **Appwrite**
* Search movies using **OMDb API**
* Add/remove movies from **watchlist**
* Track trending movies and search history
* Responsive design with **TailwindCSS**
* Smooth animations with **Framer Motion** and **GSAP**
* Persistent search results using **localStorage**

---

## 💻 Setup Instructions (VS Code)

### 1️⃣ Clone the Repository

Open your VS Code terminal and run the following commands:

```bash
git clone <your-repo-url>
cd <project-folder>
2️⃣ Install Dependencies
Bash

npm install
3️⃣ Setup Environment Variables
Create a file named .env in the root folder of your project and add your configuration details:

VITE_APPWRITE_ENDPOINT=<your-appwrite-endpoint>
VITE_APPWRITE_PROJECT_ID=<your-project-id>
VITE_APPWRITE_DATABASE_ID=<your-database-id>
VITE_APPWRITE_TRENDING_MOVIES_COLLECTION_ID=<trending-movies-collection-id>
VITE_APPWRITE_SEARCH_HISTORY_COLLECTION_ID=<search-history-collection-id>
VITE_APPWRITE_USER_FAVORITES_COLLECTION_ID=<watchlist-collection-id>
VITE_OMDB_API_KEY=<your-omdb-api-key>
4️⃣ Run the Project
Bash

npm run dev
Open your browser at: http://localhost:5173

📂 Project Structure
src/
├─ components/
│  ├─ Search.jsx
│  ├─ MovieCard.jsx
│  ├─ Spinner.jsx
│  ├─ AuthContext.jsx
├─ pages/
│  ├─ WatchlistPage.jsx
│  ├─ MovieDetailPage.jsx
│  ├─ LoginPage.jsx
│  ├─ RegisterPage.jsx
├─ utils/
│  ├─ AppwriteFunctions.js
│  ├─ AuthFunctions.js
├─ contexts/
│  ├─ MoviesContext.jsx
├─ App.jsx
🛠 Appwrite Collections & Important Functions
Appwrite Collections
watchlist_user_favorites_table – Store user’s favorite movies

searchhistory – Track user search queries

trendingmovies – Track trending movies count

Important Functions
addMovieToWatchlist(userId, movie) – Add movie to user's watchlist

getWatchlist(userId) – Get user watchlist

getTrendingMovies() – Fetch trending movies

updateSearchCount(searchTerm, movieDetails) – Update search count & trending

💡 Notes
Search bar uses debouncing for better performance.

Movie cards are clickable for detailed views.

Trending movies update automatically based on searches.

Persistent storage via localStorage to remember the last search.

📦 Dependencies
React
React Router DOM
Appwrite JS SDK
Framer Motion
GSAP
TailwindCSS
Lucide-React (icons)

👤 Author
Sheshita Upadhyay – Creator & Developer