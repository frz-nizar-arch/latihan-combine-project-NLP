import { Button } from "antd";

import { useNavigate } from 'react-router-dom';
// import { CustomButton } from "../../../components";

// import {otherRoutes} from '../../../routes/routeRegistry';

// console.log(otherRoutes);

export const NavbarMenu = () => {
  const navigateTo = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: "8px" }}>
      <Button type="text" variant="text" color="orange" onClick={() => navigateTo('/')}>
        Home
      </Button>
      <Button type="text" variant="text" color="default" onClick={() => navigateTo('/kamus')}>
        Kamus
      </Button>
      <Button type="text" variant="text" color="default" onClick={() => navigateTo('/about-us')}>
        About Us
      </Button>
      <Button type="text" variant="text" color="default" onClick={() => navigateTo('/support-us')}>
        Support Us
      </Button>
      <Button type="text" variant="text" color="default" onClick={() => navigateTo('/contact-us')}>
        Contact Us
      </Button>
      {/* <span>Home</span>
      <span>Kamus</span>
      <span>About Us</span>
      <span>Support Us</span>
      <span>Contact</span> */}
    </div>
  );
};