type userProfile = {
    id: number
    name: string
    isadmin: boolean
}

function isuserProfile(data: any): data is userProfile { // : data is userProfile means if data return true then it must be treated as userprofile.
    return (
        typeof data === "object" &&
        data !== null &&
        typeof data.id === "number" &&
        typeof data.name === "string" &&
        typeof data.isadmin === "boolean"
    )
}
