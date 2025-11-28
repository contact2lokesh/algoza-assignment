import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import ShowLogsPage from './pages/ShowLogsPage'
function App() {
  return (
    <>
      <div>
        <Header/>
      </div>
      <main>
        <Routes>
          <Route path='/' element={<ShowLogsPage/>} />
        </Routes>
      </main>
    </>
  )
}

export default App
