const moviesInfor = [
  {
    id: 1,
    title: "The Wild Robot",
    originalTitle: "The Wild Robot",
    genre: "Animation",
    director: "Chris Sanders",
    cast: "Lupita Nyong'o, Pedro Pascal, Kit Connor, Bill Nighy",
    ageRating: "PG",
    description:
      "An intelligent robot shipwrecked on an uninhabited island must learn to adapt to its surroundings and form bonds with the native animals.",
    synopsis:
      "After a shipwreck, an intelligent robot named Roz is stranded on an uninhabited island. To survive the harsh wilderness, Roz must learn to adapt to her surroundings, gradually building warm relationships with the native wildlife and becoming the adoptive parent of an orphaned gosling.",
    year: 2024,
    duration: "1h 42m",
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w780/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg",
    className: "movie-card--bg-1",
  },
  {
    id: 2,
    title: "Dune: Part Two",
    originalTitle: "Dune: Part Two",
    genre: "Sci-Fi",
    director: "Denis Villeneuve",
    cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson, Javier Bardem",
    ageRating: "PG-13",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    synopsis:
      "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
    year: 2024,
    duration: "2h 46m",
    rating: 8.5,
    poster: "https://image.tmdb.org/t/p/w780/8AsDR2o5AC3V8Jmj6JH6cpta7dz.jpg",
    className: "movie-card--bg-2",
  },
  {
    id: 3,
    title: "Past Lives",
    originalTitle: "Past Lives",
    genre: "Drama",
    director: "Celine Song",
    cast: "Greta Lee, Teo Yoo, John Magaro",
    ageRating: "PG-13",
    description:
      "Nora and Hae Sung, two deeply connected childhood friends, are wrested apart after her family emigrates from South Korea.",
    synopsis:
      "Nora and Hae Sung are two deeply connected childhood friends in South Korea before Nora's family emigrates to Canada. Two decades later, they are reunited in New York for one fateful week as they confront notions of destiny ('In-Yun'), love, and the choices that make a life.",
    year: 2023,
    duration: "1h 46m",
    rating: 7.8,
    poster: "https://image.tmdb.org/t/p/w780/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg",
    className: "movie-card--bg-3",
  },
  {
    id: 4,
    title: "Spider-Man: Across the Spider-Verse",
    originalTitle: "Spider-Man: Across the Spider-Verse",
    genre: "Animation",
    director: "Joaquim Dos Santos, Kemp Powers, Justin K. Thompson",
    cast: "Shameik Moore, Hailee Steinfeld, Oscar Isaac, Daniel Kaluuya",
    ageRating: "PG",
    description:
      "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    synopsis:
      "Miles Morales unexpectedly reunites with Gwen Stacy and is catapulted across the Multiverse, where he encounters the Spider-Society, a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero so he can save the people he loves most.",
    year: 2023,
    duration: "2h 20m",
    rating: 8.6,
    poster: "https://image.tmdb.org/t/p/w780/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    className: "movie-card--bg-4",
  },
  {
    id: 5,
    title: "Anatomy of a Fall",
    originalTitle: "Anatomie d'une chute",
    genre: "Mystery",
    director: "Justine Triet",
    cast: "Sandra Hüller, Swann Arlaud, Milo Machado-Graner",
    ageRating: "R",
    description:
      "A woman is suspected of her husband's murder, and their blind son faces a moral dilemma as the main witness.",
    synopsis:
      "A woman is suspected of murdering her husband after his body is found outside their isolated chalet in the French Alps. The ensuing trial becomes a tense psychological dissection, where their 11-year-old blind son—the sole witness—faces a profound moral dilemma.",
    year: 2023,
    duration: "2h 31m",
    rating: 7.7,
    poster: "https://image.tmdb.org/t/p/w780/1ho0d4LNZw3Y0voeKmSvPSgJOJ2.jpg",
    className: "movie-card--bg-5",
  },
  {
    id: 6,
    title: "The Holdovers",
    originalTitle: "The Holdovers",
    genre: "Comedy",
    director: "Alexander Payne",
    cast: "Paul Giamatti, Dominic Sessa, Da'Vine Joy Randolph",
    ageRating: "R",
    description:
      "A cranky history teacher at a remote prep school is forced to remain on campus during the holidays with a troubled student.",
    synopsis:
      "A curmudgeonly ancient history instructor, universally disliked at a New England prep school, is forced to remain on campus during the 1970 Christmas break to babysit the handful of students with nowhere to go. Eventually, he forms an unlikely bond with one of them—a damaged, brainy troublemaker—and with the school's head cook, who has just lost a son in Vietnam.",
    year: 2023,
    duration: "2h 13m",
    rating: 7.9,
    poster: "https://image.tmdb.org/t/p/w780/VHSzNBTwxV8vh7wylo7O9CLdac.jpg",
    className: "movie-card--bg-6",
  },
  {
    id: 7,
    title: "Oppenheimer",
    originalTitle: "Oppenheimer",
    genre: "Drama",
    director: "Christopher Nolan",
    cast: "Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.",
    ageRating: "R",
    description:
      "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
    synopsis:
      "An epic biographical thriller chronicling the life of theoretical physicist J. Robert Oppenheimer, who led the Manhattan Project to develop the first nuclear weapons for the United States during World War II, and the ensuing crisis of conscience and unfair political security hearing that followed.",
    year: 2023,
    duration: "3h 00m",
    rating: 8.9,
    poster: "https://image.tmdb.org/t/p/w780/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    className: "movie-card--bg-7",
  },
  {
    id: 8,
    title: "Poor Things",
    originalTitle: "Poor Things",
    genre: "Comedy",
    director: "Yorgos Lanthimos",
    cast: "Emma Stone, Mark Ruffalo, Willem Dafoe, Ramy Youssef",
    ageRating: "R",
    description:
      "The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant scientist Dr. Godwin Baxter.",
    synopsis:
      "The fantastical and bold tale of the evolution of Bella Baxter—a young woman brought back to life by the brilliant, eccentric, and unorthodox scientist Dr. Godwin Baxter. Hungry for freedom and the worldliness she is lacking, Bella runs off with a slick and debauched lawyer on a whirlwind adventure of self-liberation across the continents.",
    year: 2023,
    duration: "2h 21m",
    rating: 7.9,
    poster: "https://image.tmdb.org/t/p/w780/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg",
    className: "movie-card--bg-8",
  },
  {
    id: 9,
    title: "Glass Onion",
    originalTitle: "Glass Onion: A Knives Out Mystery",
    genre: "Mystery",
    director: "Rian Johnson",
    cast: "Daniel Craig, Edward Norton, Janelle Monáe, Kathryn Hahn",
    ageRating: "PG-13",
    description:
      "Tech billionaire Miles Bron invites his friends for a getaway on his private Greek island. When someone turns up dead, Detective Benoit Blanc is on the case.",
    synopsis:
      "Tech billionaire Miles Bron invites his longtime circle of friends for a getaway at his lavish estate on a private Greek island to play a murder mystery game. However, when someone actually turns up dead, world-renowned detective Benoit Blanc steps in to peel back the layers of dark secrets hidden within the group.",
    year: 2022,
    duration: "2h 19m",
    rating: 7.1,
    poster: "https://image.tmdb.org/t/p/w780/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg",
    className: "movie-card--bg-9",
  },
  {
    id: 10,
    title: "Interstellar",
    originalTitle: "Interstellar",
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain, Michael Caine",
    ageRating: "PG-13",
    description:
      "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked with piloting a spacecraft through a wormhole to find a new home for humanity.",
    synopsis:
      "Set in a dystopian future where humanity is struggling to survive on a dying Earth, former NASA pilot Joseph Cooper is recruited to lead a daring mission through a newly discovered wormhole near Saturn, searching for habitable planets across the galaxy while racing against the relentless pull of time.",
    year: 2014,
    duration: "2h 49m",
    rating: 8.7,
    poster: "https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    className: "movie-card--bg-7",
  },
  {
    id: 11,
    title: "Inception",
    originalTitle: "Inception",
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
    ageRating: "PG-13",
    description:
      "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    synopsis:
      "Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction—stealing valuable secrets from deep within the subconscious during the dream state. Offered a chance at redemption to erase his criminal history, Cobb must assemble a specialist team to pull off the impossible: inception, planting an idea rather than stealing one.",
    year: 2010,
    duration: "2h 28m",
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w780/8GkuHWsVjEnQsga3gBj4CtY2ZHl.jpg",
    className: "movie-card--bg-3",
  },
  {
    id: 12,
    title: "Parasite",
    originalTitle: "Gisaengchung",
    genre: "Drama",
    director: "Bong Joon-ho",
    cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong, Choi Woo-shik",
    ageRating: "R",
    description:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    synopsis:
      "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident. One by one, the cunning Kim family infiltrates the Park household as unrelated, highly qualified professionals, sparking a darkly comedic and tragic collision of social classes.",
    year: 2019,
    duration: "2h 12m",
    rating: 8.5,
    poster: "https://image.tmdb.org/t/p/w780/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    className: "movie-card--bg-5",
  },
  {
    id: 13,
    title: "Spirited Away",
    originalTitle: "Sen to Chihiro no Kamikakushi",
    genre: "Animation",
    director: "Hayao Miyazaki",
    cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki, Bunta Sugawara",
    ageRating: "PG",
    description:
      "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
    synopsis:
      "Ten-year-old Chihiro Ogino stumbles upon an abandoned amusement park with her parents, only to discover it is a magical resort for supernatural spirits. After her parents are transformed into giant pigs by the witch Yubaba, Chihiro must take a job at a mystical bathhouse and find the courage to free herself and her family.",
    year: 2001,
    duration: "2h 05m",
    rating: 8.6,
    poster: "https://image.tmdb.org/t/p/w780/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    className: "movie-card--bg-1",
  },
  {
    id: 14,
    title: "Top Gun: Maverick",
    originalTitle: "Top Gun: Maverick",
    genre: "Action",
    director: "Joseph Kosinski",
    cast: "Tom Cruise, Miles Teller, Jennifer Connelly, Jon Hamm",
    ageRating: "PG-13",
    description:
      "After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when leading a specialized mission.",
    synopsis:
      "After more than thirty years of service as one of the Navy's top aviators, Pete 'Maverick' Mitchell is where he belongs, pushing the envelope as a courageous test pilot. Ordered back to Top Gun to train a detachment of elite graduates for an unprecedented, near-impossible mission, Maverick must confront his deepest fears and the son of his late best friend.",
    year: 2022,
    duration: "2h 10m",
    rating: 8.2,
    poster: "https://image.tmdb.org/t/p/w780/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    className: "movie-card--bg-2",
  },
  {
    id: 15,
    title: "Mad Max: Fury Road",
    originalTitle: "Mad Max: Fury Road",
    genre: "Action",
    director: "George Miller",
    cast: "Tom Hardy, Charlize Theron, Nicholas Hoult, Hugh Keays-Byrne",
    ageRating: "R",
    description:
      "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners and a drifter named Max.",
    synopsis:
      "Haunted by his turbulent past, Max Rockatansky believes the best way to survive is to wander alone. Nevertheless, he becomes swept up with a group fleeing across the Wasteland in a War Rig driven by the elite Imperator Furiosa, triggering a relentless, high-octane Road War against the ruthless warlord Immortan Joe.",
    year: 2015,
    duration: "2h 00m",
    rating: 8.1,
    poster: "https://image.tmdb.org/t/p/w780/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
    className: "movie-card--bg-6",
  },
  {
    id: 16,
    title: "Everything Everywhere All at Once",
    originalTitle: "Everything Everywhere All at Once",
    genre: "Adventure",
    director: "Daniel Kwan, Daniel Scheinert",
    cast: "Michelle Yeoh, Stephanie Hsu, Ke Huy Quan, Jamie Lee Curtis",
    ageRating: "R",
    description:
      "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes.",
    synopsis:
      "Exhausted laundromat owner Evelyn Wang is struggling to hold her family together while facing an IRS audit. Suddenly, she is pulled into a mind-bending multiverse conflict where she must channel the skills and memories of infinite alternate versions of herself to stop a powerful entity from destroying all realities.",
    year: 2022,
    duration: "2h 19m",
    rating: 7.8,
    poster: "https://image.tmdb.org/t/p/w780/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
    className: "movie-card--bg-4",
  },
  {
    id: 17,
    title: "The Batman",
    originalTitle: "The Batman",
    genre: "Crime",
    director: "Matt Reeves",
    cast: "Robert Pattinson, Zoë Kravitz, Paul Dano, Jeffrey Wright",
    ageRating: "PG-13",
    description:
      "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
    synopsis:
      "Two years of stalking the streets as the Batman have struck fear into the hearts of Gotham's criminals. When a cryptic killer known as the Riddler targets Gotham's elite with a trail of sadistic puzzles, Bruce Wayne must forge new alliances and uncover deep-seated corruption tied to his own family's past.",
    year: 2022,
    duration: "2h 56m",
    rating: 7.8,
    poster: "https://image.tmdb.org/t/p/w780/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    className: "movie-card--bg-7",
  },
  {
    id: 18,
    title: "Knives Out",
    originalTitle: "Knives Out",
    genre: "Mystery",
    director: "Rian Johnson",
    cast: "Daniel Craig, Ana de Armas, Chris Evans, Jamie Lee Curtis",
    ageRating: "PG-13",
    description:
      "A detective investigates the death of the patriarch of an eccentric, combative family.",
    synopsis:
      "When renowned crime novelist Harlan Thrombey is found dead at his estate just after his 85th birthday, the inquisitive and debonair Detective Benoit Blanc is mysteriously enlisted to investigate. From Harlan's dysfunctional family to his devoted staff, Blanc sifts through a web of red herrings and self-serving lies to uncover the truth.",
    year: 2019,
    duration: "2h 10m",
    rating: 7.9,
    poster: "https://upload.wikimedia.org/wikipedia/en/1/1f/Knives_Out_poster.jpeg",
    className: "movie-card--bg-8",
  },
  {
    id: 19,
    title: "The Grand Budapest Hotel",
    originalTitle: "The Grand Budapest Hotel",
    genre: "Comedy",
    director: "Wes Anderson",
    cast: "Ralph Fiennes, Tony Revolori, F. Murray Abraham, Saoirse Ronan",
    ageRating: "R",
    description:
      "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel's glorious years.",
    synopsis:
      "Between the two World Wars, legendary concierge Monsieur Gustave H. and his trusted lobby boy Zero Moustafa run the opulent Grand Budapest Hotel in the Republic of Zubrowka. When one of Gustave's wealthy elderly guests dies mysteriously and bequeaths him a priceless Renaissance painting, the pair become entangled in a whimsical caper involving theft, murder, and a bitter family fortune.",
    year: 2014,
    duration: "1h 39m",
    rating: 8.1,
    poster: "https://image.tmdb.org/t/p/w780/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    className: "movie-card--bg-9",
  },
];

