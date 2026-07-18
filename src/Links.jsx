import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function CenteredTabs({ onFilterChange }) {
  const [value, setValue] = React.useState(2); // Start with "All" selected

  const handleChange = (event, newValue) => {
    setValue(newValue);
    // Convert tab index to filter value
    const filters = ['not done', 'done', 'all'];
    onFilterChange(filters[newValue]);
  };

  return (
    <Box sx={{ width: '270px', bgcolor: 'background.paper', borderRadius: '8px', marginBottom: '20px' }}>
      <Tabs sx={{display: 'flex', justifyContent:'center'}} value={value} onChange={handleChange} centered>
        <Tab sx={{ width: '50px', height:'60px' }} label="غيرالمنجزة" />
        <Tab sx={{ width: '50px', height:'60px' }} label="المنجز" />
        <Tab sx={{ width: '50px', height:'60px' }} label="الكل" />
      </Tabs>
    </Box>
  );
}



