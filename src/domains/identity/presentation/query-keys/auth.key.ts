export const authKeys = {
    all :["auth"] as const,
    currentUser : ()=>[...authKeys.all,"current"] as const
}