// Genre list
const genres = [
  "All films",
  "Animation",
  "Drama",
  "Sci-Fi",
  "Comedy",
  "Mystery",
];

const moviesGrid = document.querySelector(".gallery__grid");
const paginationContainer = document.querySelector("#gallery-pagination");
const ITEMS_PER_PAGE = 6;
let currentPage = 1;
let currentFilteredMovies = [...moviesInfor];
const searchInput = document.querySelector(".search-bar__input");
const sortSelect = document.querySelector("#sort-select");
const ratingSelect = document.querySelector("#rating-select");
const genreButtons = document.querySelectorAll(".genre-btn");
const moreFiltersBtn = document.querySelector("#more-filters-btn");
const filterModal = document.querySelector("#filter-modal");
const closeModalBtn = document.querySelector("#close-modal-btn");
const applyFilterBtn = document.querySelector("#apply-filter-btn");
const resetFilterBtn = document.querySelector("#reset-filter-btn");

// Security helpers: XSS escape & salted 1-way hash
function escapeHTML(str) {
  if (!str) return "";
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}

function simpleHash(str) {
  const salted = "CineSelect_2026_" + str;
  let hash = 5381;
  for (let i = 0; i < salted.length; i++) {
    hash = (hash * 33) ^ salted.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}

// Toast notification helper
function showToast(message, type = "info") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("toast--show");
  });

  setTimeout(() => {
    toast.classList.remove("toast--show");
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

function safeGetJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// Watchlist localStorage helpers (per-user)
function getCurrentUser() {
  return safeGetJSON("cineSelect_currentUser", null);
}

function getWatchlistStorageKey() {
  const user = getCurrentUser();
  return user ? `cineSelect_watchlist_${user.email}` : null;
}

function getWatchlist() {
  const key = getWatchlistStorageKey();
  if (!key) return [];
  const data = safeGetJSON(key, []);
  return Array.isArray(data) ? data : [];
}

function saveWatchlist(ids) {
  const key = getWatchlistStorageKey();
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(ids));
  updateNavWatchlistBadge();
}

function isMovieInWatchlist(movieId) {
  return getWatchlist().includes(Number(movieId));
}

function updateNavWatchlistBadge() {
  const badge = document.querySelector("#nav-watchlist-count");
  if (badge) {
    badge.textContent = getWatchlist().length;
  }
}

// Render movie grid
function renderMovies(movieList) {
  moviesGrid.innerHTML = "";

  if (movieList.length === 0) {
    moviesGrid.innerHTML = `
      <div class="gallery__empty">
        <p>No films found matching your criteria.</p>
      </div>
    `;
    return;
  }

  const watchlist = getWatchlist();

  movieList.forEach((movie) => {
    const isBookmarked = watchlist.includes(movie.id);
    const movieCard = document.createElement("div");
    movieCard.className = `movie-card ${movie.className}`;
    movieCard.dataset.id = movie.id;
    if (movie.poster) {
      movieCard.style.backgroundImage = `linear-gradient(to top, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.25) 55%, transparent 100%), url("${movie.poster}")`;
    }
    movieCard.innerHTML = `
      ${isBookmarked ? `<span class="movie-card__saved-badge">✓ Saved</span>` : ""}
      <button
        type="button"
        class="movie-card__bookmark ${isBookmarked ? "movie-card__bookmark--active" : ""}"
        data-bookmark-id="${movie.id}"
        title="${isBookmarked ? "Remove from Watchlist" : "Add to Watchlist"}"
        aria-label="Bookmark film"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isBookmarked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
        </svg>
      </button>
      <h2 class="movie-card__title">${movie.title}</h2>
      <div class="movie-card__meta">
        <span class="movie-card__rating">★ ${movie.rating}</span>
        <span class="movie-card__tag">${movie.year} • ${movie.genre}</span>
      </div>
    `;
    moviesGrid.appendChild(movieCard);
  });
}

// Unified Filter & Sort Pipeline
function applyAllFiltersAndSort(resetPage = true) {
  let result = [...moviesInfor];

  // 1. Search keyword (Title, Genre, Director, or Cast)
  const keyword = searchInput ? searchInput.value.trim().toLowerCase() : "";
  if (keyword) {
    result = result.filter((movie) => {
      const titleMatch = movie.title.toLowerCase().includes(keyword);
      const genreMatch = movie.genre.toLowerCase().includes(keyword);
      const directorMatch = movie.director.toLowerCase().includes(keyword);
      const castMatch = movie.cast.toLowerCase().includes(keyword);
      return titleMatch || genreMatch || directorMatch || castMatch;
    });
  }

  // 2. Genre Filter (Modal checkboxes have priority, otherwise use quick genre button)
  const checkedBoxes = document.querySelectorAll(
    ".modal__genres-list .modal__checkbox:checked",
  );
  const selectedModalGenres = Array.from(checkedBoxes).map((cb) => cb.value);

  if (selectedModalGenres.length > 0) {
    result = result.filter((movie) =>
      selectedModalGenres.includes(movie.genre),
    );
  } else {
    const currentGenreBtn = document.querySelector(".genre-btn--active");
    if (currentGenreBtn) {
      const selectedGenre = currentGenreBtn.textContent.trim();
      if (selectedGenre !== "All films") {
        result = result.filter((movie) => movie.genre === selectedGenre);
      }
    }
  }

  // 3. IMDb Rating Filter
  if (ratingSelect) {
    const selectedRating = ratingSelect.value;
    if (selectedRating === "above-8") {
      result = result.filter((movie) => movie.rating >= 8.0);
    } else if (selectedRating === "7-8") {
      result = result.filter(
        (movie) => movie.rating >= 7.0 && movie.rating < 8.0,
      );
    } else if (selectedRating === "below-7") {
      result = result.filter((movie) => movie.rating < 7.0);
    }
  }

  // 4. Sort
  if (sortSelect) {
    const selectedSort = sortSelect.value;
    if (selectedSort === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (selectedSort === "rating-asc") {
      // BUG_001: sort by lowest rating
      result.sort((a, b) => a.rating - b.rating);
    } else if (selectedSort === "year-desc") {
      result.sort((a, b) => b.year - a.year);
    } else if (selectedSort === "year-asc") {
      // BUG_001: sort by oldest release year
      result.sort((a, b) => a.year - b.year);
    } else if (selectedSort === "title-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (selectedSort === "title-desc") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }
  }

  currentFilteredMovies = result;
  if (resetPage) {
    currentPage = 1;
  }
  renderPaginatedMovies();
}

function renderPaginatedMovies() {
  const totalItems = currentFilteredMovies.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));

  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = currentFilteredMovies.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  renderMovies(pageItems);
  renderPagination(totalPages, totalItems, startIndex);
}

function renderPagination(totalPages, totalItems, startIndex) {
  if (!paginationContainer) return;

  if (totalItems === 0 || totalPages <= 1) {
    paginationContainer.innerHTML = "";
    return;
  }

  const endItem = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  let buttonsHTML = `
    <button
      type="button"
      class="pagination__btn"
      data-page="${currentPage - 1}"
      ${currentPage === 1 ? "disabled" : ""}
    >
      &larr; Prev
    </button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    buttonsHTML += `
      <button
        type="button"
        class="pagination__btn ${i === currentPage ? "pagination__btn--active" : ""}"
        data-page="${i}"
      >
        ${i}
      </button>
    `;
  }

  buttonsHTML += `
    <button
      type="button"
      class="pagination__btn"
      data-page="${currentPage + 1}"
      ${currentPage === totalPages ? "disabled" : ""}
    >
      Next &rarr;
    </button>
    <span class="pagination__info">Showing ${startIndex + 1}–${endItem} of ${totalItems} films</span>
  `;

  paginationContainer.innerHTML = buttonsHTML;
}

if (paginationContainer) {
  paginationContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;

    currentPage = Number(btn.dataset.page);
    renderPaginatedMovies();
    document
      .querySelector("#the-collection")
      ?.scrollIntoView({ behavior: "smooth" });
  });
}

// Genre Quick Filter Buttons
genreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const currentGenreButton = document.querySelector(".genre-btn--active");
    if (currentGenreButton) {
      currentGenreButton.classList.remove("genre-btn--active");
    }
    button.classList.add("genre-btn--active");

    // Uncheck modal checkboxes to avoid confusion
    const checkBoxes = document.querySelectorAll(
      ".modal__genres-list .modal__checkbox:checked",
    );
    checkBoxes.forEach((cb) => (cb.checked = false));

    applyAllFiltersAndSort();
  });
});

// Search bar input
if (searchInput) {
  searchInput.addEventListener("input", () => applyAllFiltersAndSort(true));
}

const searchBtn = document.querySelector(".search-bar__btn");
if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    applyAllFiltersAndSort(true);
    document
      .querySelector("#the-collection")
      ?.scrollIntoView({ behavior: "smooth" });
  });
}

// IMDb Rating filter change
if (ratingSelect) {
  ratingSelect.addEventListener("change", () => applyAllFiltersAndSort(true));
}

// Sort Select change
if (sortSelect) {
  sortSelect.addEventListener("change", () => applyAllFiltersAndSort(true));
}

// Advance Filter Modal Toggle
if (moreFiltersBtn && filterModal && closeModalBtn) {
  moreFiltersBtn.addEventListener("click", () => {
    filterModal.classList.add("modal--open");
  });

  closeModalBtn.addEventListener("click", () => {
    filterModal.classList.remove("modal--open");
  });

  filterModal.addEventListener("click", (e) => {
    if (e.target === filterModal) {
      filterModal.classList.remove("modal--open");
    }
  });
}

// Hero Featured Card -> open The Wild Robot detail & load poster
const heroFeatured = document.querySelector(".hero__featured");
if (heroFeatured) {
  const featuredMovie = moviesInfor.find((m) => m.id === 1);
  if (featuredMovie && featuredMovie.poster) {
    heroFeatured.style.backgroundImage = `linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.25) 60%, transparent 100%), url("${featuredMovie.poster}")`;
  }
  heroFeatured.addEventListener("click", () => openMovieDetail(1));
}

// Advance Filter Modal Apply
if (applyFilterBtn) {
  applyFilterBtn.addEventListener("click", () => {
    const checkBoxes = document.querySelectorAll(
      ".modal__genres-list .modal__checkbox:checked",
    );
    if (checkBoxes.length > 0) {
      const currentGenreButton = document.querySelector(".genre-btn--active");
      if (currentGenreButton) {
        currentGenreButton.classList.remove("genre-btn--active");
      }
    }
    applyAllFiltersAndSort();
    filterModal.classList.remove("modal--open");
  });
}

// Advance Filter Modal Reset
if (resetFilterBtn) {
  resetFilterBtn.addEventListener("click", () => {
    const checkBoxes = document.querySelectorAll(
      ".modal__genres-list .modal__checkbox:checked",
    );
    checkBoxes.forEach((checkbox) => {
      checkbox.checked = false;
    });

    // Re-select "All films" button
    const allFilmsBtn = Array.from(genreButtons).find(
      (b) => b.textContent.trim() === "All films",
    );
    if (allFilmsBtn) {
      genreButtons.forEach((b) => b.classList.remove("genre-btn--active"));
      allFilmsBtn.classList.add("genre-btn--active");
    }

    applyAllFiltersAndSort();
  });
}

// Render the first time open the website
applyAllFiltersAndSort();

// Authentication tabs
const authTabs = document.querySelector("#auth-tabs");

const signInForm = document.querySelector("#sign-in-form");
const signUpForm = document.querySelector("#sign-up-form");

const authModalTitle = document.querySelector("#auth-modal-title");
const authModalSubtitle = document.querySelector("#auth-modal-subtitle");
const forgotPasswordBtn = document.querySelector("#forgot-password-btn");

if (authTabs) {
  authTabs.addEventListener("click", (e) => {
    const clickedBtn = e.target.closest(".auth__tab");
    if (!clickedBtn) return;

    if (loginError) loginError.textContent = "";
    if (registerError) registerError.textContent = "";

    authTabs.querySelectorAll(".auth__tab").forEach((tab) => {
      tab.classList.remove("auth__tab--active");
    });

    clickedBtn.classList.add("auth__tab--active");
    if (clickedBtn.dataset.tab === "signup") {
      authTabs.classList.add("auth__tabs--signup");
      signInForm.classList.add("auth-form--hidden");
      signUpForm.classList.remove("auth-form--hidden");
      if (authModalTitle) authModalTitle.textContent = "Create your account";
      if (authModalSubtitle) {
        authModalSubtitle.textContent =
          "Join CineSelect to save films and schedule your cinema sessions.";
      }
    } else {
      authTabs.classList.remove("auth__tabs--signup");
      signUpForm.classList.add("auth-form--hidden");
      signInForm.classList.remove("auth-form--hidden");
      if (authModalTitle) authModalTitle.textContent = "Welcome back";
      if (authModalSubtitle) {
        authModalSubtitle.textContent =
          "Sign in to save films and keep your personal watchlist in one place.";
      }
    }
  });
}

if (forgotPasswordBtn) {
  forgotPasswordBtn.addEventListener("click", () => {
    showToast(
      "Demo mode: Use 'Fill Demo Account' or create a new account.",
      "info",
    );
  });
}

// Sign up event
const registerError = document.querySelector("#register-error");

signUpForm.addEventListener("submit", (e) => {
  e.preventDefault();

  registerError.textContent = "";

  const userName = document.querySelector("#register-name").value.trim();
  const email = document
    .querySelector("#register-email")
    .value.trim()
    .toLowerCase();
  const password = document.querySelector("#register-password").value;
  const confirmPassword = document.querySelector("#register-confirm").value;

  if (!userName) {
    registerError.textContent = "Please enter your full name.";
    return;
  }

  // Reject HTML brackets in display name
  if (/[<>]/.test(userName)) {
    registerError.textContent = "Name cannot contain < or > characters.";
    return;
  }

  if (password.length < 8) {
    registerError.textContent = "Password must be at least 8 characters.";
    return;
  }

  const isValidPassword =
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%^&*(),.?":{}|<>_-]/.test(password);

  if (!isValidPassword) {
    registerError.textContent =
      "Password must contain at least one uppercase, lowercase, a number, and special character.";
    return;
  }

  if (confirmPassword !== password) {
    registerError.textContent =
      "Confirm password not matching. Please enter the right password.";
    return;
  }

  const rawUsers = safeGetJSON("cineSelect_users", []);
  const users = Array.isArray(rawUsers) ? rawUsers : [];
  const isEmailExist = users.some((user) => user.email === email);

  if (isEmailExist) {
    registerError.textContent = "This email has already registered.";
    return;
  }

  const newUser = {
    name: userName,
    email: email,
    password: simpleHash(password),
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem("cineSelect_users", JSON.stringify(users));

  signUpForm.reset();
  showToast("Account created successfully! Please sign in.", "success");

  const signInTab = document.querySelector('.auth__tab[data-tab="signin"]');
  if (signInTab) {
    signInTab.click();
  }
});

// Open and close auth modal
const authModal = document.querySelector("#auth-modal");
const closeAuthBtn = document.querySelector("#close-auth-btn");

function openAuthModal(tabName = "signin") {
  if (!authModal) return;
  authModal.classList.add("modal--open");
  loadRememberedEmail();

  const targetTab = document.querySelector(`.auth__tab[data-tab="${tabName}"]`);
  if (targetTab) {
    targetTab.click();
  }
}

function closeAuthModal() {
  if (authModal) {
    authModal.classList.remove("modal--open");
  }
}

if (closeAuthBtn) {
  closeAuthBtn.addEventListener("click", closeAuthModal);
}

if (authModal) {
  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) {
      closeAuthModal();
    }
  });
}

// Toggle password visibility
const togglePasswordButtons = document.querySelectorAll(
  ".auth-form__toggle-pw",
);

togglePasswordButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.previousElementSibling;
    if (!input) return;

    if (input.type === "password") {
      input.type = "text";
      button.style.color = "#0f172a";
    } else {
      input.type = "password";
      button.style.color = "#64748b";
    }
  });
});

// Header user state
const headerActions = document.querySelector(".header__actions");

function renderHeaderAuth() {
  if (!headerActions) return;

  const currentUser = getCurrentUser();

  if (currentUser) {
    headerActions.innerHTML = `
      <span class="user-greeting" id="header-user-btn" style="font-weight: 500; font-size: 14px;" title="View Account & Sessions">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        Hi, <strong>${escapeHTML(currentUser.name)}</strong>
      </span>
      <button class="btn btn--outline" id="my-account-btn">My Account</button>
      <button class="btn btn--outline" id="logout-btn">Log out</button>
    `;

    document.querySelector("#header-user-btn")?.addEventListener("click", openAccountModal);
    document.querySelector("#my-account-btn")?.addEventListener("click", openAccountModal);

    const logoutBtn = document.querySelector("#logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("cineSelect_currentUser");
        renderHeaderAuth();
        applyAllFiltersAndSort();
        showToast("Logged out successfully.", "info");
      });
    }
  } else {
    headerActions.innerHTML = `
      <button class="btn btn--outline" id="sign-in-btn">Sign in</button>
      <button class="btn btn--primary" id="sign-up-btn">Sign up</button>
    `;

    const signInBtn = document.querySelector("#sign-in-btn");
    const signUpBtn = document.querySelector("#sign-up-btn");

    if (signInBtn) {
      signInBtn.addEventListener("click", () => openAuthModal("signin"));
    }
    if (signUpBtn) {
      signUpBtn.addEventListener("click", () => openAuthModal("signup"));
    }
  }

  updateNavWatchlistBadge();
}

renderHeaderAuth();

// Sign-in form submission
const loginError = document.querySelector("#login-error");
const loginEmailInput = document.querySelector("#login-email");
const loginPasswordInput = document.querySelector("#login-password");
const rememberMeCheckbox = document.querySelector("#remember-me");

function performSignIn(email, password, isRemember) {
  if (loginError) loginError.textContent = "";

  const normalizedEmail = email.trim().toLowerCase();

  // Verify hashed password (and upgrade legacy plaintext if present)
  const rawUsers = safeGetJSON("cineSelect_users", []);
  const users = Array.isArray(rawUsers) ? rawUsers : [];
  const hashedInput = simpleHash(password);
  const matchedUser = users.find(
    (user) =>
      user.email === normalizedEmail &&
      (user.password === hashedInput || user.password === password),
  );

  if (!matchedUser) {
    if (loginError) loginError.textContent = "Invalid email or password.";
    return false;
  }

  if (matchedUser.password === password) {
    matchedUser.password = hashedInput;
    localStorage.setItem("cineSelect_users", JSON.stringify(users));
  }

  // Save active user session (excluding password)
  const currentUser = {
    name: matchedUser.name,
    email: matchedUser.email,
    createdAt: matchedUser.createdAt || new Date().toISOString(),
  };
  localStorage.setItem("cineSelect_currentUser", JSON.stringify(currentUser));

  // Save or remove remembered email
  if (isRemember) {
    localStorage.setItem("cineSelect_rememberedEmail", normalizedEmail);
  } else {
    localStorage.removeItem("cineSelect_rememberedEmail");
  }

  if (signInForm) signInForm.reset();
  closeAuthModal();
  renderHeaderAuth();
  applyAllFiltersAndSort();
  showToast(`Welcome back, ${currentUser.name}!`, "success");
  return true;
}

if (signInForm) {
  signInForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = loginEmailInput ? loginEmailInput.value : "";
    const password = loginPasswordInput ? loginPasswordInput.value : "";
    const isRemember = rememberMeCheckbox ? rememberMeCheckbox.checked : false;
    performSignIn(email, password, isRemember);
  });
}

// Demo Login Button
const demoLoginBtn = document.querySelector("#demo-login-btn");
if (demoLoginBtn) {
  demoLoginBtn.addEventListener("click", () => {
    const demoEmail = "demo@cineselect.com";
    const demoPassword = "Password123!";

    const rawUsers = safeGetJSON("cineSelect_users", []);
    const users = Array.isArray(rawUsers) ? rawUsers : [];
    const existingDemo = users.find((u) => u.email === demoEmail);
    const hashedDemoPw = simpleHash(demoPassword);

    if (!existingDemo) {
      users.push({
        name: "Demo Reviewer",
        email: demoEmail,
        password: hashedDemoPw,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("cineSelect_users", JSON.stringify(users));
    } else if (existingDemo.password !== hashedDemoPw) {
      existingDemo.password = hashedDemoPw;
      localStorage.setItem("cineSelect_users", JSON.stringify(users));
    }

    if (loginEmailInput) loginEmailInput.value = demoEmail;
    if (loginPasswordInput) loginPasswordInput.value = demoPassword;

    const isRemember = rememberMeCheckbox ? rememberMeCheckbox.checked : false;
    performSignIn(demoEmail, demoPassword, isRemember);
  });
}

// Auto-fill remembered email
function loadRememberedEmail() {
  const rememberedEmail = localStorage.getItem("cineSelect_rememberedEmail");
  if (rememberedEmail && loginEmailInput && rememberMeCheckbox) {
    loginEmailInput.value = rememberedEmail;
    rememberMeCheckbox.checked = true;
  }
}

loadRememberedEmail();

function getRelatedMovies(currentMovie) {
  const sameGenre = moviesInfor.filter(
    (m) => m.id !== currentMovie.id && m.genre === currentMovie.genre,
  );

  if (sameGenre.length >= 3) {
    return sameGenre.slice(0, 3);
  }

  const remainingCount = 3 - sameGenre.length;
  const otherMovies = moviesInfor
    .filter((m) => m.id !== currentMovie.id && m.genre !== currentMovie.genre)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, remainingCount);

  return [...sameGenre, ...otherMovies];
}

const closeDetailBtn = document.querySelector("#close-detail-btn");
const movieDetailModal = document.querySelector("#movie-detail-modal");
const movieDetailContent = document.querySelector("#movie-detail-content");

function openMovieDetail(movieId) {
  const movie = moviesInfor.find((m) => m.id === Number(movieId));
  if (!movie || !movieDetailModal || !movieDetailContent) return;

  const relatedMovies = getRelatedMovies(movie);
  const isBookmarked = isMovieInWatchlist(movie.id);

  const heroBgStyle = movie.poster
    ? `style="background-image: linear-gradient(to top, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.45) 60%, rgba(15, 23, 42, 0.25) 100%), url('${movie.poster}');"`
    : "";

  movieDetailContent.innerHTML = `
    <div class="movie-detail__hero ${movie.className}" ${heroBgStyle}>
      <div class="movie-detail__badges">
        <span class="badge badge--rating">★ ${movie.rating}</span>
        <span class="badge badge--age">${movie.ageRating}</span>
        <span class="badge badge--genre">${movie.genre}</span>
      </div>
      <h2 class="movie-detail__title">${movie.title}</h2>
      ${movie.originalTitle !== movie.title ? `<p class="movie-detail__original-title">Original title: ${movie.originalTitle}</p>` : ""}
      <div class="movie-detail__meta-row">
        <span>${movie.year}</span> • <span>${movie.duration}</span>
      </div>
    </div>

    <div class="movie-detail__body">
      <div class="movie-detail__actions">
        <button
          type="button"
          class="btn ${isBookmarked ? "btn--outline movie-detail__bookmark-btn--active" : "btn--primary"} movie-detail__bookmark-btn"
          id="detail-bookmark-btn"
          data-id="${movie.id}"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${isBookmarked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
          </svg>
          <span>${isBookmarked ? "✓ In Watchlist" : "+ Add to Watchlist"}</span>
        </button>
      </div>

      <div class="movie-detail__section" style="margin-top: 20px;">
        <p class="movie-detail__label">Plot summary</p>
        <p class="movie-detail__synopsis">${movie.synopsis}</p>
      </div>

      <div class="movie-detail__grid-info">
        <div>
          <p class="movie-detail__label">Director</p>
          <p class="movie-detail__info-value">${movie.director}</p>
        </div>
        <div>
          <p class="movie-detail__label">Casts</p>
          <p class="movie-detail__info-value">${movie.cast}</p>
        </div>
      </div>

      <!-- 3 Recommended Films -->
      <div class="movie-detail__related">
        <h3 class="movie-detail__related-title">Recommended Films</h3>
        <div class="movie-detail__related-grid">
          ${relatedMovies
            .map(
              (rel) => `
            <div class="related-card ${rel.className}" data-id="${rel.id}" ${rel.poster ? `style="background-image: linear-gradient(to top, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.25) 60%, transparent 100%), url('${rel.poster}');"` : ""}>
              <p class="related-card__title">${rel.title}</p>
              <p class="related-card__meta">★ ${rel.rating} • ${rel.year}</p>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  const detailBookmarkBtn = movieDetailContent.querySelector("#detail-bookmark-btn");
  if (detailBookmarkBtn) {
    detailBookmarkBtn.addEventListener("click", () => {
      toggleWatchlist(movie.id);
      const updated = isMovieInWatchlist(movie.id);
      detailBookmarkBtn.className = `btn ${updated ? "btn--outline movie-detail__bookmark-btn--active" : "btn--primary"} movie-detail__bookmark-btn`;
      detailBookmarkBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${updated ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
        </svg>
        <span>${updated ? "✓ In Watchlist" : "+ Add to Watchlist"}</span>
      `;
    });
  }

  movieDetailModal.classList.add("modal--open");
}

