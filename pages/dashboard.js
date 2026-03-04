//This is the main page where the user is able to start a timer of their input and 
//have each minute added to their XP stats. Once they reach 20 mins, their Level
//Stat goes up by 1.
//They also see their avatar if they created one yet, but if not, they can click on it and
//be sent to customize one. They also have an advice sentence shown from the advice api i used

//This file intergrated firebase for the user's level, xp, and avatar stats
//also uses react hooks for state managing

import React, { useState, useRef, useEffect } from 'react'
import styled from 'styled-components'
import { useStateContext } from '@/context/StateContext'
import { useRouter } from 'next/router'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { database } from '@/backend/Firebase'

import { useTimer } from '@/hooks/useTimer'



const Dashboard = () => {
  const router=useRouter();
  const { user,level,setLevel } = useStateContext();
  const [xp, setXP] = useState(0);
    const minsPassed = useRef(0);
    const [avatarSVG,setAvatarSVG]=useState('');
  const [showTimer, setShowTimer] = useState(false);
  const [goals, setGoals] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [studyMinutes, setStudyMinutes] = useState(60);
  
  
  useEffect(() => {
    if (!user) return;
    const fetchUserData = async () => {
      try {
        const docRef = doc(database, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setGoals(data.goals || []);
          
          setXP(data.xp || 0);
          setLevel(data.level || 1);
          if(data.recentActivity && data.recentActivity.length>0){
            setRecentActivity(data.recentActivity);
        } else {
          await setDoc(docRef, {
            xp: 0,
            level: 1,
            goals: [],
            recentActivity: []
          });
        }}
      } catch (err) {
        console.error("Firestore read failed:", err);
      }
    };

    fetchUserData();
  }, [user]);

  const addXP = async (amount) => {
    if (!user) return;

    const newXP = xp + amount;
    const newLevel = Math.floor(newXP / 20) + 1;

    setXP(newXP);
    setLevel(newLevel);

    try {
      const docRef = doc(database, "users", user.uid);
      await setDoc(docRef, {
        xp: newXP,
        level: newLevel
      }, { merge: true });
    } catch (err) {
      console.error("XP save failed:", err);
    }
  };

  const xpPercent = Math.min(((xp % 20) / 20) * 100, 100);

  const { timeLeft, active, startTime, pauseTime } =
  useTimer(user, studyMinutes, null, addXP);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const percent =
    ((studyMinutes * 60 - timeLeft) / (studyMinutes * 60)) * 100;

  useTimer(user, studyMinutes, () => {
  console.log("Timer completed!");
  addXP(0); 
  }, addXP);

  useEffect(() => {
    if (router.query.avatar) {
      setAvatarSVG(decodeURIComponent(router.query.avatar));
    }
  }, [router.query.avatar]);
  useEffect(() => {
  if (!user || !avatarSVG) return;

  const saveAvatar = async () => {
    try {
      const docRef = doc(database, "users", user.uid);
      await setDoc(
        docRef,
        { avatarSVG }, 
        { merge: true } 
      );
    } catch (err) {
      console.error("Saving avatar failed:", err);
    }
  };

  saveAvatar();
}, [avatarSVG, user]);

  useEffect(()=>{
    let isMounted=true;
    const fetchAdvice=async()=>{
      try {
        const res=await fetch("https://api.adviceslip.com/advice");
        const data=await res.json();
        if(!isMounted) return;
        if(data?.slip?.advice){
          const adviceSen=data.slip.advice
          
          setRecentActivity(prev => {
            if(prev.some(act=>act.description==adviceSen))return prev;
            return [{ description: adviceSen }, ...prev];
        });
        }
      }catch (err){
        console.error("Advice API Failed". err);
      }
    };
    fetchAdvice();
    return ()=>{isMounted=false;};
  },[]);

  return (
     <>
      <Section>
        <Container>

          <Avatar onClick={() => router.push('/AC')}>
            {avatarSVG ? (
              <div
                style={{ width: '100%', height: '100%' }}
                dangerouslySetInnerHTML={{ __html: avatarSVG }}
              />
            ) : (
              'Create your Avatar'
            )}
                      
          </Avatar>

          <Goal>
            <GoalTitle>Today's Quest</GoalTitle>
            <label>Study Duration   </label>
            <input
              type="number"
              value={studyMinutes}
              onChange={(e) => setStudyMinutes(parseInt(e.target.value) || 0)}
            />
          </Goal>

          <InfoCont>
            <Card>
              <CardTitle>LEVEL {level}</CardTitle>
              XP: {xp % 20}/20
              <ProgressBar>
                <ProgressFill percent={xpPercent} />
              </ProgressBar>
            </Card>

            <Card>
              <CardTitle>Advice:</CardTitle>

                {recentActivity.length > 0
                  ? recentActivity.map((act, i) => (
                      <div key={i}>{act.description}</div>
                    ))
                  : <div>Loading previous advice...</div>
                }
              </Card>
          </InfoCont>

          <TimerButton onClick={() => {
            startTime();
            setShowTimer(true);
          }}>
            Start Mission
          </TimerButton>

        </Container>
      </Section>

      {showTimer && (
        <TimerModal>
          <TimerCard>
            <Timing>
              {minutes}:{seconds.toString().padStart(2, "0")}
            </Timing>

            <TimeBarCont>
              <ProgressFill percent={percent} />
            </TimeBarCont>

            <Pause onClick={() => {
              pauseTime();
              setShowTimer(false);
            }}>
              Pause
            </Pause>
          </TimerCard>
        </TimerModal>
      )}
    </>
  );
};



