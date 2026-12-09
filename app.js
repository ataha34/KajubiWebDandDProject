// load express
const express = require('express');
// load handlebars
const exphbs = require('express-handlebars');

// instantiate express
const app = express();

const PORT = 3000;

// configure express to use handlebars as templating engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    // use this layout by default - if you have different layout
    // for say home page - you can toggle this in your code
    defaultLayout: 'default',
    // set location of layouts
    layoutsDir: 'views/layouts',
    // set location of partials - header, footer, etc
    partialsDir: 'views/partials',
    // helpers are small functions you can call from a template
    // e.g. {{euro price}} turns 12.5 into €12.50
    helpers: {
      euro: (amount) => '€' + Number(amount).toFixed(2),
    },
  })
);

// load the product catalogue from a JSON file
// each product has: id, name, description, price, image, alt
const products = require('./data/products.json');
// set the view engine to handlesbards
app.set('view engine', 'hbs');
// where to find all of the view
app.set('views',  'views');


// where to find static files - css, images, js

app.use(express.static('public'));
//new line to make form functional - may or may not remove
app.use(express.urlencoded({extended: true}));

// home page or home route
app.get('/', (req, res) => {

  // set active for navigation - Added const to state pending removal 
  const state = { home: true };
  // set specifics for <head> - Added const to head pending removal
  const head = { title: "Home" };
  // pass object to to render in "index"
  res.render('index', {state, head});
  // send this to terminal where node app is running
  console.log('home')

});

// aboutUs route
app.get('/aboutUs', (req, res) => {
  //make the variables local, will see if probable. delete or keep pending
  const state = { aboutUs: true };
  const head = { title: "About Us"};

  res.render('aboutUs', {state, head});
  console.log('aboutUs')

}); 

// contact route
app.get('/contact', (req, res) => {
    //added const to state and head pending removal
    const state = { contact : true };
    const head = { title: "Contact" };

    res.render('contact', { state, head});
    console.log('contact')
  });

//contact form submission
app.post('/contact', (req, res) => {
  const state = { contact: true };
  const head = { title: "contact" };

  console.log("Contact form submitted:");
  console.log(req.body);

  res.render('contact', { state, head, success: true });
});

//login route
app.get('/login', (req, res) => {
    //added const to state and head pending removal
    const state = { login : true };
    const head = { title: "Login" };
    res.render('login', { state, head});
    console.log('login')
  });
//login form
app.post('/login', (req, res) => {
  const state = { login: true };
  const head = { title: "login "};

  console.log("Contact form submitted:");
  console.log(req.body);

  res.render('login', { state, head, message: "Login details submitted successfully."});
});

//Register route
app.get('/register', (req, res) => {
    //added const to state and head pending removal
    const state ={register : true};
    const head = {title:"Register"};

    res.render('register', { state, head});
    console.log('register')
  });
//register form
app.post('/register', (req, res) => {
  const state = { register: true };
  const head = { title: "register "};

  if (req.body.password !== req.body.confirmPassword) {
    return res.status(400).render('register', { state, head, error: "Passwords do not match. Please enter matching passwords."});
  }

  res.render('register', { state, head, message: "Registration details submitted successfully."});

  console.log("Contact form submitted:");
  console.log(req.body);
});

// shop route - lists every product
app.get('/shop', (req, res) => {
  //added const to state and head pending removal
  const state = { shop: true };
  const head = { title: 'Shop' };
  // pass the whole products array to the "shop" view
  // the view loops over it with {{#each products}}
  res.render('shop', { state, head, products });
});

// product detail route - :id is a route parameter
// e.g. /product/3 gives req.params.id === '3'
app.get('/product/:id', (req, res) => {
  // find the one product whose id matches the URL
  const product = products.find((p) => p.id === req.params.id);

  // no match - send a 404 page instead
  if (!product) {
    const head = { title: 'Product not found' };
    return res.status(404).render('404', { head });
  }

  const state = { shop: true };
  //const state = {}
  const head = { title: product.name };
  res.render('product', { state, head, product });
});

// cart route - the page itself is mostly empty;
// public/js/cart.js fills it in from localStorage in the browser
app.get('/cart', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Your cart' };
  res.render('cart', { state, head });
});

// checkout route - a starting point for your checkout form
app.get('/checkout', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Checkout' };

  res.render('checkout', { state, head, success: true });
});
//checkout form submission
app.post('/checkout', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Checkout' };

  console.log("Checkout details submitted:");
  console.log(req.body);

  res.render('checkout', { state, head, success: true });
});


// sends the product list as JSON so cart.js can look up
// names, prices and images for the ids stored in the cart
// e.g. GET /api/products returns the whole products array
// this is not rendered instead it returns data to the browser in JSON format
app.get('/api/products', (req, res) => {
  res.json(products);
});



// Start the server
// this code will give an error if the port is already in use,
//  for example if you have another terminal running the app

app.listen(PORT, (error) => {
  // error is only set if the server could not start
  if (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Is the app already running in another terminal?`);
    } else {
      console.error('Server failed to start:', error.message);
    }
    process.exit(1); // stop the program with a "failed" exit code
  }

  console.log(`Server is running on http://localhost:${PORT}`);
});