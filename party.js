
var express = require('express');
var app = express();
var guestResponse = require('./models/guest-response.js').getResponse;

app.use(require('body-parser')());

var responses = [];

var hour = Date.now.hour;
var greeting = hour < 12 ? "Good Morning" : "Good Evening";

//set up handlebars view engine
var handlebars = require('express-handlebars')
.create({defaultLayout: null});
app.engine('handlebars',handlebars.engine);
app.set('view engine', 'handlebars');

app.use(express.static(__dirname + '/public'));

app.get('/', function(req, res){
  res.render('home',{greeting : greeting});
});

app.get('/rsvpform', function(req, res){
  res.render('rsvpform');
});

app.post('/rsvpform', function(req, res){
  var resp = guestResponse(req.body.name,req.body.email,req.body.phone,req.body.willAttend);
  responses.push(resp);
  res.render('thanks',{response : resp});
});

app.get('/list',function(req,res){
  res.render('list',{responses: responses.filter(function(x) { return x.willAttend;})});
});

app.listen(8080);