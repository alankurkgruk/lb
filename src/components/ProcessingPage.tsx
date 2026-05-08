import React from 'react';
import { useState } from 'react';
import Logo from './Logo';
import BackButton from './BackButton';
import { Mail, Phone, Check } from 'lucide-react';

type ProcessingPageProps = {
  onBack?: () => void;
};

const ProcessingPage = ({ onBack }: ProcessingPageProps) => {
  const [notificationMethod, setNotificationMethod] = useState<'email' | 'phone'>('email');
  const [isClosing, setIsClosing] = useState(false);

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.back();
    }
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      window.close();
    }, 1000);
  };
  return (
    <div className="min-h-screen w-full">
      <header className="p-4 flex items-center justify-between md:justify-center relative border-b">
        <div className="md:absolute md:left-4">
          <BackButton onClick={handleBackClick} />
        </div>
        <div className="md:mx-auto">
          <Logo />
        </div>
        <div className="w-6 md:hidden"></div>
      </header>

      <main className="flex justify-center items-center min-h-[calc(100vh-64px)] bg-gray-50">
        <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-sm m-4">
          <div className="text-center">
            <div className="mx-auto mb-6 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">
              Demande enregistrée avec succès
            </h1>
            
            <p className="text-gray-600 mb-6">
              Votre demande est en cours de traitement. Vous allez recevoir une notification à la fin du traitement.
            </p>

            {/* Options de notification */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">
                Comment souhaitez-vous être notifié ?
              </h3>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Mail className={`w-5 h-5 transition-colors ${notificationMethod === 'email' ? 'text-leboncoin' : 'text-gray-400'}`} />
                  <span className={`font-medium transition-colors ${notificationMethod === 'email' ? 'text-gray-800' : 'text-gray-500'}`}>
                    E-mail
                  </span>
                </div>
                
                <button
                  type="button"
                  onClick={() => setNotificationMethod(notificationMethod === 'email' ? 'phone' : 'email')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-leboncoin focus:ring-offset-2 ${
                    notificationMethod === 'phone' ? 'bg-leboncoin' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notificationMethod === 'phone' ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                
                <div className="flex items-center space-x-3">
                  <span className={`font-medium transition-colors ${notificationMethod === 'phone' ? 'text-gray-800' : 'text-gray-500'}`}>
                    Téléphone
                  </span>
                  <Phone className={`w-5 h-5 transition-colors ${notificationMethod === 'phone' ? 'text-leboncoin' : 'text-gray-400'}`} />
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mt-2 text-center">
                {notificationMethod === 'email' 
                  ? 'Vous recevrez une notification par e-mail' 
                  : 'Notre service client vous contactera par téléphone'
                }
              </p>
            </div>

            {/* Bouton fermer */}
            <button
              onClick={handleClose}
              disabled={isClosing}
              className="w-full bg-leboncoin text-white py-3 px-6 rounded-lg font-medium hover:bg-leboncoin-hover disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isClosing ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l-3-2.647z"></path>
                  </svg>
                  Fermeture...
                </span>
              ) : (
                'Fermer'
              )}
            </button>

            <p className="text-xs text-gray-500 mt-4">
              Vous pouvez maintenant fermer cette page en toute sécurité.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProcessingPage;