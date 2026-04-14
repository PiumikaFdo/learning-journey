import { Grid, Typography, Input, Button } from '@mui/material';
import { useState } from 'react';

const UserForm = () => {

    const [id, setId] = useState(0);//hook for id state//access the react life cycle
    const [name, setName] = useState('');//hook for name state
    return (
       <Grid
            container
            spacing={2}
            sx={{
                backgroundColor: '#f5f5f5',
                marginBottom: '30px',
                display:'block',

            }}>   


            <Grid item xs={12} sm={6}>
                <Typography component="h1" sx={{ color:'#000'}}>User Form</Typography>
            </Grid>
            <Grid item xs={12} sm={6}sx={{ display: 'flex', }}>
                <Typography component="label" htmlFor="id"
                    sx={{ color:'#000',marginRight: '20px',fontStyle: 'italic',fontSize: '16px',width:'500px',display:'block'}}>ID</Typography>
                <Input 
                    type="number"
                    id='id'
                    name="id"

                    sx={{ width: '400px'}}
                    value={id}
                    onChange={e=>setId(e.target.value)}
                />



            </Grid>

            <Grid item xs={12} sm={6}sx={{ display: 'flex', }}>
                <Typography component="label" htmlFor="id"
                    sx={{ color:'#000',marginRight: '20px',fontStyle: 'italic',fontSize: '16px',width:'500px',display:'block'}}>Name</Typography>
                <Input 
                    type="text"
                    id='name'
                    name="name"

                    sx={{ width: '400px'}}
                    value={name}
                    onChange={e=>setName(e.target.value)}
                />



            </Grid>
            <Button sx={{
                margin:'auto',
                marginBottom:'20px',
                backgroundColor:'#1976d2',
                color:'#000',
                marginLeft:'20px',
                marginTop:'20px',
                '&:hover': {
                    opacity: 0.8,
                    backgroundColor: '#1976d2',
                },
            }}
            >Submit</Button>

       </Grid>
    );
};

export default UserForm;