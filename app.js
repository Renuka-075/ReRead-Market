const STORAGE_KEY = "reread-market-user-books";

const RereadDB = {
  user: {
    name: "Pranav Deshmukh",
    email: "pranav@rereadmarket.in",
    purchases: [
      {
        title: "Concepts of Physics Vol. 1",
        author: "H. C. Verma",
        note: "Bought from an engineering aspirant in Pune with neat pencil markings.",
        price: 500
      },
      {
        title: "Yayati",
        author: "V. S. Khandekar",
        note: "Used Marathi literature copy in good reading condition.",
        price: 250
      },
      {
        title: "NCERT Biology Class 12",
        author: "NCERT",
        note: "Picked up for NEET revision with highlighted diagrams.",
        price: 200
      }
    ]
  },
 books: [
  {
    id: "bk-1",
    title: "Engineering Mathematics",
    author: "B. S. Grewal",
    category: "Academic",
    subcategory: "Engineering Books",
    condition: "Very Good",
    price: 700,
    trending: true,
    seller: "Aarav Kulkarni",
    image: "images/math1.jpg"   
  },

    {
      id: "bk-2",
      title: "Objective Physics for JEE",
      author: "D. C. Pandey",
      category: "Academic",
      subcategory: "JEE Books",
      condition: "Good",
      price: 500,
      trending: true,
      seller: "Ishita Patil",
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-3",
      title: "NCERT Chemistry Class 11",
      author: "NCERT",
      category: "Academic",
      subcategory: "Class 11",
      condition: "Like New",
      price: 200,
      trending: false,
      seller: "Sneha Jadhav",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-4",
      title: "Human Anatomy",
      author: "B. D. Chaurasia",
      category: "Academic",
      subcategory: "Medical Books",
      condition: "Very Good",
      price: 700,
      trending: true,
      seller: "Rohan Shah",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-5",
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Non-Academic",
      subcategory: "English Novels",
      condition: "Good",
      price: 250,
      trending: true,
      seller: "Mitali Joshi",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-6",
      title: "Shyamchi Aai",
      author: "Sane Guruji",
      category: "Non-Academic",
      subcategory: "Marathi Story Books",
      condition: "Like New",
      price: 200,
      trending: false,
      seller: "Vaishnavi More",
      image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-7",
      title: "NEET Guide Biology",
      author: "Trueman",
      category: "Academic",
      subcategory: "NEET Books",
      condition: "Well Loved",
      price: 500,
      trending: true,
      seller: "Nikhil Gaikwad",
      image: "https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-8",
      title: "Research Methodology",
      author: "C. R. Kothari",
      category: "Academic",
      subcategory: "PhD Books",
      condition: "Very Good",
      price: 700,
      trending: false,
      seller: "Drishti Nair",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-9",
      title: "Wings of Fire: An Autobiography",
      author: "A.P.J. Abdul Kalam",
      category: "Non-Academic",
      subcategory: "Guides",
      condition: "Good",
      price: 200,
      trending: false,
      seller: "Sagar Bhosale",
      image: "images/Wings-of-Fire.jpg"
    },
    {
      id: "bk-10",
      title: "NCERT Mathematics Class 10",
      author: "NCERT",
      category: "Academic",
      subcategory: "Class 10",
      condition: "Good",
      price: 200,
      trending: false,
      seller: "Tanvi Pawar",
      image: "https://images.unsplash.com/photo-1519682577862-22b62b24e493?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-11",
      title: "NCERT Physics Class 12",
      author: "NCERT",
      category: "Academic",
      subcategory: "Class 12",
      condition: "Very Good",
      price: 250,
      trending: false,
      seller: "Omkar Salunkhe",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-12",
      title: "Oxford Student Atlas",
      author: "Oxford",
      category: "Academic",
      subcategory: "Reference Books",
      condition: "Good",
      price: 500,
      trending: false,
      seller: "Rutuja Kale",
      image: "https://images.unsplash.com/photo-1516972810927-80185027ca84?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-13",
      title: "Sapiens",
      author: "Yuval Noah Harari",
      category: "Non-Academic",
      subcategory: "Non-Fiction",
      condition: "Very Good",
      price: 500,
      trending: true,
      seller: "Aditya Ranade",
      image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "bk-14",
      title: "The Art of Being Alone",
      author: "Renuka Gavrani",
      category: "Non-Academic",
      subcategory: "Fiction",
      condition: "Good",
      price: 250,
      trending: false,
      seller: "Kavya Chavan",
      image: "images/OIP.jpg"
    }
  ]
};

const state = {
  activeView: "home",
  authMode: "login",
  filters: {
    search: "",
    category: "all"
  },
  books: []
};

