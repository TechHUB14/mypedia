import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./components/Home";
import { Birds } from "./components/Birds";

const App = () => {
return (
<Router>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/birds" element={<Birds />} />
</Routes>
</Router>
);
};


export default App;