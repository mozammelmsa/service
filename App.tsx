
import React, { useState } from 'react';
import Sidebar from './components/Header';
import Dashboard from './components/StoryForm';
import OrderList from './services/geminiService';
import CreateOrder from './constants';
import AdminDashboard from './components/AdminDashboard';
import ManageServices from './components/ManageServices';
import UserManagement from './components/UserManagement';
import SettingsComponent from './components/Settings';
import RechargeComponent, { BkashCallback } from './components/Recharge';
import PaymentGateway from './components/PaymentGateway';
import TransactionHistory from './components/TransactionHistory';
import { Page, Settings } from './types';
import { getSettings, saveSettings } from './data/storage';

const App: React.FC = () => {
    const getInitialPage = (): Page => {
        const queryParams = new URLSearchParams(window.location.search);
        if (queryParams.has('paymentID') && queryParams.has('status')) {
            return 'bkash-callback';
        }
        return 'dashboard';
    };

    const [activePage, setActivePage] = useState<Page>(getInitialPage());
    const [isAdminView, setIsAdminView] = useState(false);
    const [settings, setSettings] = useState<Settings>(getSettings());

    const handleSetPage = (page: Page) => {
        if (page === 'toggle-admin') {
            const newIsAdminView = !isAdminView;
            // FIX: Corrected typo from newIsadminView to newIsAdminView.
            setIsAdminView(newIsAdminView);
            setActivePage(newIsAdminView ? 'admin-dashboard' : 'dashboard');
        } else {
            setActivePage(page);
        }
    }

    const handleSaveSettings = (newSettings: Settings) => {
        saveSettings(newSettings);
        setSettings(newSettings);
    };


    const renderPage = () => {
        if (isAdminView) {
            switch (activePage) {
                case 'admin-dashboard':
                    return <AdminDashboard setActivePage={handleSetPage} />;
                case 'order-list':
                    return <OrderList isAdmin={true} />;
                case 'manage-services':
                    return <ManageServices />;
                case 'user-management':
                    return <UserManagement />;
                case 'payment-gateway':
                    return <PaymentGateway />;
                case 'transaction-history':
                    return <TransactionHistory />;
                case 'settings':
                    return <SettingsComponent currentSettings={settings} onSave={handleSaveSettings} />;
                default:
                    return <AdminDashboard setActivePage={handleSetPage} />;
            }
        }

        switch (activePage) {
            case 'dashboard':
                return <Dashboard setActivePage={handleSetPage} />;
            case 'order-list':
                return <OrderList />;
            case 'create-order':
                return <CreateOrder setActivePage={handleSetPage} />;
            case 'recharge':
                return <RechargeComponent setActivePage={handleSetPage} />;
            case 'bkash-callback':
                 return <BkashCallback setActivePage={handleSetPage} />;
            // Route all service links from sidebar to the create order page for demonstration
            case 'service-1':
            case 'service-2':
            case 'service-3':
            case 'service-4':
            case 'service-5':
                setActivePage('create-order');
                return <CreateOrder setActivePage={handleSetPage} />;
            default:
                return <Dashboard setActivePage={handleSetPage}/>;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <Sidebar 
                activePage={activePage} 
                setActivePage={handleSetPage} 
                isAdminView={isAdminView}
                settings={settings}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
};

export default App;