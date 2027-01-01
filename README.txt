PakCodder (React + Express + MongoDB)

COMPUTER PAR (is folder mein cmd kholein)
  npm run setup     (sirf pehli dafa)
  npm run dev
  Website: http://localhost:5173
  Admin:   http://localhost:5000/admin
           Username kuch bhi, password server/.env mein ADMIN_PASSWORD
  Data MongoDB Compass mein "pakcodder" database mein.

ONLINE (Render + MongoDB Atlas)
  1. Atlas par free cluster, database user banayein, connection string copy karein.
     Network Access mein Render ke outbound IPs allow karein.
  2. Yeh folder GitHub ki nayi repository mein dalein (.env aur node_modules nahi).
  3. Render: New > Web Service > repository chunein
       Build Command:  npm run render-build
       Start Command:  npm start
       Environment:    MONGODB_URI, JWT_SECRET (lamba random text),
                       ADMIN_PASSWORD (mazboot), NODE_ENV=production