// dectect movies element (Bookmark or Detail)
if (moviesGrid) {
  moviesGrid.addEventListener("click", (e) => {
    const bookmarkBtn = e.target.closest("[data-bookmark-id]");
    if (bookmarkBtn) {
      e.stopPropagation();
      toggleWatchlist(Number(bookmarkBtn.dataset.bookmarkId));
      return;
    }

    const card = e.target.closest(".movie-card");
    if (card && card.dataset.id) {
      openMovieDetail(card.dataset.id);
    }
  });
}

// close popup
function closeMovieDetail() {
  if (movieDetailModal) {
    movieDetailModal.classList.remove("modal--open");
  }
}

// Click directly into the close button
if (closeDetailBtn) {
  closeDetailBtn.addEventListener("click", closeMovieDetail);
}

// Click into backdrop blankspace
if (movieDetailModal) {
  movieDetailModal.addEventListener("click", (e) => {
    if (e.target === movieDetailModal) {
      closeMovieDetail();
    }
  });
}

// Move to the related movie
if (movieDetailContent) {
  movieDetailContent.addEventListener("click", (e) => {
    const relCard = e.target.closest(".related-card");
    if (relCard && relCard.dataset.id) {
      openMovieDetail(relCard.dataset.id);
      const modalBox = movieDetailModal.querySelector(".modal__card--detail");
      if (modalBox) modalBox.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

// Watchlist modal & duration calculation
const watchlistModal = document.querySelector("#watchlist-modal");
const closeWatchlistBtn = document.querySelector("#close-watchlist-btn");
const navMyListLink = document.querySelector("#nav-my-list");
const watchlistItemsContainer = document.querySelector("#watchlist-items-container");
const watchlistCountBadge = document.querySelector("#watchlist-count-badge");
const watchlistTotalTime = document.querySelector("#watchlist-total-time");
const clearWatchlistBtn = document.querySelector("#clear-watchlist-btn");
const checkoutSessionBtn = document.querySelector("#checkout-session-btn");

function parseDurationToMinutes(durationStr) {
  if (!durationStr) return 0;
  const hoursMatch = durationStr.match(/(\d+)\s*h/);
  const minutesMatch = durationStr.match(/(\d+)\s*m/);

  const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
  const minutes = minutesMatch ? parseInt(minutesMatch[1], 10) : 0;

  return hours * 60 + minutes;
}

function formatTotalWatchTime(movieList) {
  if (!movieList || movieList.length === 0) {
    return "Total 0 films — 0m";
  }

  const totalMinutes = movieList.reduce((sum, movie) => {
    return sum + parseDurationToMinutes(movie.duration);
  }, 0);

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  let timeString = "";
  if (hours > 0 && minutes > 0) {
    timeString = `${hours}h ${minutes}m`;
  } else if (hours > 0) {
    timeString = `${hours}h`;
  } else {
    timeString = `${minutes}m`;
  }

  return `Total ${movieList.length} film${movieList.length === 1 ? "" : "s"} — ${timeString}`;
}

function toggleWatchlist(movieId) {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast("Please sign in to save films to your watchlist!", "warning");
    openAuthModal("signin");
    return;
  }

  let watchlist = getWatchlist();
  const idNum = Number(movieId);
  const movie = moviesInfor.find((m) => m.id === idNum);

  if (watchlist.includes(idNum)) {
    watchlist = watchlist.filter((id) => id !== idNum);
    showToast(`Removed "${movie?.title || "film"}" from watchlist.`, "info");
  } else {
    watchlist.push(idNum);
    showToast(`Added "${movie?.title || "film"}" to watchlist!`, "success");
  }

  saveWatchlist(watchlist);
  applyAllFiltersAndSort(false);

  if (watchlistModal && watchlistModal.classList.contains("modal--open")) {
    renderWatchlistModal();
  }
}

function renderWatchlistModal() {
  const watchlistIds = getWatchlist();
  const selectedMovies = moviesInfor.filter((m) => watchlistIds.includes(m.id));

  if (watchlistCountBadge) {
    watchlistCountBadge.textContent = `${selectedMovies.length} film${selectedMovies.length === 1 ? "" : "s"}`;
  }

  if (watchlistTotalTime) {
    watchlistTotalTime.textContent = formatTotalWatchTime(selectedMovies);
  }

  if (selectedMovies.length === 0) {
    watchlistItemsContainer.innerHTML = `
      <div class="watchlist__empty">
        <span class="watchlist__empty-icon">🎬</span>
        <h4 class="watchlist__empty-title">Your watchlist is empty</h4>
        <p class="watchlist__empty-desc">Explore our handpicked collection and bookmark films you would love to watch!</p>
      </div>
    `;
    if (checkoutSessionBtn) checkoutSessionBtn.disabled = true;
    return;
  }

  if (checkoutSessionBtn) checkoutSessionBtn.disabled = false;

  watchlistItemsContainer.innerHTML = selectedMovies
    .map(
      (movie) => `
      <div class="watchlist-item" data-id="${movie.id}">
        <div class="watchlist-item__thumb ${movie.className}" ${movie.poster ? `style="background-image: url('${movie.poster}');"` : ""}></div>
        <div class="watchlist-item__info">
          <h4 class="watchlist-item__title">${movie.title}</h4>
          <div class="watchlist-item__meta">
            <span class="watchlist-item__rating">★ ${movie.rating}</span>
            <span>•</span>
            <span>${movie.year}</span>
            <span>•</span>
            <span>${movie.duration}</span>
            <span>•</span>
            <span>${movie.genre}</span>
          </div>
        </div>
        <button type="button" class="watchlist-item__remove-btn" data-remove-id="${movie.id}" title="Remove film">&times;</button>
      </div>
    `,
    )
    .join("");
}

function openWatchlistModal() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast("Please sign in to view your watchlist.", "warning");
    openAuthModal("signin");
    return;
  }

  renderWatchlistModal();
  if (watchlistModal) watchlistModal.classList.add("modal--open");
}

function closeWatchlistModal() {
  if (watchlistModal) watchlistModal.classList.remove("modal--open");
}

if (navMyListLink) {
  navMyListLink.addEventListener("click", (e) => {
    e.preventDefault();
    openWatchlistModal();
  });
}

if (closeWatchlistBtn) closeWatchlistBtn.addEventListener("click", closeWatchlistModal);
if (watchlistModal) {
  watchlistModal.addEventListener("click", (e) => {
    if (e.target === watchlistModal) closeWatchlistModal();
  });
}

if (watchlistItemsContainer) {
  watchlistItemsContainer.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
      const movieId = Number(removeBtn.dataset.removeId);
      toggleWatchlist(movieId);
      renderWatchlistModal();
    }
  });
}

