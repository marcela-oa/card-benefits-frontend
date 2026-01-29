import {  SvgIcon } from '@mui/material';
import './NavBar.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export function NavBar(){
    return (
        <div className="navbar">
            <button 
                onClick={() => window.location.href = '/'}
                className="arrow-btn"
            >   
            <SvgIcon component={ArrowBackIcon} sx={{ margin: 0, fill: '#E87F18', fontSize: 30, padding: 2 }} />
            </button>
        </div>
    );
 }