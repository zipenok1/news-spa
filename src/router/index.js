import NewsDetails from "../page/NewsDetails";
import Home from "../page/home";
import News from "../page/news";


export const publicRoutes = [
    {path: '/', component: Home, exact: true},
    {path: '/news/:id', component: News, exact: true},
    {path: '/details/:id', component: NewsDetails, exact: true},
]