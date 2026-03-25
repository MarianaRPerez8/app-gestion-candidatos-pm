import App from '../App'
import Login from '../pages/Login'
import Registrer from '../pages/Register'
import Dashboard from '../pages/Dashboard'
let routerApp =[
    {
        path: "/",
        element: <App />
    },
    

    {
        path: "/login",
        element: <Login />
    },

    {
        path: "/registrer",
        element: <Registrer />
    },

    {
         path: "/dashboard",
        element: <Dashboard /> 
    }
]

export default routerApp