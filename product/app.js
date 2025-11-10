const express = require('express');
const app = express();
const port  =  2000;
const path = require("path");
const db = require('./config/db');
const contactRoutes = require('./routes/contactRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const userRoutes = require("./routes/userRoutes");
const eventRoutes = require("./routes/eventRoutes.js");
const feedRoutes = require('./routes/feedRoutes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.get("/", (req,res)=>{
    res.render("mainpage");
    });

    app.get('/events', (req, res) => {
        res.render('events'); 
      });

      app.get('/gallery', (req, res) => {
        res.render('gallery'); 
      });

      app.get('/feedback', (req, res) => {
        res.render('feedback'); 
      });
      app.get('/feed', (req, res) => {
        res.render('feed'); 
      });

      app.get('/login', (req, res) => {
        res.render('login'); 
      });

      
      app.get('/Service3', (req, res) => {
        res.render('Service3'); 
    });

    app.get('/Service1', (req, res) => {
      res.render('Service1'); 
  });

  app.get('/Service2', (req, res) => {
    res.render('Service2'); 
});
app.get('/Service5', (req, res) => {
  res.render('Service5'); 
});

app.get('/Service4', (req, res) => {
  res.render('Service4'); 
});
app.get('/article1', (req, res) => {
  res.render('article1'); 
});

app.get('/article2', (req, res) => {
  res.render('article2'); 
});

app.get('/article3', (req, res) => {
  res.render('article3'); 
});
app.get('/feed', (req, res) => {
  res.render('feed'); 
});

app.get('/view-event', (req, res) => {
  res.render('view-event'); 
});








      app.get('/signup', (req, res) => {
        res.render('signup'); 
      });
      // app.get("/event", (req, res) => {
      //   res.render("event"); 
      // });
      




      app.use('/',contactRoutes);
      app.use('/',feedbackRoutes);
      app.use('/', userRoutes);
      app.use("/", eventRoutes);
      app.use('/',feedRoutes);
      




const start = async () =>{
    await db.connect();
    
    app.listen(port,() =>{
    
      console.log(`Server is running on port  http://localhost:${port}`);
    });
}

start();
