import './App.css'
import Footer from './componnents/Footer'
import Manager from './componnents/Manager'
import Navbar from './componnents/navbar'

function App() {

  return (
    <div className='flex flex-col items-stretch relative justify-between'> 
    <Navbar />
    <Manager />
    <Footer/>
    </div>
  )
}

export default App