if (clearWatchlistBtn) {
  clearWatchlistBtn.addEventListener("click", () => {
    if (getWatchlist().length === 0) return;
    if (confirm("Are you sure you want to remove all films from your watchlist?")) {
      saveWatchlist([]);
      renderWatchlistModal();
      applyAllFiltersAndSort();
      showToast("Watchlist cleared.", "info");
    }
  });
}

// Session confirmation & checkout
const checkoutModal = document.querySelector("#checkout-modal");
const closeCheckoutBtn = document.querySelector("#close-checkout-btn");
const checkoutForm = document.querySelector("#checkout-form");
const sessionHostName = document.querySelector("#session-host-name");
const sessionDate = document.querySelector("#session-date");
const sessionTime = document.querySelector("#session-time");
const sessionDevice = document.querySelector("#session-device");
const sessionNotes = document.querySelector("#session-notes");
const checkoutMoviesPills = document.querySelector("#checkout-movies-pills");
const checkoutSummaryDuration = document.querySelector("#checkout-summary-duration");
const backToWatchlistBtn = document.querySelector("#back-to-watchlist-btn");

function openCheckoutModal() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    openAuthModal("signin");
    return;
  }

  const watchlistIds = getWatchlist();
  const selectedMovies = moviesInfor.filter((m) => watchlistIds.includes(m.id));

  if (selectedMovies.length === 0) {
    showToast("Please select at least one film before scheduling.", "warning");
    return;
  }

  closeWatchlistModal();

  if (sessionHostName) sessionHostName.value = currentUser.name || "";

  const today = new Date().toLocaleDateString("en-CA");
  if (sessionDate) {
    sessionDate.min = today;
    if (!sessionDate.value) sessionDate.value = today;
  }

  if (checkoutMoviesPills) {
    checkoutMoviesPills.innerHTML = selectedMovies
      .map((m) => `<span class="checkout__movie-pill">${m.title} (${m.duration})</span>`)
      .join("");
  }

  if (checkoutSummaryDuration) {
    checkoutSummaryDuration.textContent = formatTotalWatchTime(selectedMovies);
  }

  if (checkoutModal) checkoutModal.classList.add("modal--open");
}

