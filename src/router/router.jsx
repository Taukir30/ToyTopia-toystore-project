import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import AuthLayout from "../layouts/AuthLayout";
import Register from "../pages/Register";
import Loading from "../components/Loading";
import Details from "../pages/Details";
import AllProducts from "../pages/AllProducts";
import ErrorPage from "../pages/ErrorPage";
import PrivateRoute from "../components/PrivateRoute";
import ForgotPass from "../pages/ForgotPass";
import MyProfile from "../pages/MyProfile";
import MyToys from "../pages/MyToys";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayout,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch('../data.json'),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: '/allproducts',
                element: <AllProducts></AllProducts>,
                loader: () => fetch('../data.json'),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: '/details/:id',
                element: <PrivateRoute>
                            <Details></Details>
                        </PrivateRoute>,
                loader: () => fetch('../data.json'),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: '/profile',
                element: <PrivateRoute>
                            <MyProfile></MyProfile>
                        </PrivateRoute>
            },
            {
                path: '/mytoys',
                element: <PrivateRoute>
                            <MyToys></MyToys>
                        </PrivateRoute>,
                loader: () => fetch('../data.json'),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: '/auth/login',
                Component: Login
            },
            {
                path: '/auth/register',
                Component: Register
            },
            {
                path: '/auth/resetPassword',
                Component: ForgotPass
            }
        ]
    },
    // {
    //     path: '/auth',
    //     Component: AuthLayout,
    //     children: [
    //         {
    //             path: '/auth/login',
    //             Component: Login
    //         },
    //         {
    //             path: '/auth/register',
    //             Component: Register
    //         }
    //     ]
    // },
    {
        path: '/*',
        element: <ErrorPage></ErrorPage>
    }
])