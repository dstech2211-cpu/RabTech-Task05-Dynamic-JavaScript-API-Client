# RabTech Internship – Task 05
## Dynamic JavaScript DOM Logic & RESTful API Client

### Project overview
A responsive product browser powered by the public Fake Store API. It demonstrates ES modules, async/await, fetch, dynamic DOM rendering, search, category filters, sorting, localStorage caching, cart persistence, loading skeletons and error handling.

### File structure
```text
RabTech-Task05-Dynamic-API-Client/
├── index.html
├── style.css
├── README.md
└── js/
    ├── app.js
    └── api.js
```

### Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Run `index.html` using the VS Code Live Server extension. ES modules should be served over HTTP, not opened as a `file://` URL.
4. Keep an internet connection active because products come from Fake Store API.

### Features
- `api.js`: reusable fetch helper, timeout, HTTP/network error handling, API functions.
- `app.js`: application state, async loading, dynamic DOM, search, category filter, sort, localStorage cache and cart.
- Search updates without reloading the page.
- Category tabs and sorting update the visible product list.
- Cached product data expires after five minutes.
- Cart contents persist in localStorage.
- Loading skeleton, retryable error message and empty state.
- Responsive layout for mobile, tablet and desktop.

### API endpoints
- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/categories`

### Validation checklist
- [ ] Products load from the API.
- [ ] Search filters results as you type.
- [ ] Each category tab filters products.
- [ ] Every sort option works.
- [ ] Add to cart updates count and total.
- [ ] Refresh page: cart remains saved.
- [ ] Turn off internet and test the error/retry state.
- [ ] Check mobile and desktop widths.
- [ ] Confirm browser console has no errors.

### Public proof link
After uploading this folder to a public GitHub repository, use:
`https://github.com/YOUR-USERNAME/RabTech-Task05-Dynamic-JavaScript-API-Client`

Do not submit the template URL. Replace it with your actual repository URL.
