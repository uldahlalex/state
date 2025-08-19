import {atom} from "jotai";
import type {LoggedInUser} from "./App.tsx";

export const LoggedInUserAtom =
    atom<LoggedInUser>({
    username: 'Bob'
})