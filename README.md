GameWorld
GameWorld is a gaming e-commerce website developed for a Web Design and
Development project. It provides a product catalogue, individual product
pages, a browser-based shopping cart, checkout and supporting
information pages.

The application is built with Node.js, Express, Express
Handlebars and Bootstrap 5, with additional styling in a custom
CSS stylesheet.
Features
- Home page -- introduces the GameWorld store.
- Shop catalogue -- displays products loaded from a JSON data
  file.
- Product details -- provides an individual page for each product.
- Shopping cart -- allows users to add products, change quantities
  and remove items.
- Cart persistence -- stores cart contents in the browser's
  localStorage.
- Checkout form -- collects delivery details and displays a
  submission confirmation.
- Contact page -- provides contact information and a contact form.
- Login and registration pages -- provide account form interfaces,
  including a registration password-match check.
- About Us page -- describes the store.
- Responsive layout -- uses Bootstrap's grid and utility classes
  alongside custom CSS.
- Shared page layout -- reuses Handlebars partials for the page
  head, navigation and footer.
Technologies
- Node.js
- Express 5
- Express
  Handlebars
- Bootstrap 5.3.8
- HTML5
- CSS3
- JavaScript
- JSON
Getting started
Prerequisites
Install Node.js and npm.
Installation
1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Install the project dependencies:
   npm install
Run the application
Start the Express server:
node app.js
When the server starts successfully, open:

http://localhost:3000

The application uses port 3000, which is configured in app.js.
Project structure
KajubiWebDandDProject/
├── app.js
├── data/
│   └── products.json
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   └── Placeholder.svg
│   └── js/
│       └── cart.js
├── views/
│   ├── layouts/
│   │   └── default.hbs
│   ├── partials/
│   │   ├── _head.hbs
│   │   ├── _nav.hbs
│   │   └── _footer.hbs
│   ├── 404.hbs
│   ├── aboutUs.hbs
│   ├── cart.hbs
│   ├── checkout.hbs
│   ├── contact.hbs
│   ├── index.hbs
│   ├── login.hbs
│   ├── product.hbs
│   ├── register.hbs
│   └── shop.hbs
├── package.json
└── package-lock.json
Product catalogue
Product information is stored in data/products.json. Each product
includes:
- id -- unique product identifier.
- name -- product name.
- category -- product category.
- description -- product description.
- price -- product price in euro.
- image -- path to the product image, relative to the public
  directory.
- alt -- alternative text for the product image.
To add or edit products, update the JSON array in data/products.json.
Keep product IDs unique and ensure each image path points to an image
available under public.

The shop page reads the product list from this file. Individual product
pages use the product ID in the URL.
Shopping cart
The shopping cart is implemented in public/js/cart.js.
- Cart contents are stored in the visitor's browser using
  localStorage.
- The cart stores product IDs and quantities.
- Product names, prices and image paths are retrieved from the
  server's product catalogue through the /api/products endpoint.
- Users can add items, update quantities and remove items.
- The navigation cart count is updated as the cart changes.
The cart is browser-based. Its contents are not stored in a server-side
database and are specific to the browser in which the user is shopping.
Main routes
  Route             Description
  /               Home page
/shop           Product catalogue
/product/:id    Individual product details
/cart           Shopping cart
/checkout       Checkout form
/aboutUs        About Us page
/contact        Contact page
/login          Login form
/register       Registration form
/api/products   Returns the product catalogue as JSON

The contact, login, registration and checkout forms currently
demonstrate form submission and server-side responses. Submitted form
details are logged by the Express application; this project does not
currently implement a database-backed account system, order management
or payment processing.
Styling and layout
The shared Handlebars layout is located at views/layouts/default.hbs.
Reusable partials are stored in views/partials/.
- views/partials/_head.hbs contains the page metadata and stylesheet
  links.
- views/partials/_nav.hbs contains the navigation bar.
- views/partials/_footer.hbs contains the footer.
The custom stylesheet is public/css/styles.css. Bootstrap is loaded
from its CDN and is used for responsive grid layouts, form controls,
navigation behaviour and utility classes.
Notes
- The application is a coursework project and is intended for local
  development.
- Form submissions are demonstrations; do not enter real personal or
  payment information.
- Product images must be placed inside the public directory and
  referenced using public URL paths.
