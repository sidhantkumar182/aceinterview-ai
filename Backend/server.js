
require("dotenv").config();

// DNS configuration (not required for Render)
// const dns = require("dns");
// dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = require("./src/app");
const connectToDB = require("./src/config/database");

const PORT = process.env.PORT || 3000;

connectToDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
