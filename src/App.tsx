import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserSidebarModal from "./UserSidebarModal.tsx";
import {useAtom} from "jotai";
import {LoggedInUserAtom} from "./atoms.ts";

export interface LoggedInUser {
    username: string;
}

function App() {

    const [user, setUser] = useAtom(LoggedInUserAtom)

  return (
    <>
        <div style={{border: '1px solid red'}}>
            This is the app component: 
        {
            JSON.stringify(user)
        }
    </div>
        <UserSidebarModal />
     
    </>
  )
}

export default App
