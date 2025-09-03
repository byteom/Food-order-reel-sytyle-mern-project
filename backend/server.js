//start the server
import app from "./src/app.js"
import connectdb from "./src/db/db.js"


const PORT = process.env.PORT || 3000;

connectdb()

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
