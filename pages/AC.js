//This is where the user can customize their avatar using the avatar api
//when its chosen and the quest is started, its saved in the user'sprofile state

import {useState, useEffect} from "react";
import { styled } from 'styled-components'

import Footer from "@/components/LandingPage/Footer"
import { useRouter } from 'next/router'
import { useStateContext } from "@/context/StateContext";

export default function AvatarPg() {
  const router = useRouter();
  const {user}=useStateContext();
 
  const[hairColor, setHairColor]=useState('2c1b18');
  const [clothing, setClothing]=useState('hoodie');
  const[top, setTop]=useState("bigHair");
  const [mouth, setMouth]=useState("smile");
  const [eyes, setEyes]=useState("default");
  const [skinColor, setSkinColor]=useState("614335")
  const [avatarSVG, setAvatarSVG]=useState('');
  
  useEffect(()=>{
    if(!user)return;
    const fetchAvatar= async()=>{
      const res=await fetch(`/api/avatar`,{
        method:'POST',
        headers:{'Content-Type': 'application/json'},
        body: JSON.stringify({userID: user.uid, skinColor, eyes, mouth, top,hairColor,clothing})
      });
      const data=await res.json();
      setAvatarSVG(data.svg);
    };
    fetchAvatar();

  }, [user,skinColor, eyes, mouth, top, hairColor,clothing]);
  const startQuest = () => {
    router.push({
      pathname: "/dashboard",
      query: { avatar: encodeURIComponent(avatarSVG) },
    });
  };

  return (
    <>
    
      <Background>
        <Content>
          <Section1>
            <AvatarCard>
              <Avatar>
                {avatarSVG ?(
                  <div 
                    style={{width:'100%', height: '100%'}} 
                    dangerouslySetInnerHTML={{ __html: avatarSVG}} 
                  />
                ):("Character Preview"
                )}
              </Avatar>

            </AvatarCard>
          </Section1>

          <Section2>
            <Title>CREATE YOUR AVATAR</Title>

            <Options>
              <Block>
              <label>Skin:</label>
              <select value={skinColor} onChange={e=>setSkinColor(e.target.value)}>
                <option value="614335">Dark Tan</option>
                <option value="ae5d29">Med Tan</option>
                <option value="d08b5b">Tan</option>
                <option value="edb98a">White</option>
              </select>
              </Block>

              <Block>
              <label>Eyes:</label>
              <select value={eyes} onChange={e=>setEyes(e.target.value)}>
                <option value="closed">Closed</option>
                <option value="cry">Cry</option>
                <option value="default">Blank</option>
                <option value="eyeRoll">EyeRoll</option>
                <option value="hearts">Hearts</option>
                <option value="side">SideEye</option>
                <option value="xDizzy">X eyes</option>
              </select>
              </Block>
              <Block>
              <label>Mouth:</label>
              <select value={mouth} onChange={e=>setMouth(e.target.value)}>
                <option value="twinkle">Smile</option>
                <option value="smile">Big Smile</option>
                <option value="grimace">Cringe</option>
                <option value="serious">Default</option>
              </select>
              </Block>

              <Block>
              <label>Hair:</label>
              <select value={top} onChange={e=>setTop(e.target.value)}>
                <option value="bigHair">Long Wave</option>
                <option value="bun">Bun</option>
                <option value="curly">Curly</option>
                <option value="shortCurly">Short Curly</option>
                <option value="shortFlat">Short Flat</option>
                <option value="shaggy">Shaggy</option>
                <option value="longButNotTooLong">Straight short</option>

              </select>
              </Block>
                
              <Block>
              <label>Hair Color:</label>
              <select value={hairColor} onChange={e=>setHairColor(e.target.value)}>
                <option value="2c1b18">Brown</option>
                <option value="d6b370">Blonde</option>
                <option value="a55728">Orange-Brown</option>
                <option value="c93305">Red</option>
                <option value="f59797">Pink</option>
              </select>
              </Block>

              <Block>
              <label>Clothes:</label>
              <select value={clothing} onChange={e=>setClothing(e.target.value)}>
                <option value="blazerAndShirt">Blazer & Shirt</option>
                <option value="shirtCrewNeck">Shirt</option>
                <option value="hoodie">Hoodie</option>
              </select>
              </Block>
            </Options>

            <BegButton onClick={(startQuest)}>
              Start Quest!
            </BegButton>
          </Section2>

        </Content>
      </Background>
    <Footer />
    </>
  )
}

const Background= styled.div`
  background: linear-gradient(90deg, #F4A7B9, #F8C8D4);
  min-height:100vh;
  justify-content:center;
  align-items:center;
  display: flex;
  padding: 80px 40px;
`
const Content=styled.div`
  width:100%;
  max-width:1300px;
  display: flex;
  gap:100px;
  align-items:center;
  justify-content:center;
  flex-wrap:wrap;
`
const Section1=styled.div`
  flex:1;
  min-width:350px;
  display:flex;
  justify-content:center;
`
const AvatarCard=styled.div`
  padding:35px;
  border-radius:20px;
  background: rgba(255,246,233, 0.6);
  border:1px solid rgba(219,165,170, 0.3);
  box-shadow: 0 0 40px rgba(219,165,170,0.2);
  backdrop-filter:blur(8px);
`

const Avatar=styled.div`
  background: rgba(255,246,233, 0.6);
  height:380px;
  width:380px;
  border-radius:16px;
  display:flex;
  align-items:center;
  justify-content: center;
  color: #cfd6ff;
  font-size:18px;
  letter-spacing:1px;
`
const Section2 = styled.div`
  flex: 1;
  min-width: 350px;
  display: flex;
  flex-direction: column;
  gap:40px;
`
const Title=styled.h1`
  letter-spacing:2px;
  color: #6B4F4F;
  font-weight:600;
  font-size: 42px;
  text-shadow: 0 0 15px rgba(244, 167, 185, 0.3);
`
const Options=styled.div`
  background: #FFF6E9;
  height:300px;
  color: #6B4F4F;
  box-shadow: inset 0 0 30px rgba(219,165,170,0.15);
  padding:30px;
  border-radius:18px;
  border: 1px; solid rgba(219, 165, 170,0.3);
`
const BegButton=styled.button`
  padding:14px 60px;
  align-self: flex-end; 
  border-radius: 10px;
  border:none;
  background: linear-gradient(90deg, #6B4F4F, #8B6A6A);
  color: white;
  font-size:16px;
  font-weight: 600;
  letter-spacing: 1px;
  cursor:pointer;
  transition: all 0.25s ease;
  box-shadow: 0 0 20px rgba(244, 167, 185, 0.5);

  &:hover{
    transform: translateY(-3px);
    box-shadow: 0 0 30px rgba(244, 167, 185, 0.8);
  }
  &:active{
    transform: scale(0.97);
  }
  
`
const Option=styled.div`
  display:grid;
  grid-template-columns: 1fr 1fr;
  gap:20px 30px;

`
const Block=styled.div`
  display:flex;
  flex-direction:column;
  gap:6px;
`