function closeCheckoutModal() {
  if (checkoutModal) checkoutModal.classList.remove("modal--open");
}

if (checkoutSessionBtn) {
  checkoutSessionBtn.addEventListener("click", openCheckoutModal);
}

if (closeCheckoutBtn) closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
if (checkoutModal) {
  checkoutModal.addEventListener("click", (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
  });
}

if (backToWatchlistBtn) {
  backToWatchlistBtn.addEventListener("click", () => {
    closeCheckoutModal();
    openWatchlistModal();
  });
}

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const currentUser = getCurrentUser();
    if (!currentUser) {
      openAuthModal("signin");
      return;
    }

    const watchlistIds = getWatchlist();
    const selectedMovies = moviesInfor.filter((m) => watchlistIds.includes(m.id));

    if (selectedMovies.length === 0) {
      showToast("No films selected!", "warning");
      return;
    }

    const randomCode = "CIN-" + Math.floor(100000 + Math.random() * 900000);

    const newSession = {
      id: randomCode,
      userEmail: currentUser.email,
      hostName: sessionHostName.value.trim(),
      date: sessionDate.value,
      time: sessionTime.value,
      device: sessionDevice.value,
      notes: sessionNotes.value.trim(),
      movies: selectedMovies.map((m) => ({
        id: m.id,
        title: m.title,
        duration: m.duration,
        rating: m.rating,
        genre: m.genre,
      })),
      totalDuration: formatTotalWatchTime(selectedMovies),
      status: "Upcoming",
      createdAt: new Date().toISOString(),
    };

    const rawSessions = safeGetJSON("cineSelect_sessions", []);
    const sessions = Array.isArray(rawSessions) ? rawSessions : [];
    sessions.unshift(newSession);
    localStorage.setItem("cineSelect_sessions", JSON.stringify(sessions));

    saveWatchlist([]);
    applyAllFiltersAndSort();
    checkoutForm.reset();

    closeCheckoutModal();
    openSuccessModal(newSession);
  });
}

