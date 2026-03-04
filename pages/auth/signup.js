import React, { useState } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/router'
import { useStateContext } from '@/context/StateContext'
import { isEmailInUse, register} from '@/backend/Auth'
import Link from 'next/link'
//import Navbar from '@/components/Dashboard/Navbar'
import { setDoc, doc } from 'firebase/firestore'
import {database} from '@/backend/Firebase'

const Signup = () => {

  const { user, setUser } = useStateContext()
  console.log("Signup context value:", { user, setUser });

  const [ email, setEmail ] = useState('')
  const [ password, setPassword ] = useState('')
  const [error, setError]= useState('')
  const [loading, setLoading]= useState(false)

  const router = useRouter()

  async function validateEmail(){
    const emailRegex = /^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if(emailRegex.test(email) == false ){
        setError('Invalid email format')
        return false;
    }

  const emailExists = await isEmailInUse(email);
  if(emailExists){
    setError('Email already in use');
    return false;
}

    return true;
}

  async function handleSignup(){
    setError('')
    const isValidEmail = await validateEmail()
    // console.log('isValidEmail', isValidEmail)
    if(!isValidEmail) return 
    
    if(password.length<6){
      setError('Password must be at least 6 characters')
      return
    }

    try{
        setLoading(true);
        await register(email, password, setUser);
        router.push('/dashboard');
        
    }catch(err){
        console.error('Error signing up:', err);
        setError(err.message || 'Signup failed. Pleasr try again.');

    } finally{

      setLoading(false);
    }


  }


  return (
    <>
    
    <Section>
        <Header>Sign Up</Header>
        <InputTitle>Email</InputTitle>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <InputTitle>Password</InputTitle>
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>

        {error && <ErrorText>{error}</ErrorText>}
        <MainButton onClick={handleSignup} disabled={loading}>
          {loading ? 'Signing up...' : 'Sign Up'}
        </MainButton>

        <UserAgreementText>By signing in, you automatically agree to our <UserAgreementSpan href='/legal/terms-of-use' rel="noopener noreferrer" target="_blank"> Terms of Use</UserAgreementSpan> and <UserAgreementSpan href='/legal/privacy-policy' rel="noopener noreferrer" target="_blank">Privacy Policy.</UserAgreementSpan></UserAgreementText>
        <AuthText>Already a user? <AuthLink href="/auth/login">LOGIN</AuthLink></AuthText>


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
  border-style: solid;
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
  font-size: 40px;
  font-family: 	Verdana;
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

export default Signup