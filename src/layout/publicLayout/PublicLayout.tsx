import { Outlet } from "react-router-dom";

import { 
  Layout, 
  // Menu, 
  // Typography,
} from "antd";

import { NavbarMenu } from "./navbarMenu/NavbarMenu";
import { CustomButton } from "../../components";

import homeLogo from '../../assets/logo.png';
import { ThemeToggler } from "../themeToggler/ThemeToggler";

import styles from './PublicLayout.module.css';

const { Header, Content, Footer } = Layout;

export const PublicLayout = () => {
  return (
    <Layout style={{ height: "100vh" }}>
      <Layout>
        <Header className={styles.headerNavbar}>
          <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'row', gap: '16px' }}>
            <div className={styles.siderHeaderImageContainer}>
              <img alt="#" src={homeLogo} />
            </div>
            <NavbarMenu />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'row', gap: '16px' }}>
            <ThemeToggler />
            <CustomButton children="LOGIN" size="large" colorType="warning" />
          </div>
        </Header>
        <Content>
          <Outlet />
        </Content>
        <Footer className={styles.layoutContentFooter}>
          <span>This is the footer</span>
        </Footer>
      </Layout>
    </Layout>
  );
};