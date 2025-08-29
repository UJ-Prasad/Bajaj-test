const express = require("express");
const app = express();
app.use(express.json());
const bfhlRoute = require("./routes/route");
app.use("/bfhl", bfhlRoute);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
