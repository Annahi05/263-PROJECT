import React, { useState } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/router'
import { useStateContext } from '@/context/StateContext'
import {login, isEmailInUse} from '@/backend/Auth'
import Link from 'next/link'



const Login = () => {
  const {setUser}=useStateContext();
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)



  async function handleLogin() {
    setError('')

    if (!email || !password) {
      setError('Please enter both email and password')
      return
    }

    try {
      setLoading(true)
      await login(email, password, setUser)
      router.push('/dashboard')
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }


  return (
    <>
    
    <Section>
        <Header>Login</Header>
        <InputTitle>Email</InputTitle>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <InputTitle>Password</InputTitle>
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>

        {error && <ErrorText>{error}</ErrorText>}

        <MainButton onClick={handleLogin} disabled={loading}>{loading ? 'Logging in...' : 'Login'}</MainButton>
        <UserAgreementText>By signing in, you automatically agree to our <UserAgreementSpan href='/legal/terms-of-use' rel="noopener noreferrer" target="_blank"> Terms of Use</UserAgreementSpan> and <UserAgreementSpan href='/legal/privacy-policy' rel="noopener noreferrer" target="_blank">Privacy Policy.</UserAgreementSpan></UserAgreementText>

        <AuthText>New user? <AuthLink href="/auth/signup">SIGN UP</AuthLink></AuthText>

    </Section>
    </>
  )
}
const ErrorText = styled.p`
  color: #6B4F4F;  // red for errors
  font-size: 14px;
  margin-bottom: 10px;
  font-family: Verdana;
`;

const Section = styled.section`
  display: flex;
  height: 100vh;
  background-color: #FFF6E9; 
  flex-direction:column;
  align-items: center;
`;

const Header = styled.h1`
margin-top: 50px;
  font-size: 100px; /* Adjusted for better scalability */
  font-family:	Verdana;
  color: #6B4F4F;
  text-align: center;
  margin-bottom:20px
  
`;

const Input = styled.input`
  font-size: 18px;
  background-color: #fbd2dc;
  border-radius:4px;
  border-style: solid #D8B4A0;
  border-color: #D8B4A0;
  font-family: 	Copperplate;
  width:500px;
  color: #6B4F4F;
  padding-left:12px;
  margin-bottom:30px;
  height:35px;
  box-shadow: 0 4px 10px rgba(244, 167, 185, 0.3);

`;

const InputTitle = styled.label` /* Changed to label for semantics */
  font-size: 30px;
  font-family: Verdana;
  color: #6B4F4F;
  margin-bottom:20px;

`;

const MainButton = styled.button`
  background: #6B4F4F;
  border-radius: 4px;
  font-family: 	Verdana;
  width:90px;
  height:30px;
  border-color: #FFF6E9;
  border-style: solid;
  font-size: 19px;
  margin-bottom:20px;
  color: #FFF6E9;

  &:hover{
    transform: scale(1.05);
    box-shadow: 0 8px 20px rgba(219, 165, 170, 0.5);
  }
  &:active{
    transform: scale(0.97);
    }
`;

const UserAgreementText = styled.p`
  font-size: 12px;
  color: #6B4F4F;
  font-family: 	Copperplate;
  margin-bottom: 10px;
`;

const UserAgreementSpan = styled(Link)` 
  color: #e0718b;
  font-family: 	Copperplate;

`;

const AuthText=styled.p`
  font-size:15px;
  color: #6B4F4F;
  font-family: 	Copperplate;
  text-align: center;
`;

const AuthLink=styled(Link)`
  font-size: 15px;
  color: #e0718b;
  font-family: 	Copperplate;
  text-decoration:underline;
  &:active{
    color: #D8B4A0;
    }

`;

export default Login