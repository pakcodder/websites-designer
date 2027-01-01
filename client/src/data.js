export const categories = { 'Business': 'briefcase-business', 'Online Store': 'shopping-cart', 'Education': 'graduation-cap', 'Portfolio': 'user-round', 'Web Apps': 'app-window', 'Restaurant': 'utensils', 'Healthcare': 'heart-pulse', 'Real Estate': 'house', 'Travel': 'plane', 'Fitness': 'dumbbell', 'News & Blog': 'newspaper', 'Finance': 'landmark', 'Mobile Apps': 'smartphone', 'Events': 'party-popper' };
// Har category: [tafseel, "naam|naam|naam"]. Naya naam | ke saath jorein.
export const projects = {
  "Business": ["Business ke liye professional hal.",
    "Company Website|Landing Page|Corporate Portal|CRM System|HR Management|Payroll System|Inventory Manager|Attendance System|Lead Tracker|Project Manager|Meeting Scheduler|Document Manager|Client Portal|Help Desk|Survey System|Quotation Maker|Asset Tracker|Visitor Management|Recruitment Portal|Office Dashboard|Vendor Portal|Complaint System"],
  "Online Store": ["Online bikri ke liye.",
    "E-commerce Store|Admin Panel|Clothing Store|Electronics Store|Grocery Store|Book Store|Shoe Store|Jewellery Store|Furniture Store|Cosmetics Shop|Mobile Shop|Toy Store|Pet Shop|Sports Shop|Gift Shop|Multi Vendor Market|Wholesale Portal|Auction Website|Coupon Website|Order Tracking|Point of Sale|Product Catalog"],
  "Education": ["Taleemi idaron ke liye.",
    "School Website|Student Management System|College Portal|University Website|Online Quiz System|Exam Result Portal|Library Management|Fee Management|Attendance Portal|Online Admission|E-Learning Platform|Academy Website|Madrasa Management|Timetable Maker|Teacher Portal|Parent Portal|Hostel Management|Transport Tracking|Certificate Verification|Homework Portal|Digital Notice Board|Scholarship Portal"],
  "Portfolio": ["Apna kaam duniya ko dikhayein.",
    "Personal Portfolio|Photography Gallery|Developer Portfolio|Designer Portfolio|Online CV|Artist Gallery|Architect Portfolio|Writer Website|Model Portfolio|Musician Website|Videographer Reel|Freelancer Website|Doctor Profile|Lawyer Profile|Teacher Profile|Coach Website|Makeup Artist Page|Interior Designer Site|Chef Portfolio|Speaker Website|Influencer Page|Calligraphy Gallery"],
  "Web Apps": ["Browser mein chalne wali apps.",
    "Video Website|Booking System|Chat Application|To-Do Manager|Notes App|File Sharing|Social Network|Forum Website|Job Portal|Classified Ads|Music Player|Weather App|URL Shortener|Online Calculator|Form Builder|Kanban Board|Voting System|Ticket Support|Recipe App|Expense Tracker|Password Manager|Image Gallery App"],
  "Restaurant": ["Khane peene ke karobar ke liye.",
    "Restaurant Website|Food Ordering App|Table Reservation|Digital QR Menu|Cafe Website|Bakery Website|Pizza Shop|Burger Shop|Biryani House|Sweet Shop|Ice Cream Parlour|Juice Corner|BBQ Restaurant|Catering Service|Cloud Kitchen|Kitchen Order Screen|Restaurant Billing|Waiter App|Food Delivery Tracking|Loyalty Program|Tiffin Service|Food Court Portal"],
  "Healthcare": ["Sehat ke shobe ke liye.",
    "Clinic Website|Pharmacy System|Hospital Management|Doctor Appointment|Patient Records|Lab Report Portal|Blood Bank System|Dental Clinic Site|Eye Clinic Site|Online Consultation|Ambulance Booking|Medical Store Site|Nursing Service|Physiotherapy Center|Vaccination Record|Prescription Maker|Health Blog|Bed Management|Medical Billing|Queue Token System|Veterinary Clinic|Diagnostic Center Site"],
  "Real Estate": ["Property ke karobar ke liye.",
    "Property Listing|Agency Website|Rental Portal|Plot Booking System|Housing Society Site|Builder Website|Project Showcase|Virtual Tour Page|Installment Tracker|Tenant Management|Rent Collection|Maintenance Requests|Property Map Search|Agent Dashboard|Mortgage Calculator|Commercial Listings|Farmhouse Booking|Apartment Website|Construction Tracker|Property Auction|Land Records Manager|Society Billing"],
  "Travel": ["Safar aur sayahat ke liye.",
    "Tour Website|Ticket Booking|Hotel Booking|Car Rental|Travel Agency Site|Umrah Packages Site|Visa Consultancy|Bus Booking|Flight Enquiry Portal|Trip Planner|Travel Blog|Guest House Site|Resort Website|Camping Tours|Northern Areas Guide|City Guide|Ride Booking|Tour Guide Booking|Holiday Deals Page|Travel Gallery|Luggage Tracking|Itinerary Builder"],
  "Fitness": ["Sehatmand zindagi ke karobar ke liye.",
    "Gym Website|Membership System|Trainer Booking|Workout Planner|Yoga Studio Site|Sports Club Site|Class Schedule App|Diet Consultancy Site|Fitness Blog|Martial Arts Academy|Swimming Club Site|Cricket Academy|Football Club Site|Fitness Shop|Attendance Check-in|Progress Tracker|Online Coaching|Marathon Registration|Equipment Manager|Indoor Court Booking|Tournament Manager|Zumba Studio Site"],
  "News & Blog": ["Khabron aur tehreeron ke liye.",
    "News Portal|Blog Website|Online Magazine|Tech Blog|Sports News|Business News|Local News Site|Urdu News Portal|Newsletter System|Editorial Dashboard|Video News|Podcast Website|Book Review Blog|Food Blog|Fashion Blog|Lifestyle Blog|Islamic Articles Site|Poetry Website|Photo Journal|Press Release Portal|Community Board|Knowledge Base"],
  "Finance": ["Hisaab kitaab aasaan banayein.",
    "Accounting System|Invoice Maker|Expense Manager|Budget Planner|Loan Calculator|Committee Manager|Zakat Calculator|Tax Calculator|Ledger Book|Cash Flow Dashboard|Billing System|Receipt Generator|Salary Slip Maker|Installment Manager|Currency Converter|Investment Tracker|Donation Portal|Fund Raising Site|Insurance Agency Site|Consultancy Website|Profit Loss Reports|Utility Bill Tracker"],
  "Mobile Apps": ["Android aur iPhone ke liye app.",
    "Business App|Delivery App|Shopping App|Taxi App|School App|Clinic App|Restaurant App|Chat App|Attendance App|Fitness App|Prayer Times App|Quran Reader App|News App|Booking App|Wallet Tracker App|Grocery App|Property App|Event App|Notes Mobile App|Salon App|Driver App|Field Staff App"],
  "Events": ["Taqreebat ke liye.",
    "Wedding Website|Event Booking|Marriage Hall Site|Digital Invitation|Conference Website|Exhibition Portal|Concert Tickets|Birthday Invitation|Event Planner Site|Catering Booking|Decoration Service|Photographer Booking|Seminar Registration|Sports Event Site|Charity Event Page|Festival Website|Guest List Manager|QR Entry Pass|Countdown Page|Vendor Directory|Aqeeqah Invitation|Alumni Meetup Page"]
};
// Technology wali categories
Object.assign(categories, {"HTML5": "code-xml", "CSS3": "palette", "JavaScript": "braces", "React": "atom", "Node.js": "server", "Express": "route", "MongoDB": "leaf", "SQL": "database", "Git": "git-branch", "GitHub": "git-fork"});
Object.assign(projects, {
  "HTML5": ["Saaf aur search engine ke liye achhe pages.",
    "Personal Page|Online Resume|Business Card Site|Product Page|Event Page|Menu Page|Contact Page|Documentation Site|Email Template|Survey Form|Registration Form|Photo Album|Video Page|Recipe Page|FAQ Page|Pricing Page|Coming Soon Page|404 Page|Brochure Website|Newsletter Page|Biography Page|Directory Page"],
  "CSS3": ["Khoobsurat aur har screen par fit design.",
    "Responsive Redesign|Animated Landing Page|Glass UI Kit|Dark Theme Setup|Card Gallery|Pricing Tables|Navigation Menus|Sidebar Layout|Hero Section|Button Library|Loading Animations|Form Styling|Dashboard Layout|Magazine Layout|Portfolio Grid|Image Slider Design|Hover Effects|Print Stylesheet|Email Styling|Invoice Design|Profile Cards|Footer Designs"],
  "JavaScript": ["Interactive website jo foran jawab de.",
    "Calculator App|To-Do App|Quiz Game|Digital Clock|Stopwatch Timer|Image Slider|Form Validation|Shopping Cart|Search Filter|Expense Tracker|Notes App|Weather Widget|Memory Game|Tic Tac Toe|Typing Test|Password Generator|Unit Converter|Age Calculator|Drawing Board|Calendar App|Countdown Timer|Snake Game"],
  "React": ["Tez aur aasani se barhne wali apps.",
    "React Dashboard|Single Page Website|Store Front|Admin Interface|Social Feed|Chat Interface|Task Board|Movie Browser|Recipe Finder|Job Board|Booking Interface|Learning Platform UI|Finance Dashboard|Portfolio App|Blog Frontend|Multi Step Form|Data Table App|Music Player UI|Property Search UI|Food Menu App|Team Directory|Settings Panel"],
  "Node.js": ["Tez server, APIs aur real time features.",
    "REST API Server|Chat Server|File Upload Service|Email Sending Service|Login Service|Notification Server|URL Shortener API|Payment Integration|Report Generator|PDF Maker Service|Image Resize Service|Scheduled Jobs|Webhook Handler|SMS Gateway Link|Live Score Server|Order Processing|Backup Service|Log Viewer|API Gateway|Data Import Tool|Command Line Tool|Queue Worker"],
  "Express": ["Saaf aur sambhalne mein aasaan backend.",
    "Blog API|Store API|School API|Clinic API|Booking API|Inventory API|User Management API|Comment System API|Rating System API|Search API|Contact Form API|Authentication API|Role Permission System|Admin API|Mobile App Backend|Subscription API|Feedback API|Ticket System API|Delivery API|Invoice API|News API|Gallery API"],
  "MongoDB": ["Lachakdaar data: users, orders aur products.",
    "User Database|Product Catalog DB|Order Management DB|Blog Content DB|Chat History Store|Student Records DB|Patient Records DB|Inventory Database|Booking Records|Event Database|Property Database|Menu Database|Customer Database|Review Storage|Activity Logs|Analytics Store|Job Listings DB|Library Database|Member Database|Settings Store|Media Library DB|Survey Results DB"],
  "SQL": ["Hisaab aur records ke liye mazboot.",
    "Accounting Database|Payroll Database|Banking Practice System|School Result System|Hospital Database|Sales Reporting|Stock Ledger|Attendance Records|Fee Records|Employee Database|Supplier Database|Invoice Database|Reservation System DB|Loan Records|Tax Records|Warehouse Database|Ticket Database|Voting Records|Rental Records|Purchase System|Audit Reports|Migration Project"],
  "Git": ["Purana version wapas lana aur team mein kaam karna.",
    "Repository Setup|Branching Strategy|Team Workflow Setup|Code History Cleanup|Merge Conflict Help|Release Tagging|Commit Guidelines|Git Hooks Setup|Project Migration|Monorepo Setup|Ignore File Setup|Version Rollback|Code Review Flow|Hotfix Process|Changelog Setup|Backup Strategy|Submodule Setup|Access Planning|Team Training Guide|Semantic Versioning|Large File Setup|Deployment Branches"],
  "GitHub": ["Free hosting aur team ke saath kaam.",
    "GitHub Pages Website|Portfolio Publishing|Actions Automation|Auto Deploy Setup|Project README|Issue Templates|Pull Request Flow|Project Board|Release Publishing|Documentation Wiki|Organization Setup|Security Alerts Setup|Dependabot Setup|Custom Domain Setup|Code Testing Workflow|Contribution Guide|Repository Cleanup|Profile Page Design|Package Publishing|Discussion Setup|Branch Protection|Open Source Launch"]
});
export const items = Object.entries(projects).flatMap(([cat, [text, names]]) =>
  names.split('|').map(title => ({ id: cat + ':' + title, cat, title, text })));
