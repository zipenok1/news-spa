import { Routes, Route, Navigate } from "react-router-dom"
import { publicRoutes } from "../router/index.js"

function AppRouter() {
    return (
      <Routes>
          {publicRoutes.map(route =>
              <Route
                  path={route.path}
                  element={<route.component />}
                  key={route.path}
              />
          )}
          <Route path="*" element={<Navigate to="/"/>}/>
      </Routes>
    );
  }
  
  export default AppRouter