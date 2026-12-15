import React,{useState} from 'react'

const Password = () => {
    const [password, setPassword] = useState('');
    const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
    <input type={isVisible ? "text" : "password"} placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)}/>
    <button onClick={() => setIsVisible(!isVisible)}>
      {isVisible ? "Hide" : "Visible"}
    </button>
    </div>
  )
}

export default Password;