export const colors = { 'Business': '#067a4f,#0bc5a0', 'Online Store': '#e8590c,#fcc419', 'Education': '#1c7ed6,#22d3ee', 'Portfolio': '#5f3dc4,#e879f9', 'Web Apps': '#3b2f9e,#4c8ef5', 'Restaurant': '#c92a2a,#ff8787', 'Healthcare': '#0c8599,#63e6be', 'Real Estate': '#2b4c7e,#74c0fc', 'Travel': '#0b7285,#a5d8ff', 'Fitness': '#a61e4d,#ff922b', 'News & Blog': '#343a40,#868e96', 'Finance': '#2b8a3e,#c0eb75', 'Mobile Apps': '#862e9c,#ff6bcb', 'Events': '#d6336c,#ffd43b' };
export const gradient = c => `linear-gradient(135deg,${colors[c]})`;
Object.assign(colors, {"HTML5": "#c2410c,#fb923c", "CSS3": "#1d4ed8,#38bdf8", "JavaScript": "#a16207,#facc15", "React": "#0e7490,#22d3ee", "Node.js": "#166534,#4ade80", "Express": "#374151,#9ca3af", "MongoDB": "#065f46,#34d399", "SQL": "#5b21b6,#a78bfa", "Git": "#b91c1c,#f87171", "GitHub": "#111827,#6b7280"});

