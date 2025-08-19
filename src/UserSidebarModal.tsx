
import {useAtom} from "jotai";
import {LoggedInUserAtom} from "./atoms.ts";

export default function UserSidebarModal() {

    const [user, setUser] = useAtom(LoggedInUserAtom)
    
    return <div>
        Current logged in user : {JSON.stringify(user)}
    <button onClick={() => {
        setUser({...user, username: "This is the new username"})
    }}>Click to change username</button>
    </div>
}