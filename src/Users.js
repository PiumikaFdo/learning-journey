import { Box } from "@mui/material";
import UserForm from "./UserForm";
import UsersTable from "./UsersTable";

const users= [
    {
        id:1,
        name:'John'
    },
    {
        id:2,
        name:'Smith'
    }

];



const Users=()=>{
    return(
        <Box sx={{
            width:'calc(100%-100px)',
            margin:'auto',
            marginTop:'50px'}}>

            <UserForm />
            <UsersTable rows={users} />
        </Box>
    )
}

export default Users;