const elements = {
  views: [...document.querySelectorAll("[data-view]")],
  navLinks: [...document.querySelectorAll("[data-view-link]")],
  trendingGrid: document.getElementById("trendingGrid"),
  browseGrid: document.getElementById("browseGrid"),
  globalSearch: document.getElementById("globalSearch"),
  browseSearch: document.getElementById("browseSearch"),
  categoryFilter: document.getElementById("categoryFilter"),
  clearFilters: document.getElementById("clearFilters"),
  authTabs: [...document.querySelectorAll("[data-auth-mode]")],
  loginForm: document.getElementById("loginForm"),
  signupForm: document.getElementById("signupForm"),
  authMessage: document.getElementById("authMessage"),
  sellForm: document.getElementById("sellForm"),
  sellMessage: document.getElementById("sellMessage"),
  purchaseList: document.getElementById("purchaseList"),
  resultsSummary: document.getElementById("resultsSummary"),
  navBookCount: document.getElementById("navBookCount"),
  statListings: document.getElementById("statListings"),
  featuredBookImage: document.getElementById("featuredBookImage"),
  featuredBookTitle: document.getElementById("featuredBookTitle"),
  featuredBookMeta: document.getElementById("featuredBookMeta"),
  featuredBookPrice: document.getElementById("featuredBookPrice"),
  featuredBookCondition: document.getElementById("featuredBookCondition")
};

async function enrichBooksWithCovers() {
  const updatedBooks = await Promise.all(
    state.books.map(async (book) => {
      const image = await fetchBookCover(book);
      return image ? { ...book, image } : book;
    })
  );

  state.books = updatedBooks;
}

