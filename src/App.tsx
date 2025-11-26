
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { StoresProvider } from './hooks/useStores'
import { UserOverview } from './components/UserOverview'
import { EditUser } from './components/EditUser'

function App() {
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>

      <StoresProvider>
        <UserOverview />
        <EditUser />
      </StoresProvider>
      
    </>
  )
}

export default App
