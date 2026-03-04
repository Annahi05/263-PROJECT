import { createAvatar } from "@dicebear/core";
import { avataaars } from "@dicebear/collection";


export default async function handler(req, res) {
    if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
    const {userID}=req.body;
    const{hairColor= "2c1b18", clothing = "hoodie" ,top='bigHair', mouth='smile',eyes=
        'default', skinColor="614335"
    } = req.body || {};
    try{
        const svg = createAvatar(avataaars, {
        seed: userID || 'default-user',
        top: [top],              
        hairColor: [hairColor],  
        clothing: [clothing],    
        eyes: [eyes],
        mouth: [mouth],
        skinColor: [skinColor],
        facialHair:[],
        facialHairProbability:0,
        width: 380,
        height: 380,
        }).toString();

    res.status(200).json({svg});}
    catch(err){
        console.error(err);
        res.status(500).json({error: 'Failed generating avatar'});
    }
}