async function fetchBookCover(book) {
  const query = encodeURIComponent(`intitle:${book.title} inauthor:${book.author}`);

  try {
    const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=1`);
    if (!response.ok) {
      return book.image;
    }

    const data = await response.json();
    const thumbnail = data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail;
    return thumbnail ? thumbnail.replace("http://", "https://") : book.image;
  } catch (error) {
    return book.image;
  }
}

function loadBooks() {
  const persistedBooks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  state.books = [...persistedBooks, ...RereadDB.books];
}

function saveUserBooks() {
  const userBooks = state.books.filter((book) => book.isUserListing);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userBooks));
}

function setView(viewName) {
  state.activeView = viewName;

  elements.views.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.view === viewName);
  });

  elements.navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.viewLink === viewName);
  });
}

function setAuthMode(mode) {
  state.authMode = mode;

  elements.authTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.authMode === mode);
  });

  elements.loginForm.classList.toggle("is-active", mode === "login");
  elements.signupForm.classList.toggle("is-active", mode === "signup");
  clearMessage(elements.authMessage);
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createBookCard(book) {
  return `
    <article class="book-card">
      <img src="${escapeHtml(book.image)}" alt="${escapeHtml(book.title)} cover">
      <div class="book-card__body">
        <span class="book-card__section">${escapeHtml(book.category)}</span>
        <span class="book-card__category">${escapeHtml(book.subcategory || "General")}</span>
        <h3>${escapeHtml(book.title)}</h3>
        <p class="book-card__meta">by ${escapeHtml(book.author)}</p>
        <p class="book-card__meta">${escapeHtml(book.condition)} condition</p>
        <p class="book-card__meta">Seller: ${escapeHtml(book.seller || "Reread User")}</p>
        <div class="book-card__footer">
          <span class="price-tag">${formatPrice(book.price)}</span>
          <span>${book.isUserListing ? "New listing" : "Ready to ship"}</span>
        </div>
      </div>
    </article>
  `;
}

function getFilteredBooks() {
  const query = state.filters.search.trim().toLowerCase();

  return state.books.filter((book) => {
    const matchesQuery =
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      (book.subcategory || "").toLowerCase().includes(query);
    const matchesCategory =
      state.filters.category === "all" || book.category === state.filters.category;

    return matchesQuery && matchesCategory;
  });
}

function renderTrending() {
  const trendingBooks = state.books.filter((book) => book.trending).slice(0, 4);
  elements.trendingGrid.innerHTML = trendingBooks.map(createBookCard).join("");
}

function renderBrowse() {
  const filteredBooks = getFilteredBooks();
  elements.browseGrid.innerHTML = filteredBooks.length
    ? filteredBooks.map(createBookCard).join("")
    : '<div class="empty-state">No books matched that search. Try a different author, class, or section.</div>';

  elements.resultsSummary.textContent = `Showing ${filteredBooks.length} book${filteredBooks.length === 1 ? "" : "s"}`;
}

function renderPurchases() {
  elements.purchaseList.innerHTML = RereadDB.user.purchases
    .map((purchase) => {
      return `
        <article class="purchase-item">
          <div class="purchase-item__top">
            <div>
              <h3>${escapeHtml(purchase.title)}</h3>
              <p>by ${escapeHtml(purchase.author)}</p>
            </div>
            <strong>${formatPrice(purchase.price)}</strong>
          </div>
          <small>${escapeHtml(purchase.note)}</small>
        </article>
      `;
    })
    .join("");
}

function renderFeaturedBook() {
  const featured = state.books[0];
  if (!featured) {
    return;
  }

  elements.featuredBookImage.src = featured.image;
  elements.featuredBookImage.alt = `${featured.title} cover`;
  elements.featuredBookTitle.textContent = featured.title;
  elements.featuredBookMeta.textContent = `${featured.author} • ${featured.subcategory}`;
  elements.featuredBookPrice.textContent = formatPrice(featured.price);
  elements.featuredBookCondition.textContent = featured.condition;
}

function renderStats() {
  const totalBooks = state.books.length;
  elements.navBookCount.textContent = String(totalBooks);
  elements.statListings.textContent = String(totalBooks);
}

function renderAll() {
  renderFeaturedBook();
  renderTrending();
  renderBrowse();
  renderPurchases();
  renderStats();
}

function showMessage(element, text, type) {
  element.textContent = text;
  element.classList.remove("is-success", "is-error");
  if (type) {
    element.classList.add(type === "success" ? "is-success" : "is-error");
  }
}

function clearMessage(element) {
  element.textContent = "";
  element.classList.remove("is-success", "is-error");
}

function isValidForm(form) {
  if (form.checkValidity()) {
    return true;
  }

  form.reportValidity();
  return false;
}

function handleSearchInput(value) {
  state.filters.search = value;
  elements.globalSearch.value = value;
  elements.browseSearch.value = value;
  renderBrowse();
}

function handleAuthSubmit(event, mode) {
  event.preventDefault();
  const form = event.currentTarget;

  if (!isValidForm(form)) {
    showMessage(elements.authMessage, "Please complete every field correctly.", "error");
    return;
  }

  if (mode === "login") {
    showMessage(elements.authMessage, `Welcome back, ${RereadDB.user.name}.`, "success");
  } else {
    const name = new FormData(form).get("name");
    showMessage(elements.authMessage, `Account created for ${name}. You can now start listing books.`, "success");
  }

  form.reset();
}

function handleSellSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;

  if (!isValidForm(form)) {
    showMessage(elements.sellMessage, "Please fill in all required fields before listing the book.", "error");
    return;
  }

  const formData = new FormData(form);
  const newBook = {
    id: `user-${Date.now()}`,
    title: String(formData.get("title")).trim(),
    author: String(formData.get("author")).trim(),
    category: String(formData.get("category")).trim(),
    subcategory: String(formData.get("subcategory")).trim(),
    condition: String(formData.get("condition")).trim(),
    price: Number(formData.get("price")),
    trending: true,
    isUserListing: true,
    seller: RereadDB.user.name,
    image:
      String(formData.get("image")).trim() ||
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=80"
  };

  state.books.unshift(newBook);
  saveUserBooks();
  renderAll();
  form.reset();
  showMessage(elements.sellMessage, `"${newBook.title}" is now live in the marketplace.`, "success");
  setView("home");
}

function registerEvents() {
  elements.navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetView = event.currentTarget.dataset.viewLink;
      if (targetView) {
        setView(targetView);
      }
    });
  });

  elements.authTabs.forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  elements.globalSearch.addEventListener("input", (event) => handleSearchInput(event.target.value));
  elements.browseSearch.addEventListener("input", (event) => handleSearchInput(event.target.value));

  elements.categoryFilter.addEventListener("change", (event) => {
    state.filters.category = event.target.value;
    renderBrowse();
  });

  elements.clearFilters.addEventListener("click", () => {
    state.filters.search = "";
    state.filters.category = "all";
    elements.globalSearch.value = "";
    elements.browseSearch.value = "";
    elements.categoryFilter.value = "all";
    renderBrowse();
  });

  elements.loginForm.addEventListener("submit", (event) => handleAuthSubmit(event, "login"));
  elements.signupForm.addEventListener("submit", (event) => handleAuthSubmit(event, "signup"));
  elements.sellForm.addEventListener("submit", handleSellSubmit);
}

async function init() {
  loadBooks();
  await enrichBooksWithCovers();
  renderAll();
  registerEvents();
  setView("home");
  setAuthMode("login");
}

init();