const Section = styled.section`
  min-height: 100vh;
  background: linear-gradient(90deg, #F4A7B9, #F8C8D4);
  display: flex;
  justify-content: center;
  padding: 100px 20px;
`

const Container = styled.div`
  width: 100%;
  max-width: 1150px;
  background: #FFF6E9;
  display: grid;
  padding: 70px;
  border-radius: 40px;
  box-shadow: 0px 25px 60px rgba(120, 100, 80, 0.08);
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center; 
`

const Avatar=styled.button`
  background: linear-gradient(145deg, #F4A7B9, #F8C8D4);
  box-shadow: 0px 15px 40px rgba(244,167,185,0.35);
  width: 240px;
  height: 240px;
  border-radius:50%;
  font-size:18px;
  letter-spacing: 1px;
  color: white;
  cursor: pointer;
  transition:0.3s;
  font-weight:bold;

  &:hover{
    transform: scale(1.04);
  }
`
const Card=styled.div`
  padding: 35px;
  border-radius: 40px;
  background: #FFFDF7;
  border: 1px solid rgba(0,0,0,0.04);
  box-shadow: 0px 15px 40px rgba(120,100,80,0.06);

  color: #3E3A39;
  transition: transform 0.2s ease;
  &:hover{
    transform: translateY(-4px);
  }
`
const CardTitle=styled.h3`
  margin-bottom:15px;
  letter-spacing: 1px;
  color: #5A4E4A;
  font-family:Verdana;
`
const InfoCont=styled.div`
  display:flex;
  flex-direction:column;
  gap:25px;
`
const TimerButton= styled.button`
  grid-column: 2;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  border: none;
  cursor: pointer;

  background: linear-gradient(145deg, #6B4F4F, #8B6A6A);
  color: #FFF6E9;
  box-shadow: 0px 20px 50px rgba(107,79,79,0.4);
  font-size: 22px;
  font-weight: bold;
  letter-spacing: 1px;
  transition: 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`
const Goal=styled.div`
  padding:35px;
  border-radius:20px;
  background: #FFFDF7;
  border:1px solid rgba(122, 158, 126, 0.15);
  color: #3E3A39;
  box-shadow: 0px 10px 30px rgba(120,100,80,0.05);

`
const GoalTitle=styled.h2`
  margin-bottom:10px;
  color: #5A4E4A;
  font-family:Verdana;
`

const ProgressBar=styled.div`
  margin-top:15px;
  width:100%;
  height:14px;
  background:rgba(114, 35, 35, 0.1);
  border-radius:20px;
  overflow:hidden;
`
const RecentTime=styled.p`
  margin-top:10px;
  font-size:14px;
  opacity:0.6;
`
const TimerModal=styled.div`
  position:fixed;
  inset:0;
  background:rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content:center;
  align-items:center;
`
const TimerCard=styled.div`
  width:420px;
  height:420px;
  border-radius:50%;
  display: flex;
  flex-direction:column;
  align-items: center;
  justify-content:center;
  background: linear-gradient(145deg, #f7c0da, #866b6b );
  box-shadow: 0 20px 60px rgba(74, 44, 42, 0.35);
`
const Timing=styled.h1`
  font-size: 70px;
  color: white;
  margin-bottom: 40px;
`
const Pause=styled.button`
  margin-top:40px;
  padding: 10px 40px;
  border-radius: 8px;
  border: none;
  background: #FFF1E8;
  color: #5A4E4A;
  cursor: pointer;
  font-family:Verdana;
  font-size: 20px;
`
const TimeBarCont=styled.div`
  width: 70%;
  height: 14px;
  background: rgba(255,236,204,0.4);
  border-radius: 20px;
  overflow: hidden;
`
const ProgressFill=styled.div`
  height: 100%;
  width:${props=>props.percent}%;
  background: linear-gradient(90deg, #F57799, #f499b1);
  transition:width 0.3s ease;
 ` 

export default Dashboard;
