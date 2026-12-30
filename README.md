CodeAlpha_EventRegistration
An EventRegistration system helps users to create manage view delete the events 

Technologies used
Node.js
Express
MySQL
HTML and JavaScript
Database setup
create table users(
     id int  primary key auto_increment,
     name varchar(100) not null ,
     email varchar(200) unique not null 
);
create table events(
	id int primary key auto_increment,
    title varchar(200) not null,
    description longtext,
    event_date datetime not null,
    location varchar(200) not null
);
create table registrations(
    id int primary key auto_increment,
    user_id int not null,
    event_id int not null,
    registered_at timestamp  default current_timestamp,
    foreign key(user_id)references users(id),
    foreign key(event_id)references events(id),
    unique(user_id,event_id)
);
How to run
Run npm install.
Create a .env file containing DB_PASSWORD=your_password.
Run npm start.
Open http://localhost:3000.
The app connects to MySQL on localhost as root. Change this in server.js if your setup is different.

Routes
Method	Route	What it does
GET    /api/events  Retrives the all events
GET    /api/events/:id  Retrives the event by an Id 
POST   /api/registrations  Register for an event 
GET    /api/users/:id/registrations Retrive all registrations of an user
DELETE /api/registrations/:id Deletes the with an Id 
