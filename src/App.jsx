import './App.css'
import Card from './components/Card'
import Themebtn from './components/Themebtn'
import { ThemeProvider } from './context/ThemeContext'
import { useState, useLayoutEffect } from 'react'

function App() {
  const [themeMode, setThemeMode] = useState("light")
  const darkTheme = () => {
    setThemeMode("dark")
  }
  const lightTheme = () => {
    setThemeMode("light")
  }
  useLayoutEffect(() => {

    document.querySelector('html').classList.remove("dark", "light")
    document.querySelector('html').classList.add(themeMode)

  }, [themeMode])


  return (
    <ThemeProvider value={{ themeMode, darkTheme, lightTheme }}>
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <Themebtn />
          </div>

          <div className="w-full max-w-sm mx-auto">
            <Card />
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
