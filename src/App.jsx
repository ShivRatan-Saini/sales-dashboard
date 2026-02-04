import { useEffect, useState } from "react"
import Sidebar from "./components/layout/Sidebar"
import Dashboard from "./pages/Dashboard"
import Headers from "./components/layout/Header"

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [darkTheme, setDarkTheme] = useState(false);

  useEffect(()=>{
    if(darkTheme){
      document.documentElement.classList.add('dark')
    }else{
      document.documentElement.classList.remove('dark')
    }
  },[darkTheme])

  return (
    <div className="h-screen flex flex-col overflow-x-hidden ">
       <Headers onMenuClick={()=>setIsSidebarOpen(!isSidebarOpen)}/>


      <div className="flex  flex-1 overflow-hidden ">
       {isSidebarOpen && <Sidebar onSetDarkTheme={()=>setDarkTheme(!darkTheme)} darkTheme={darkTheme}/>}
        <div className="flex-1 overflow-y-auto overflow-x-hidden pr-6">
             <Dashboard/>
        </div>
     
      </div>
    </div>
  )
  
}

export default App
