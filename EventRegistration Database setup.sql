create database event_registration;
use event_registration;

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
select * from users;
select * from events;
select * from registrations;

Insert into events(title,event_date,location)values("Hackthon","2027-05-06 10:00:00","Hyderabad")


