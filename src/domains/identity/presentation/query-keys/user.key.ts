export const userKey = {
    all:["user"] as const , 
    currentUser:()=>[...userKey.all,"current"] as const
}