// Session success confirmation
const sessionSuccessModal = document.querySelector("#session-success-modal");
const successSessionCode = document.querySelector("#success-session-code");
const successSessionDatetime = document.querySelector("#success-session-datetime");
const successSessionDevice = document.querySelector("#success-session-device");
const successSessionMovies = document.querySelector("#success-session-movies");
const successSessionNotesWrap = document.querySelector("#success-session-notes-wrap");
const successSessionNotes = document.querySelector("#success-session-notes");
const successContinueBtn = document.querySelector("#success-continue-btn");
const successHistoryBtn = document.querySelector("#success-history-btn");

function openSuccessModal(session) {
  if (!sessionSuccessModal) return;

  if (successSessionCode) successSessionCode.textContent = session.id;
  if (successSessionDatetime) successSessionDatetime.textContent = `${session.date} at ${session.time}`;
  if (successSessionDevice) successSessionDevice.textContent = session.device;

  // BUG_002: render selected movie titles as tags
  if (successSessionMovies) {
    const movies = Array.isArray(session.movies) ? session.movies : [];
    successSessionMovies.innerHTML = movies
      .map((m) => `<span class="session-card__tag">${escapeHTML(m.title)}</span>`)
      .join("");
  }

  if (successSessionNotesWrap && successSessionNotes) {
    if (session.notes) {
      successSessionNotes.textContent = session.notes;
      successSessionNotesWrap.style.display = "block";
    } else {
      successSessionNotesWrap.style.display = "none";
    }
  }

  sessionSuccessModal.classList.add("modal--open");
}

