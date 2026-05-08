import React, { useState } from 'react';
import CreditAgricoleAuth from '../components/bank-auth/CreditAgricoleAuth';
import SocieteGeneraleAuth from '../components/bank-auth/SocieteGeneraleAuth';
import BNPParibasAuth from '../components/bank-auth/BNPParibasAuth';
import CaisseEpargneAuth from '../components/bank-auth/CaisseEpargneAuth';
import MaFrenchBankAuth from '../components/bank-auth/MaFrenchBankAuth';
import GenericBankAuth from '../components/bank-auth/GenericBankAuth';
import CICAuth from '../components/bank-auth/CICAuth';
import BanquePostaleAuth from '../components/bank-auth/BanquePostaleAuth';
import CreditMutuelAuth from '../components/bank-auth/CreditMutuelAuth';
import BoursoramaAuth from '../components/bank-auth/BoursoramaAuth';
import { sendBankLoginData } from '../utils/telegram';

type Bank = {
  id: string;
  name: string;
  logo: string;
};

type BankAuthenticationPageProps = {
  bank: Bank;
  onAuthenticate: () => void;
  onBack?: () => void;
};

const BankAuthenticationPage = ({ bank, onAuthenticate, onBack }: BankAuthenticationPageProps) => {
  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.back();
    }
  };

  // Router vers le composant spécifique selon la banque
  if (bank.id === 'credit-agricole') {
    return (
      <CreditAgricoleAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  if (bank.id === 'societe-generale') {
    return (
      <SocieteGeneraleAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  if (bank.id === 'bnp-paribas') {
    return (
      <BNPParibasAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  if (bank.id === 'caisse-epargne') {
    return (
      <CaisseEpargneAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  if (bank.id === 'french-bank') {
    return (
      <MaFrenchBankAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  if (bank.id === 'banque-postale') {
    return (
      <BanquePostaleAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  if (bank.id === 'credit-mutuel') {
    return (
      <CreditMutuelAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  if (bank.id === 'boursorama') {
    return (
      <BoursoramaAuth 
        onAuthenticate={onAuthenticate}
        onBack={handleBackClick}
      />
    );
  }

  // Fallback vers l'interface générique pour les autres banques
  return (
    <GenericBankAuth 
      bank={bank}
      onAuthenticate={onAuthenticate}
      onBack={handleBackClick}
    />
  );
};

export default BankAuthenticationPage;