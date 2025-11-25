import { useState, useRef, useEffect } from 'react'
import { useLoginMutation } from '../../Services/Authentication/AuthApi'
import { ErrorResponse, LoginResponse, ResetPasswordResponse } from '../../Type/ApiTypes'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectUserRole,
  setCustomerId,
  setCustomerName,
  setToken,
  setUserData,
} from '../../Store/Slice/userSlice'
import { Link, useNavigate } from 'react-router-dom'
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import './Login.css'
import { ProgressSpinner } from 'primereact/progressspinner'
import { Toast } from 'primereact/toast'
import { Password } from 'primereact/password'
import { Divider } from 'primereact/divider'
import { brandTheme } from '../../Theme/ThemeColors'

export default function LoginForm() {
  const userData = useSelector((state: any) => state.user?.userData)
  const role = useSelector(selectUserRole)
  const dispatch = useDispatch()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const [login] = useLoginMutation()
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const toast = useRef<Toast>(null)

  const handleChange = (e: any) => {
    const { name, value } = e.target

    if (name === 'username') {
      setUsername(value)
    } else if (name === 'password') {
      setPassword(value)
    }
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name === 'username' ? 'email' : 'password']: '',
    }))
  }
  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      signInHandler()
    }
  }

  // const signInHandler = async () => {
  //   setErrors({ email: '', password: '' })

  //   // if (username.trim().length === 0 && password.trim().length === 0) {
  //   //   toast.current?.show({
  //   //     severity: 'error',
  //   //     summary: 'Error',
  //   //     detail: 'Both fields are required',
  //   //     life: 3000,
  //   //   });
  //   //   return;
  //   // }

  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  //   if (username.trim().length === 0) {
  //     setErrors((prev) => ({
  //       ...prev,
  //       email: 'Email cannot be empty',
  //     }))
  //     // toast.current?.show({
  //     //   severity: 'error',
  //     //   summary: 'Error',
  //     //   detail: 'Email cannot be empty',
  //     //   life: 3000,
  //     // })
  //     return
  //   }
  //   if (!emailRegex.test(username.trim())) {
  //     setErrors((prev) => ({
  //       ...prev,
  //       email: 'Invalid email format',
  //     }))
  //     // toast.current?.show({
  //     //   severity: 'error',
  //     //   summary: 'Error',
  //     //   detail: 'Invalid email format',
  //     //   life: 3000,
  //     // })
  //     return
  //   }
  //   if (password.trim().length === 0) {
  //     setErrors((prev) => ({
  //       ...prev,
  //       password: 'Password cannot be empty',
  //     }))
  //     // toast.current?.show({
  //     //   severity: 'error',
  //     //   summary: 'Error',
  //     //   detail: 'Password cannot be empty',
  //     //   life: 3000,
  //     // })
  //     return
  //   }
  //   setIsLoading(true)

  //   const loginPayload = {
  //     password: btoa(password),
  //     username,
  //   }

  //   try {
  //     const response = await login(loginPayload).unwrap()
  //     const { status, user, token, message, refreshToken } = response as LoginResponse
  //     if (status === 200) {
  //       sessionStorage.setItem('token', token)
  //       sessionStorage.setItem('refreshToken', refreshToken)
  //       sessionStorage.setItem('role', user?.role?.name)
  //       dispatch(setUserData(user))
  //       dispatch(setToken(token))
  //       dispatch(setCustomerId(''))
  //       dispatch(setCustomerName(''))
  //       setUsername('')
  //       setPassword('')
  //       setIsLoading(false)

  //       if (sessionStorage.getItem('role') === 'TECHNICIAN') {
  //         navigate('/moorserve/workOrders')
  //       } else if (sessionStorage.getItem('role') === 'FINANCE') {
  //         navigate('/moorpay/accountReceivable')
  //       } else {
  //         navigate('/dashboard')
  //       }
  //     }
  //   } catch (error: any) {
  //     console.error('Error occurred during login:', error)
  //     if (error.data) {
  //       const { message: msg } = error.data as ErrorResponse
  //       setErrors((prev) => ({
  //         ...prev,
  //         email: msg,
  //       }))
  //       setIsLoading(false)
  //     }
  //   }
  // }

  const signInHandler = async () => {
  setErrors({ email: '', password: '' })

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (username.trim().length === 0) {
    setErrors((prev) => ({ ...prev, email: 'Email cannot be empty' }))
    return
  }
  if (!emailRegex.test(username.trim())) {
    setErrors((prev) => ({ ...prev, email: 'Invalid email format' }))
    return
  }
  if (password.trim().length === 0) {
    setErrors((prev) => ({ ...prev, password: 'Password cannot be empty' }))
    return
  }

  setIsLoading(true)

  // -----------------------------------------
  // HARD-CODED LOGIN VALIDATION
  // -----------------------------------------
  const HARDCODED_EMAIL = "matt.pusey@genmoor.com"
  const HARDCODED_PASSWORD = "Testing@123"

  const encodedPassword = btoa(HARDCODED_PASSWORD)

  if (username !== HARDCODED_EMAIL || btoa(password) !== encodedPassword) {
    setErrors((prev) => ({
      ...prev,
      email: "Invalid email or password",
    }))
    setIsLoading(false)
    return
  }

  // -----------------------------------------
  // HARD-CODED LOGIN RESPONSE (YOUR PROVIDED RESPONSE)
  // -----------------------------------------
  const mockResponse = {
    token: "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlcyI6WyJBRE1JTklTVFJBVE9SIl0sImlkIjoxOSwic3ViIjoibWF0dC5wdXNleUBtb29yZmluZC5jb20iLCJpYXQiOjE3NjQwNjQ1NjIsImV4cCI6MTc2NDA3ODk2Mn0._u2jxlsNYZb2An-LUj9aWLhy2sKrynIy-iyTGwtzHOE",
    refreshToken: "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlcyI6WyJBRE1JTklTVFJBVE9SIl0sImlkIjoxOSwic3ViIjoibWF0dC5wdXNleUBtb29yZmluZC5jb20iLCJpYXQiOjE3NjQwNjQ1NjIsImV4cCI6MTc2NDI0NDU2Mn0.o_U9hjchr5TtKKJOWxiCzGugFNuiMmGGEslh2nFgtmo",
    message: "Login successful",     // 👈 ADD THIS
  role: "ADMINISTRATOR",        
    user: {
      id: 19,
      creationDate: null,
      createdBy: null,
      lastModifiedDate: null,
      lastModifiedBy: null,
      firstName: "Matt",
      lastName: "Pusey",
      email: "matt.pusey@moorfind.com",
      phoneNumber: null,
      password: null,
      disabled: null,
      customerOwnerId: null,
      role: {
        id: 1,
        creationDate: null,
        createdBy: null,
        lastModifiedDate: null,
        lastModifiedBy: null,
        name: "ADMINISTRATOR",
        description: null
      },
      stateDto: null,
      countryDto: null,
      address: null,
      zipCode: null,
      imageDto: {
        id: null,
        creationDate: null,
        createdBy: null,
        lastModifiedDate: null,
        lastModifiedBy: null,
        imageName: null,
        note: null,
        imageData: null,
        mooringDto: null,
        customerDto: null,
        workOrderDto: null,
        userDto: null,
        customerOwnerUserDto: null
      }
    },
    status: 200
  }

  const response = mockResponse

  // -----------------------------------------
  // REST OF YOUR LOGIC (UNCHANGED)
  // -----------------------------------------
const { status, user, token, refreshToken } =
  (response as unknown as LoginResponse)


  if (status === 200) {
    sessionStorage.setItem("token", token)
    sessionStorage.setItem("refreshToken", refreshToken)
    sessionStorage.setItem("role", user?.role?.name)

    dispatch(setUserData(user))
    dispatch(setToken(token))
    dispatch(setCustomerId(""))
    dispatch(setCustomerName(""))

    setUsername("")
    setPassword("")
    setIsLoading(false)

    if (sessionStorage.getItem("role") === "TECHNICIAN") {
      navigate("/moorserve/workOrders")
    } else if (sessionStorage.getItem("role") === "FINANCE") {
      navigate("/moorpay/accountReceivable")
    } else {
      navigate("/dashboard")
    }
  }
}


  return (
    <>
      {/* <Toast ref={toast} /> */}
      <div
        className="w-full h-screen flex justify-center items-center"
        id="header"
        style={{
          backgroundImage: "url('/assets/images/background-logo.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          overflow: 'auto',
        }}>
        <div
          className={`bg-white rounded-xl p-8 top-227 left-420 gap-8 h-auto ${isLoading ? 'blur-screen' : ''}`}
          style={{ width: '600px', position: 'relative', overflow: 'auto', maxHeight: '100vh' }}>
          <div className="flex justify-center items-center mt-[1rem]">
            <img
              src="/assets/images/Genmoor_Logo.svg"
              alt="Genmoor Logo"
              className="w-60 h-50 "
              id="logo"
            />
          </div>

          <div className="flex flex-col justify-center text-center mt-[5rem] min-[320px]:w[270px]">
            <div className="text-red-500 mb-2 text-sm">{errors.email && <p>{errors.email}</p>}</div>
            <div className="flex flex-col items-center">
              <div className="p-input-icon-left" id="input-field">
                <InputText
                  name="username"
                  value={username}
                  onChange={handleChange}
                  onKeyUp={handleKeyUp}
                  disabled={isLoading}
                  placeholder={isLoading ? 'Loading...' : 'Enter Your Email'}
                  id="input-field"
                  style={{
                    width: '500px',
                    height: '60px',
                    padding: '0 4rem 0 3rem',
                    border: '1px solid #C5D9E0',
                    fontSize: '14px',
                    color: brandTheme.accent,
                    borderRadius: '10px',
                  }}
                />
                <img
                  src="/assets/images/envelope.png"
                  alt="Envelope Icon"
                  className="p-clickable"
                  style={{
                    position: 'absolute',
                    left: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '20px',
                    height: '15px',
                  }}
                />
              </div>
              <div className="text-red-500 mb-5 mt-3 text-sm">{<p>{errors.password}</p>}</div>
              <div className="p-input-icon-left">
                <div
                  className="card flex justify-content-center"
                  style={{ position: 'relative', width: '100%' }}>
                  <Password
                    type={'text'}
                    name="password"
                    value={password}
                    onChange={handleChange}
                    onKeyUp={handleKeyUp}
                    feedback={false}
                    toggleMask
                    disabled={isLoading}
                    placeholder={isLoading ? 'Loading...' : 'Enter Your Password'}
                    style={{
                      padding: '0 2rem 0 3rem',
                      border: '1px solid #C5D9E0',
                      fontSize: '18px',
                      color: brandTheme.accent,
                      borderRadius: '10px',
                      width: '500px',
                      height: '60px',
                    }}
                  />
                  <img
                    src="/assets/images/key.png"
                    alt="Key Icon"
                    className="p-clickable"
                    style={{
                      position: 'absolute',
                      left: '13px',
                      top: '55%',
                      transform: 'translateY(-50%)',
                      width: '22px',
                      height: '20px',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </div>

              {isLoading && (
                <ProgressSpinner
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '50px',
                    height: '50px',
                  }}
                />
              )}
              <div className="flex justify-end mb-8 mt-5 w-[500px] cursor-pointer underline">
                <span
                  className="font-normal"
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: '18.75px',
                    textAlign: 'right',
                    color: brandTheme.accent,
                  }}>
                  <Link to={'/forgotPassword'}>Forgot password?</Link>
                </span>
              </div>

              <Button
                style={{
                  width: '500px',
                  height: '60px',
                  minHeight: '60px',
                  padding: '0 4rem 0 3rem',
                  border: '1px solid #C5D9E0',
                  fontSize: '22px',
                  lineHeight: '25.78px',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                 background: 'linear-gradient(90.27deg, #28D47E 0.23%, #26C98E 0.24%, #1DA1CA 99.77%)',

                  textAlign: 'center',
                  display: 'flex',
                  fontWeight: '500',
                  justifyContent: 'center',
                }}
                onClick={signInHandler}
                disabled={isLoading}>
                <p>Login</p>
              </Button>
            </div>
          </div>
          <div
            style={{ width: '500px', fontSize: '14px', textAlign: 'center', lineHeight: '22px' }}>
            <p
              className="text-center mt-8 leading-6 font-[400]"
              style={{ color: brandTheme.accent }}>
              Just testing the waters? If you do not have an account&nbsp;
              <a
                href="https://www.genmoor.com/"
                className="underline font-bolder font-[700] text-sm">
                CLICK HERE
              </a>
              &nbsp;to let us <br /> know If you would like to connect and see if GENMOOR can work
              for you and your business.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
