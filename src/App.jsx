
import './App.css'
import Article from './component/Article'
import HomePage from './pages/index'
import { GlobalContext } from './context';
import { RouterProvider } from 'react-router-dom';
import { router } from './routers';
function App() {
  const user = {
    username: 'Arfan Salman'
  }
  const value = true;
  return (
    <>
      <GlobalContext.Provider value={user}>
        <RouterProvider router={router} />
      </GlobalContext.Provider>
    </>
  )
}

export default App
