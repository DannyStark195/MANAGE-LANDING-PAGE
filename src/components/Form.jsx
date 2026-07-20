import { useState } from "react"
import CtaBtn from "./CtaBtn.jsx"
export default function Form(){
    const [email, setEmail] = useState('')
   const [error, setError] = useState(null)
    function validateEmail(){
        if (!email.trim()) {
            setError(true)
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError(true)
        }
    }
    function handleChange(e){
        const value = e.target.value
        setEmail(value)
        setError(null)
    }
    function handleSubmit(e){
        e.preventDefault()
        setError(null)
        validateEmail()
    }
    return (
        <form noValidate className="mb-8 text-center" onSubmit={handleSubmit}>
            <label htmlFor="email" className="hidden"></label>
            <input type="text" id="email" name="email" placeholder="Updates in your inbox..."
                    className={`bg-white text-neutral-gray-950 text-md py-3 px-6 mb-3 rounded-full mr-3 focus:outline-offset-0 focus:outline-primary-orange ${error? 'text-red-700 border-1 border-solid border-red-700':''}`}
                    onChange={handleChange}
                    value={email}
            />
            <CtaBtn content={"Go"} onClick={handleSubmit}/>
            <p className={error?"text-red-500 lg:text-start italic block text-sm ml-3 mt-1":"hidden"}>Please inset a valid email</p>
        </form>
    )
}