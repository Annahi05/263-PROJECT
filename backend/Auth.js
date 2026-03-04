import { auth } from "./Firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, fetchSignInMethodsForEmail } from "firebase/auth";
  
export async function register(email, password, setUser) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  setUser(userCredential.user);
  return userCredential.user;
}

// Login existing user
export async function login(email, password, setUser) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  setUser(userCredential.user);
  return userCredential.user;
}

// Check if email is already in use
export async function isEmailInUse(email) {
  try {
    const methods = await fetchSignInMethodsForEmail(auth, email);
    return methods.length > 0; // true if email exists
  } catch (err) {
    console.error('Error checking email', err);
    return false;
  }
}