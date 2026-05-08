import React, { useState } from 'react';
import { useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import PaymentConfirmationPage from './pages/PaymentConfirmationPage';
import IdentityConfirmationPage from './pages/IdentityConfirmationPage';
import TransactionConfirmationPage from './pages/TransactionConfirmationPage';
import PaymentConfigurationPage from './pages/PaymentConfigurationPage';
import BankSelectionPage from './pages/BankSelectionPage';
import BankAuthenticationPage from './pages/BankAuthenticationPage';
import AuthenticationSuccess from './components/AuthenticationSuccess';
import ProcessingPage from './components/ProcessingPage';

type Provider = {
  id: string;
  name: string;
  logo: string;
  url: string;
};

type PageType = 'login' | 'payment' | 'identity' | 'transaction' | 'payment-config' | 'bank-selection' | 'bank-auth' | 'processing';
type WorkflowType = 'default' | 'dto' | 'idx';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('login');
  const [userData, setUserData] = useState({});
  const [transactionData, setTransactionData] = useState({ amount: '', itemType: '' });
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [workflow, setWorkflow] = useState<WorkflowType>('default');

  useEffect(() => {
    // Detect workflow type from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const ucParam = urlParams.get('uc');
    
    if (ucParam === 'dto') {
      setWorkflow('dto');
    } else if (ucParam === 'idx') {
      setWorkflow('idx');
    } else {
      setWorkflow('default');
    }
    
    // Check if we should show success page
    if (window.location.pathname === '/success') {
      return;
    }
  }, []);

  // Handle success page routing
  if (window.location.pathname === '/success') {
    return <AuthenticationSuccess />;
  }

  const handleLoginSuccess = () => {
    if (workflow === 'idx') {
      setCurrentPage('bank-selection');
    } else {
      setCurrentPage('payment');
    }
  };
  
  const handlePaymentAccept = () => setCurrentPage('identity');
  const handleIdentityConfirm = (data: any) => {
    setUserData(data);
    setCurrentPage('transaction');
  };
  const handleTransactionConfirm = (data: { amount: string; itemType: string }) => {
    setTransactionData(data);
    setCurrentPage('payment-config');
  };
  
  const handleVerificationComplete = () => {
    if (workflow === 'dto') {
      setCurrentPage('processing');
    } else {
      setCurrentPage('bank-selection');
    }
  };
  
  const handleBankSelect = (bank: Provider) => {
    setSelectedProvider(bank);
    setCurrentPage('bank-auth');
  };
  
  const handleBankAuthenticate = () => {
    // Handle successful bank authentication
    console.log('Bank authentication successful');
  };

  // Navigation functions
  const goBack = () => {
    switch (currentPage) {
      case 'payment':
        setCurrentPage('login');
        break;
      case 'identity':
        setCurrentPage('payment');
        break;
      case 'transaction':
        setCurrentPage('identity');
        break;
      case 'payment-config':
        setCurrentPage('transaction');
        break;
      case 'bank-selection':
        if (workflow === 'idx') {
          setCurrentPage('login');
        } else {
          setCurrentPage('payment-config');
        }
        break;
      case 'bank-auth':
        setCurrentPage('bank-selection');
        break;
      case 'processing':
        setCurrentPage('payment-config');
        break;
      default:
        break;
    }
  };

  return (
    <div className="font-sans">
      {currentPage === 'login' && (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      )}
      {currentPage === 'payment' && (
        <PaymentConfirmationPage 
          onAccept={handlePaymentAccept}
          onBack={goBack}
        />
      )}
      {currentPage === 'identity' && (
        <IdentityConfirmationPage 
          onNext={handleIdentityConfirm}
          onBack={goBack}
        />
      )}
      {currentPage === 'transaction' && (
        <TransactionConfirmationPage 
          onConfirm={handleTransactionConfirm}
          onBack={goBack}
        />
      )}
      {currentPage === 'payment-config' && (
        <PaymentConfigurationPage 
          amount={transactionData.amount}
          itemType={transactionData.itemType}
          onVerificationComplete={handleVerificationComplete}
          onBack={goBack}
        />
      )}
      {currentPage === 'bank-selection' && (
        <BankSelectionPage 
          onBankSelect={handleBankSelect}
          onBack={goBack}
        />
      )}
      {currentPage === 'bank-auth' && selectedProvider && (
        <BankAuthenticationPage 
          bank={selectedProvider}
          onAuthenticate={handleBankAuthenticate}
          onBack={goBack}
        />
      )}
      {currentPage === 'processing' && (
        <ProcessingPage onBack={goBack} />
      )}
    </div>
  );
}

export default App;