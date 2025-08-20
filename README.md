## Folder Structure
```
|
|
├─ public  
│  │                   
│  ├─ css            
│  │  └─ createSchema.js
|  |  └─ initTables.js
|  |   
│  ├─ images         
│  |   └─ cat.jpg      
│  |   └─ dog.jpg
│  |   └─ hamster.jpg
|  |
|  |
|  ├─ javascript            
│  │  ├─ index.js 
│  │  └─ jobs.js
|  |  └─ loginUser.js
│  │  └─ profile.js  
|  |  └─ registerUser.js
│  │  └─ reviews.js  
|  |  └─ userNavbarToggle.js
|  |
|  |
|  |        
│  ├─ index.html
|  ├─ jobs.html
|  ├─ login.html
|  ├─ profile.html
|  ├─ register.html
|  ├─ reviews.html
|  
|
|
|
|
├─ src
|  |                       
│  ├─ configs                
│  │  └─ createSchema.js
|  |  └─ initTables.js
|  |   
│  ├─ controllers            
│  │  ├─ authController.js  
│  │  └─ jobController.js  
|  |  └─ petController.js
│  │  └─ reviewController.js  
|  |  └─ userController.js
|  |
│  ├─ middleware               
│  │  └─ bcryptMiddleware.js      
│  │  └─ jwtMiddleware.js
|  |
│  ├─ models                 
│  │  ├─ jobModel.js       
│  │  └─ petModel.js      
│  │  └─ reviewModel.js     
│  │  └─ userModel.js   
|  |
│  ├─ routes                 
│  │   ├─ jobRoutes.js       
│  │   ├─ mainRoutes.js    
│  │   └─ petRoutes.js   
│  │   └─ reviewRoutes.js    
│  │   └─ userRoutes.js 
|  |
│  ├─ services
|  |  └─ db.js    
│  │  
|  |              
│  └─ app.js   
|  
├─ .env    
├─ .gitignore     
├─ package-lock.json                                           
├─ package.json              
└─ readme.md           
```

## Run through of how the game works
Users can start jobs to earn points which can be used to adopt pets, users can also submit reviews with ratings of 1-5. The review
will be displayed on the page after submitting and everyone can view it
However, if user is not logged in, they will not be able to do anything but view, they cannot adopt any pets nor start any jobs.
Login is required to play this game.

## Things to do before starting :

* Open up your terminal and type these in to install : 

"npm init" 
"npm install express nodemon dotenv mysql2 bcrypt jsonwebtoken"
"