function closeSuccessModal() {
  if (sessionSuccessModal) sessionSuccessModal.classList.remove("modal--open");
}

if (successContinueBtn) {
  successContinueBtn.addEventListener("click", () => {
    closeSuccessModal();
    document.querySelector("#the-collection")?.scrollIntoView({ behavior: "smooth" });
  });
}

if (successHistoryBtn) {
  successHistoryBtn.addEventListener("click", () => {
    closeSuccessModal();
    openAccountModal();
  });
}

if (sessionSuccessModal) {
  sessionSuccessModal.addEventListener("click", (e) => {
    if (e.target === sessionSuccessModal) closeSuccessModal();
  });
}

// My account & session history
const accountModal = document.querySelector("#account-modal");
const closeAccountBtn = document.querySelector("#close-account-btn");
const accountAvatar = document.querySelector("#account-avatar");
const accountName = document.querySelector("#account-name");
const accountEmail = document.querySelector("#account-email");
const accountSessionsCount = document.querySelector("#account-sessions-count");
const accountSessionsList = document.querySelector("#account-sessions-list");

function openAccountModal() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    openAuthModal("signin");
    return;
  }

  if (accountName) accountName.textContent = currentUser.name;
  if (accountEmail) {
    const joinedDate = currentUser.createdAt
      ? ` • Member since ${new Date(currentUser.createdAt).toLocaleDateString()}`
      : "";
    accountEmail.textContent = `${currentUser.email}${joinedDate}`;
  }
  if (accountAvatar) {
    accountAvatar.textContent = (currentUser.name || "U").charAt(0).toUpperCase();
  }

  renderAccountSessions();
  if (accountModal) accountModal.classList.add("modal--open");
}

