	                                                      Smart Robot Monitoring Simulator

A real-time IoT Robot Monitoring Simulator built using Node.js, Express, JWT Authentication, and a simulated robot data generator. The system monitors robot health metrics such as dust levels, battery status, WiFi strength, and cleaning activity, while providing AI-based health insights through a dashboard.

       Features:
 
              User Authentication
              User Signup
              OTP Verification
              Secure Login using JWT Tokens
              Password Hashing with bcrypt
              Robot Simulation

              
       Simulates:
              Dust Sensor Values
              Battery Percentage
              WiFi Signal Strength
              Cleaning Status
              Automatically sends telemetry data every 2 seconds
              Real-Time Monitoring
              Current Robot Status
              Dust Levels
              Battery Monitoring
              WiFi Signal Monitoring
              Cleaning Activity Tracking
              AI Health Monitoring



       Calculates:

             	Robot Health Score
													Robot Condition Status
													Maintenance Insights


							Example Insights:

														Battery critically low
														High dust detected
														Weak WiFi signal
														Robot shutdown detected
 
	
						Technology Stack

														Backend
														Node.js
														Express.js
														Authentication
														JWT (JSON Web Token)
														bcryptjs
														Communication
														REST APIs
														Axios
														Frontend
														HTML
														CSS
														JavaScript Dashboard
														
														
						Storage
														JSON File Storage (users.json)

	
						Project Structure
														project/
														│
														├── Backend/
														│   ├── server.js
														│   ├── robotSimulator.js
														│   └── users.json
														│
														├── Dashboard/
														│   ├── login.html
														│   ├── dashboard.html
														│   ├── styles.css
														│   └── script.js
														│
														├── package.json
														└── README.md
