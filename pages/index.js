//this is the starting/ welcome page where it simply asks the user 
//to login or singup and directs them to those pages
import styled from "styled-components";
import { useRouter } from "next/router";

export default function Intro() {
  const router = useRouter();

  return (
    <Cont>
      <Card>
        <Title>Welcome to StudyQuest</Title>
        <Subtitle>Level up as you study!</Subtitle>

        <Button onClick={() => router.push("/auth/login")}>Log In</Button>
        <Button onClick={() => router.push("/auth/signup")}>Sign Up</Button>
      </Card>
    </Cont>
  );
}

const Cont = styled.div`
  height: 100vh;
  background: linear-gradient(90deg, #F4A7B9, #F8C8D4);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Card = styled.div`
  background: #FFF6E9;
  padding: 60px;
  border-radius: 30px;
  text-align: center;
  box-shadow: 0px 20px 50px rgba(120, 100, 80, 0.15);
`;

const Title = styled.h1`
  margin-bottom: 10px;
  color: #5A4E4A;
  font-family: Verdana;
`;

const Subtitle = styled.p`
  margin-bottom: 40px;
  color: #6B5A57;
  font-family:Verdana
`;

const Button = styled.button`
  width: 200px;
  padding: 14px;
  margin: 10px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(145deg, #6B4F4F, #8B6A6A);
  color: #FFF6E9;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;
