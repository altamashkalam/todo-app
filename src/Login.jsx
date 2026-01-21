import {useNavigate} from 'react-router-dom'
import {useState} from 'react';


let db = [
    {username:'admin',password:'admin'}
];


const Login = ()=>{

    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');

    const navigate = useNavigate();

    const LoginFun = ()=>{

        const shallowCopy = db.filter((item)=>{
            return item.username === username && item.password === password
        })

        if(shallowCopy.length >=1){
            navigate('/dashboard')
        }else{

            alert("wrong credentials")
        }

    }


    return<>
    <h1>Login Page</h1>
    <input onChange={(e)=>setUsername(e.target.value)} type="text" placeholder="Username" />
    <input onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="password" />
    <button onClick={LoginFun}>Login</button>
    </>
}


export default Login;