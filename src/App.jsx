import React from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { ApiProvider } from '@/context/ApiContext';
import { SidebarProvider } from '@/context/SidebarContext';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import AppRoutes from '@/routes/appRoutes';

const AppLayout = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  if (isLoginPage) {
    return <AppRoutes />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-blue-500/30">
      <Navbar />
      <div className="flex pt-[1px]">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-x-hidden min-h-[calc(100vh-73px)]">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <ApiProvider>
      <SidebarProvider>
        <BrowserRouter>
          <AppLayout />
          <Toaster />
        </BrowserRouter>
      </SidebarProvider>
    </ApiProvider>
  );
}

export default App;