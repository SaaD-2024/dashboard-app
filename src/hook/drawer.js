import { useState } from 'react';

const useDrawer = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => {
    console.log("Toggling drawer. Current state:", open);
    setOpen(prev => !prev);
  };

  const closeDrawer = () => {
    console.log("Closing drawer. Current state:", open);
    setOpen(false);
  };

  return { open, toggleDrawer, closeDrawer, setOpen };
};

export { useDrawer };