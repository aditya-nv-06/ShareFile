import {  useContext } from 'react'
import Card from './components/Card'
import Logout from './components/Logout'
import { Usercontext } from './UserProvider'
import { useNavigate } from 'react-router'

function App() {
   const {user,update} = useContext(Usercontext)

  return (
   <> 
        <HomeContent/>
    </>
   
  )
}


function HomeContent() {
  const { user, update } = useContext(Usercontext); 
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to Home Page</h1>
            <p className="text-lg text-gray-600">Logged in as: <span className="font-semibold text-blue-600">{user}</span></p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={()=>{
                navigate("/post")
              }}
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200/70 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Create post
            </button>
            <div className="inline-flex">
              <Logout user={user}/>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card />
        </div>
      </div>
    </div>
  );
}

export default App
