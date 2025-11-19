import '../App.css';
import { Box, Typography, Stack } from '@mui/material';
import placeholderImg from '../assets/professional-headshot.png';

export default function ProfilePage() {
  return (
    <Stack paddingTop={'5rem'} paddingBottom={'3rem'} width={'100%'} spacing={2} alignItems={{ xs: 'center', sm: 'flex-start' }} justifyContent={'center'} direction={{ xs: 'column', sm: 'row' }}>
        {/**
         * Left Side Box
         * 
         * Feel free to change the text within the typography line
         * to reflect changes in the app in the about section
         * 
         * Ex.) <Typography ...>CHANGE TEXT HERE</Typography>
         * 
         */}
        <Box maxWidth={'50%'}>
          <Stack spacing={5}>
            <Box>
                {/* sx is CSS styling for React components */}
                <Typography variant='h1' sx={{fontFamily: "Cambria",fontWeight: 'bold',/*fontSize: '50px',*/ color: 'primary.main'}}>Aspiring Tech Consultant</Typography>
                <Typography variant='h1' sx={{fontFamily: "Georgia", fontSize: '50px',color: 'tertiary.main'}}>Business IT Student</Typography>
            </Box>
            <Box>
                <Typography variant='h2' sx={{fontFamily: "Cambria",fontWeight: 'bold', color: 'primary.main'}} >Education</Typography>
                <Typography variant='h3' sx={{fontFamily: "Georgia",color: 'primary.main'}}>Virginia Tech, Class of 2026</Typography>
            </Box>
            <Box maxWidth={'83%'}>
                <Typography variant='h2' sx={{fontFamily: "Cambria",fontWeight: 'bold', color: 'primary.main'}}>What's my story?</Typography>
                <Typography variant='p' sx={{fontFamily: "Georgia",color: 'secondary.main'}}>Senior in Business IT at Pamplin College of Business. Incoming Oracle Digital Consultant @ Baker Tilly!</Typography>
            </Box>
          </Stack>
        </Box>

        {/**
         * Right Side Box
         * 
         * Here is a box that has an image you can upload to 
         * showcase yourself! Add the jpg image file into the 
         * assets folder (/assets/yourimage.jpg)
         * 
         * YOU ARE ALLOWED TO TOUCH ONLY THE IMAGE IMPORT ABOVE
         * Ex.) import YOURIMAGE from '../../assets/yourimage.jpg';
         *    - make sure to change the src={} to have YOURIMAGE below
         * 
         */}
        <Box width={'40%'}>
          <Box
            component="img"
            src={placeholderImg}
            alt="Placeholder"
            sx={{
              borderRadius: '44px',
              width: '100%',       
              height: 'auto',      
            }}
          />
        </Box>
      </Stack>
  );
}