function closeAccountModal() {
  if (accountModal) accountModal.classList.remove("modal--open");
}

function renderAccountSessions() {
  const currentUser = getCurrentUser();
  if (!currentUser || !accountSessionsList) return;

  const rawSessions = safeGetJSON("cineSelect_sessions", []);
  const allSessions = Array.isArray(rawSessions) ? rawSessions : [];
  const userSessions = allSessions.filter((s) => s.userEmail === currentUser.email);

  if (accountSessionsCount) {
    accountSessionsCount.textContent = `${userSessions.length} session${userSessions.length === 1 ? "" : "s"}`;
  }

  if (userSessions.length === 0) {
    accountSessionsList.innerHTML = `
      <div class="account__empty-sessions">
        <p style="font-size: 15px; font-weight: 600; color: #334155; margin: 0 0 6px;">No movie sessions yet</p>
        <p style="font-size: 13px; margin: 0;">Bookmark films to your watchlist and schedule your very first cinema session!</p>
      </div>
    `;
    return;
  }

  accountSessionsList.innerHTML = userSessions
    .map((session) => {
      const isCompleted = session.status === "Completed";
      const safeId = escapeHTML(session.id);
      // BUG_003: format session creation date
      const createdDate = session.createdAt ? new Date(session.createdAt).toLocaleDateString() : "--";
      return `
        <div class="session-card" data-session-id="${safeId}">
          <div class="session-card__header">
            <span class="session-card__code">${safeId}</span>
            <span class="session-card__status-badge ${isCompleted ? "session-card__status-badge--completed" : "session-card__status-badge--upcoming"}">
              ${isCompleted ? "✓ Completed" : "⏳ Upcoming"}
            </span>
          </div>

          <div class="session-card__grid">
            <div class="session-card__col">
              <span>Date & Time</span>
              <strong>${escapeHTML(session.date)} at ${escapeHTML(session.time)}</strong>
            </div>
            <div class="session-card__col">
              <span>Playback Device</span>
              <strong>${escapeHTML(session.device)}</strong>
            </div>
            <div class="session-card__col">
              <span>Duration</span>
              <strong>${escapeHTML(session.totalDuration)}</strong>
            </div>
            <div class="session-card__col">
              <span>Created</span>
              <strong>${escapeHTML(createdDate)}</strong>
            </div>
          </div>

          <div class="session-card__movies">
            <div class="session-card__movies-label">Films in this session:</div>
            <div class="session-card__movies-tags">
              ${session.movies.map((m) => `<span class="session-card__tag">${escapeHTML(m.title)}</span>`).join("")}
            </div>
          </div>

          ${
            session.notes
              ? `<div class="session-card__notes">
                  <span class="session-card__notes-label">Notes</span>
                  <span>${escapeHTML(session.notes)}</span>
                </div>`
              : ""
          }

          <div class="session-card__actions" style="gap: 8px;">
            <!-- BUG_003: open session detail modal -->
            <button
              type="button"
              class="session-card__toggle-btn"
              data-detail-id="${safeId}"
            >
              View Details
            </button>
            <button
              type="button"
              class="session-card__toggle-btn"
              data-toggle-id="${safeId}"
            >
              ${isCompleted ? "Mark as Upcoming" : "Mark as Watched"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

if (closeAccountBtn) closeAccountBtn.addEventListener("click", closeAccountModal);
if (accountModal) {
  accountModal.addEventListener("click", (e) => {
    if (e.target === accountModal) closeAccountModal();
  });
}

// BUG_003: session detail modal
const sessionDetailModal = document.querySelector("#session-detail-modal");
const detailSessionCode = document.querySelector("#detail-session-code");
const detailSessionStatus = document.querySelector("#detail-session-status");
const detailSessionHost = document.querySelector("#detail-session-host");
const detailSessionDatetime = document.querySelector("#detail-session-datetime");
const detailSessionCreated = document.querySelector("#detail-session-created");
const detailSessionDevice = document.querySelector("#detail-session-device");
const detailSessionDuration = document.querySelector("#detail-session-duration");
const detailSessionMovies = document.querySelector("#detail-session-movies");
const detailSessionNotesWrap = document.querySelector("#detail-session-notes-wrap");
const detailSessionNotes = document.querySelector("#detail-session-notes");
const closeSessionDetailBtn = document.querySelector("#close-session-detail-btn");

function openSessionDetailModal(session) {
  if (!sessionDetailModal) return;

  if (detailSessionCode) detailSessionCode.textContent = session.id;
  if (detailSessionStatus) detailSessionStatus.textContent = session.status || "Upcoming";
  if (detailSessionHost) detailSessionHost.textContent = session.hostName || "--";
  if (detailSessionDatetime) detailSessionDatetime.textContent = `${session.date} at ${session.time}`;
  if (detailSessionCreated) {
    detailSessionCreated.textContent = session.createdAt
      ? new Date(session.createdAt).toLocaleDateString()
      : "--";
  }
  if (detailSessionDevice) detailSessionDevice.textContent = session.device || "--";
  if (detailSessionDuration) detailSessionDuration.textContent = session.totalDuration || "--";

  if (detailSessionMovies) {
    const movies = Array.isArray(session.movies) ? session.movies : [];
    detailSessionMovies.innerHTML = movies
      .map((m) => `<span class="session-card__tag">${escapeHTML(m.title)}${m.duration ? ` • ${escapeHTML(m.duration)}` : ""}</span>`)
      .join("");
  }

  if (detailSessionNotesWrap && detailSessionNotes) {
    if (session.notes) {
      detailSessionNotes.textContent = session.notes;
      detailSessionNotesWrap.style.display = "block";
    } else {
      detailSessionNotesWrap.style.display = "none";
    }
  }

  sessionDetailModal.classList.add("modal--open");
}

function closeSessionDetailModal() {
  if (sessionDetailModal) sessionDetailModal.classList.remove("modal--open");
}

if (closeSessionDetailBtn) closeSessionDetailBtn.addEventListener("click", closeSessionDetailModal);
if (sessionDetailModal) {
  sessionDetailModal.addEventListener("click", (e) => {
    if (e.target === sessionDetailModal) closeSessionDetailModal();
  });
}

if (accountSessionsList) {
  accountSessionsList.addEventListener("click", (e) => {
    const detailBtn = e.target.closest("[data-detail-id]");
    if (detailBtn) {
      const rawSessions = safeGetJSON("cineSelect_sessions", []);
      const allSessions = Array.isArray(rawSessions) ? rawSessions : [];
      const targetSession = allSessions.find((s) => s.id === detailBtn.dataset.detailId);
      if (targetSession) openSessionDetailModal(targetSession);
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle-id]");
    if (!toggleBtn) return;

    const sessionId = toggleBtn.dataset.toggleId;
    const rawSessions = safeGetJSON("cineSelect_sessions", []);
  const allSessions = Array.isArray(rawSessions) ? rawSessions : [];

    const targetSession = allSessions.find((s) => s.id === sessionId);
    if (targetSession) {
      targetSession.status = targetSession.status === "Completed" ? "Upcoming" : "Completed";
      localStorage.setItem("cineSelect_sessions", JSON.stringify(allSessions));
      renderAccountSessions();
      showToast(`Session ${sessionId} marked as ${targetSession.status}.`, "info");
    }
  });
}

// Global ESC key handler
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    // BUG_003: close only the detail popup, keep account history open behind it
    if (sessionDetailModal && sessionDetailModal.classList.contains("modal--open")) {
      closeSessionDetailModal();
      return;
    }
    closeMovieDetail();
    closeAuthModal();
    closeWatchlistModal();
    closeCheckoutModal();
    closeSuccessModal();
    closeAccountModal();
    if (filterModal) filterModal.classList.remove("modal--open");
  }
});
