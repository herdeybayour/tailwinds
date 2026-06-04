import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import DessertShop from "./pages/DessertShop"



function App(){

    return(

<Router>
    <Routes>
        <Route path="/" element={<DessertShop/>}/>
    </Routes>
</Router>

    )
}

export default App