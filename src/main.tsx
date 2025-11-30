import '@ant-design/v5-patch-for-react-19';
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.tsx'
import 'antd/dist/reset.css'

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { GlobalContextProvider } from './GlobalContextProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <GlobalContextProvider>
    <BrowserRouter>
      <Routes>
        <Route path='/*' element={<App />} />
      </Routes>
    </BrowserRouter>
  </GlobalContextProvider>
);