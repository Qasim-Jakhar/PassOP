import React from 'react'
import { useState, useEffect, useRef } from 'react'
import CopyIcon from './CopyIcon'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const [show, setShow] = useState(true)
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])
  const ref = useRef()
  const passRef = useRef()

  useEffect(() => {
    let password = localStorage.getItem("Passwords")
    if (password) {
      setPasswordArray(JSON.parse(password))
    }
  }, [])

  const copyText = (text) => {
    toast('Copied to Clipboard', {
      position: "bottom-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });

    navigator.clipboard.writeText(text)
  }

  
  const savePassword = () => {
    if (form.password != "" && form.site != "" && form.username != "") {
      setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
      localStorage.setItem("Passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
      setform({ site: "", username: "", password: "" })
      toast('New Password saved', {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }
    else{
      toast('Please enter the values', {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    }

  }

  const editPassword = (id) => {
    setform(passwordArray.filter(i => i.id === id)[0])
    setPasswordArray(passwordArray.filter(item => item.id !== id))
  }


  const deletePassword = (id) => {
    let c = confirm("Do you want to delete this password")
    if (c) {
      setPasswordArray(passwordArray.filter(item => item.id !== id))
      localStorage.setItem("Passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
      toast('Password Deleted', {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }

  }



  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }


  return (
    <div className='manager'>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="Bounce"
      />

      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem 4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#c9ffd0,transparent)]"></div></div>
      <div className="md:mycontainer py-20 md:px-40 px-0 min-h-[89vh]">
        <h1 className='font-bold text-4xl text-center'><span className="text-green-700">
          &lt;
        </span>
          Pass
          <span className="text-green-700">
            OP/&gt;
          </span></h1>
        <p className='text-green-900 text-center'>Your own Password Manager</p>
        <div className=" flex flex-col items-center text-black p-4 gap-5">
          <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='w-full p-3 py-1 bg-[#f8fffc] focus:bg-white border-green-400 border outline-green-500 rounded-full' type="text" name="site" id="" />
          <div className="flex flex-col md:flex-row w-full gap-4">
            <input value={form.username} onChange={handleChange} placeholder='Enter username' className='md:w-2/3 w-full p-3 py-1 bg-[#f8fffc] focus:bg-white border-green-400 border outline-green-500 rounded-full' type="text" name="username" id="" />
            <div className="flex gap-3 relative w-full md:w-1/3">

              <input value={form.password} ref={passRef} onChange={handleChange} placeholder='Enter password' className='w-full p-3 py-1 bg-[#f8fffc] focus:bg-white border-green-400 border outline-green-500 rounded-full ' type={show ? "password": "text"} name="password" id="" />
              <span onClick={()=>{setShow(!show)}} className="cursor-pointer absolute right-3">
                {show ?
                  <lord-icon ref={ref}
                    src="https://cdn.lordicon.com/dicvhxpz.json"
                    trigger="hover"
                    colors="primary:#0a5c49,secondary:#107c91"
                  >
                  </lord-icon>
                  :
                  <img ref={ref} className='pt-0.3' src="hide.svg" alt="hide" />
                }
              </span>
            </div>
          </div>
          <button onClick={savePassword} className="flex justify-center items-center w-fit py-1 px-3 gap-2 text-slate-900 font-medium rounded-full cursor-pointer border border-green-500 bg-green-400 ">
            <lord-icon
              src="https://cdn.lordicon.com/vjgknpfx.json"
              trigger="hover"
              state="hover-swirl"
              colors="primary:#0a5c49,secondary:#107c91"
            >
            </lord-icon>
            Save Password
          </button>
        </div>

        <div className="passwords">
          <h1 className='font-semibold w-full pt-10 pb-3  text-xl'>Your Passwords</h1>
          {passwordArray.length === 0 && <div>No password to show</div>}
          {passwordArray.length != 0 &&
            <table className="table-auto rounded-xl overflow-hidden md:w-full w-screen mb-5">
              <thead className='bg-green-700 text-white'>
                <tr className='flex justify-between gap-5 overflow-auto md:w-full w-screen px-10 py-2'>
                  <th className='py-2'>Site-Name</th>
                  <th className='py-2'>Username</th>
                  <th className='py-2'>Password</th>
                  <th className='py-2'>Actions</th>
                </tr>
              </thead>
              <tbody className='bg-green-100'>

                {passwordArray.map((item, index) => {
                  return <tr key={index} className='flex justify-between overflow-auto md:w-full w-screen md:px-10 px-1 py-2'>

                    <td className='py-2 flex justify-center items-center gap-3 md:px-0 pr-3'>
                      <a href={item.site} target='_blank'>{item.site}</a>
                      <span onClick={() => copyText(item.site)}> <CopyIcon size={30} /></span>
                    </td>

                    <td className='py-2 flex justify-center items-center gap-3 pr-3 md:px-0'>
                      {item.username}
                      <span onClick={() => copyText(item.username)}> <CopyIcon size={30} /></span>
                    </td>

                    <td className='py-2 flex justify-center items-center gap-3 pr-3 md:px-0'>
                      {"*".repeat(item.password.length)}
                      <span onClick={() => copyText(item.password)}> <CopyIcon size={30} /></span>
                    </td>

                    <td className='text-center py-2 flex items-center justify-center gap-3'>
                      <span onClick={() => editPassword(item.id)} className='cursor-pointer'>
                        <lord-icon
                          src="https://cdn.lordicon.com/exymduqj.json"
                          trigger="hover"
                          style={{ "width": "25px", "height": "25px" }}
                        >
                        </lord-icon>
                      </span>
                      <span onClick={() => deletePassword(item.id)} className='cursor-pointer'>
                        <lord-icon
                          src="https://cdn.lordicon.com/jzinekkv.json"
                          trigger="hover"
                          style={{ "width": "25px", "height": "25px" }}
                        >
                        </lord-icon>
                      </span>
                    </td>
                  </tr>
                })}

              </tbody>
            </table>
          }
        </div>
      </div>
    </div>
  )
}

export default Manager
