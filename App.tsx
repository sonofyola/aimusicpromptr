import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BasicProvider, useBasic } from '@basictech/expo';
import { schema } from './basic.config';
import PromptFormScreen from './screens/PromptFormScreen';
import AdminScreen from './screens/AdminScreen';
import HistoryScreen from './screens/HistoryScreen';
import SubscriptionScreen from './screens/SubscriptionScreen';
import BlogScreen from './screens/BlogScreen';
import ModernLandingPage from './components/ModernLandingPage';
import CookieConsent from './components/CookieConsent';
import AuthDebug from './components/AuthDebug';
import SEOHead from './components/SEOHead';
import IconFallback from './components/IconFallback';
import { ThemeProvider } from './contexts/ThemeContext';
import { PromptHistoryProvider } from './contexts/PromptHistoryContext';
import SupportCenter from './components/SupportCenter';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import AboutContact from './components/AboutContact';
import Disclaimer from './components/Disclaimer';
import AppMenu from './components/AppMenu';

type Screen = 'prompt' | 'history' | 'admin' | 'subscription' | 'blog' | 'debug';

function AppContent() {
  const { isLoading, isSignedIn, user, login, signout } = useBasic();
  const [currentScreen, setCurrentScreen] = React.useState<Screen>('prompt');
  const [showLandingPage, setShowLandingPage] = React.useState(true);
  const [showModal, setShowModal] = useState<string | null>(null);

  // Debug logging
  React.useEffect(() => {
    console.log('Auth State Debug:', {
      isLoading,
      isSignedIn,
      user: user ? { email: user.email, name: user.name } : null,
      showLandingPage
    });
  }, [isLoading, isSignedIn, user, showLandingPage]);

  // SEO title based on current screen
  const getPageTitle = () => {
    switch (currentScreen) {
      case 'prompt':
        return 'AI Music Prompter - Professional Music Prompts for Suno AI & Udio';
      case 'history':
        return 'Prompt History - AI Music Prompter';
      case 'blog':
        return 'AI Music Blog - Tips, Tutorials & Guides | AI Music Prompter';
      case 'subscription':
        return 'Pro Subscription - Unlimited AI Music Prompts | AI Music Prompter';
      case 'admin':
        return 'Admin Dashboard - AI Music Prompter';
      case 'debug':
        return 'Debug Panel - AI Music Prompter';
      default:
        return 'AI Music Prompter - Professional Music Prompts for Suno AI & Udio';
    }
  };

  const getPageDescription = () => {
    switch (currentScreen) {
      case 'prompt':
        return 'Generate professional AI music prompts for Suno AI, Udio, and other platforms. Create perfect prompts with our advanced tool featuring genre templates, mood controls, and expert optimization.';
      case 'history':
        return 'Access your saved AI music prompts and prompt history. Manage, edit, and reuse your best music generation prompts.';
      case 'blog':
        return 'Learn AI music generation with expert tutorials, tips, and guides. Master Suno AI, Udio, and other platforms with our comprehensive blog.';
      case 'subscription':
        return 'Upgrade to AI Music Prompter Pro for unlimited prompts, advanced features, and priority support. Perfect for professional music creators.';
      default:
        return 'Generate professional AI music prompts for Suno AI, Udio, and other platforms. Create perfect prompts with our advanced tool featuring genre templates, mood controls, and expert optimization.';
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <SEOHead 
          title="Loading - AI Music Prompter"
          description="AI Music Prompter is loading. Please wait while we prepare your professional music prompt generator."
        />
        <Text style={styles.text}>Loading...</Text>
        <Text style={styles.subtitle}>Checking authentication...</Text>
      </View>
    );
  }

  // Show landing page if not signed in and landing page hasn't been dismissed
  if (!isSignedIn && showLandingPage) {
    return (
      <>
        <SEOHead 
          title="AI Music Prompter - Professional Music Prompts for Suno AI, Udio & More"
          description="Generate professional AI music prompts for Suno AI, Udio, and other platforms. Create perfect prompts with our advanced tool featuring genre templates, mood controls, and expert optimization."
          keywords={[
            'AI music prompts',
            'Suno AI prompts',
            'Udio prompts',
            'AI music generation',
            'music prompt generator',
            'AI music tool',
            'music production AI',
            'prompt engineering music',
            'AI music creator',
            'music AI prompts',
            'professional music prompts',
            'AI music software'
          ]}
        />
        <ModernLandingPage 
          onGetStarted={() => {
            console.log('Landing page dismissed');
            setShowLandingPage(false);
          }}
        />
      </>
    );
  }

  if (!isSignedIn) {
    return (
      <View style={styles.container}>
        <SEOHead 
          title="Sign In - AI Music Prompter"
          description="Sign in to AI Music Prompter to access professional music prompt generation, save your prompts, and unlock advanced features."
        />
        <View style={styles.titleContainer}>
          <IconFallback name="music-note" size={28} color="#ffffff" />
          <Text style={styles.title}>AI Music Prompter</Text>
        </View>
        <Text style={styles.subtitle}>Sign in to create professional music prompts</Text>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => {
            console.log('Login button pressed');
            login();
          }}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, styles.backButton]} 
          onPress={() => setShowLandingPage(true)}
        >
          <View style={styles.buttonContent}>
            <IconFallback name="arrow-back" size={16} color="#ffffff" />
            <Text style={styles.buttonText}>Back to Home</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, styles.blogButton]} 
          onPress={() => setCurrentScreen('blog')}
        >
          <View style={styles.buttonContent}>
            <IconFallback name="menu" size={16} color="#ffffff" />
            <Text style={styles.buttonText}>Read Blog</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#FF9800' }]} 
          onPress={() => setCurrentScreen('debug')}
        >
          <View style={styles.buttonContent}>
            <IconFallback name="search" size={16} color="#ffffff" />
            <Text style={styles.buttonText}>Debug Auth</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  // This should show after successful login
  console.log('Rendering authenticated app interface');
  
  const navigateToSubscription = () => {
    setCurrentScreen('subscription');
  };

  const handleLogout = async () => {
    try {
      console.log('Logging out...');
      await signout();
      setShowLandingPage(true);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleNavigateToPrompt = () => {
    console.log('Navigating to prompt screen from:', currentScreen);
    setCurrentScreen('prompt');
    // Force a re-render by briefly switching away and back
    if (currentScreen === 'prompt') {
      setCurrentScreen('history');
      setTimeout(() => setCurrentScreen('prompt'), 10);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'prompt':
        return <PromptFormScreen onNavigateToSubscription={navigateToSubscription} />;
      case 'history':
        return <HistoryScreen onNavigateToPrompt={handleNavigateToPrompt} />;
      case 'admin':
        return <AdminScreen onNavigateToPrompt={handleNavigateToPrompt} />;
      case 'subscription':
        return <SubscriptionScreen onNavigateToPrompt={handleNavigateToPrompt} />;
      case 'blog':
        return <BlogScreen onNavigateToPrompt={() => setCurrentScreen('prompt')} />;
      case 'debug':
        return <AuthDebug />;
      default:
        return <PromptFormScreen onNavigateToSubscription={navigateToSubscription} />;
    }
  };

  const isAdmin = user?.email === 'drremotework@gmail.com';

  return (
    <PromptHistoryProvider>
      <SEOHead 
        title={getPageTitle()}
        description={getPageDescription()}
        keywords={[
          'AI music prompts',
          'Suno AI prompts',
          'Udio prompts',
          'AI music generation',
          'music prompt generator',
          'AI music tool',
          'music production AI',
          'prompt engineering music'
        ]}
      />
      <View style={styles.appContainer}>
        {/* Debug Info */}
        <View style={{ padding: 10, backgroundColor: '#333', borderBottomWidth: 1, borderBottomColor: '#555' }}>
          <Text style={{ color: '#fff', fontSize: 12 }}>
            Debug: User: {user?.email || 'No email'} | Signed In: {isSignedIn ? 'Yes' : 'No'}
          </Text>
        </View>

        {/* Navigation Bar */}
        <View style={styles.navbar}>
          <TouchableOpacity 
            style={[styles.navButton, currentScreen === 'prompt' && styles.activeNavButton]}
            onPress={() => {
              console.log('Prompter button pressed, forcing refresh');
              // Force a refresh of the prompt screen even if already active
              setCurrentScreen('history');
              setTimeout(() => setCurrentScreen('prompt'), 50);
            }}
            activeOpacity={0.7}
          >
            <View style={styles.navButtonContent}>
              <IconFallback name="music-note" size={12} color={currentScreen === 'prompt' ? '#ffffff' : '#cccccc'} />
              <Text style={[styles.navButtonText, currentScreen === 'prompt' && styles.activeNavButtonText]}>
                Prompter
              </Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.navButton, currentScreen === 'history' && styles.activeNavButton]}
            onPress={() => setCurrentScreen('history')}
          >
            <View style={styles.navButtonContent}>
              <IconFallback name="history" size={12} color={currentScreen === 'history' ? '#ffffff' : '#cccccc'} />
              <Text style={[styles.navButtonText, currentScreen === 'history' && styles.activeNavButtonText]}>
                History
              </Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.navButton, currentScreen === 'blog' && styles.activeNavButton]}
            onPress={() => setCurrentScreen('blog')}
          >
            <View style={styles.navButtonContent}>
              <IconFallback name="menu" size={12} color={currentScreen === 'blog' ? '#ffffff' : '#cccccc'} />
              <Text style={[styles.navButtonText, currentScreen === 'blog' && styles.activeNavButtonText]}>
                Blog
              </Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.navButton, currentScreen === 'subscription' && styles.activeNavButton]}
            onPress={() => setCurrentScreen('subscription')}
          >
            <View style={styles.navButtonContent}>
              <IconFallback name="star" size={12} color={currentScreen === 'subscription' ? '#ffffff' : '#cccccc'} />
              <Text style={[styles.navButtonText, currentScreen === 'subscription' && styles.activeNavButtonText]}>
                Pro
              </Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.navButton, currentScreen === 'debug' && styles.activeNavButton]}
            onPress={() => setCurrentScreen('debug')}
          >
            <View style={styles.navButtonContent}>
              <IconFallback name="search" size={12} color={currentScreen === 'debug' ? '#ffffff' : '#cccccc'} />
              <Text style={[styles.navButtonText, currentScreen === 'debug' && styles.activeNavButtonText]}>
                Debug
              </Text>
            </View>
          </TouchableOpacity>
          
          {isAdmin && (
            <TouchableOpacity 
              style={[styles.navButton, currentScreen === 'admin' && styles.activeNavButton]}
              onPress={() => setCurrentScreen('admin')}
            >
              <View style={styles.navButtonContent}>
                <IconFallback name="settings" size={12} color={currentScreen === 'admin' ? '#ffffff' : '#cccccc'} />
                <Text style={[styles.navButtonText, currentScreen === 'admin' && styles.activeNavButtonText]}>
                  Admin
                </Text>
              </View>
            </TouchableOpacity>
          )}

          {/* Logout Button */}
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <IconFallback name="logout" size={14} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Screen Content */}
        <View style={styles.screenContainer}>
          {renderScreen()}
        </View>
      </View>
    </PromptHistoryProvider>
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('prompter');
  const [showModal, setShowModal] = useState<string | null>(null);

  const renderModal = () => {
    switch (showModal) {
      case 'menu':
        return (
          <AppMenu
            onClose={() => setShowModal(null)}
            onShowSupport={() => setShowModal('support')}
            onShowPrivacy={() => setShowModal('privacy')}
            onShowTerms={() => setShowModal('terms')}
            onShowAbout={() => setShowModal('about')}
            onShowDisclaimer={() => setShowModal('disclaimer')}
            onNavigateToBlog={() => {
              setShowModal(null);
              setCurrentScreen('blog');
            }}
          />
        );
      case 'support':
        return <SupportCenter onClose={() => setShowModal(null)} />;
      case 'privacy':
        return <PrivacyPolicy onClose={() => setShowModal(null)} />;
      case 'terms':
        return <TermsOfService onClose={() => setShowModal(null)} />;
      case 'about':
        return <AboutContact onClose={() => setShowModal(null)} />;
      case 'disclaimer':
        return <Disclaimer onClose={() => setShowModal(null)} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View style={styles.container}>
        {/* Main Content */}
        {currentScreen === 'prompter' && (
          <PromptFormScreen 
            onNavigateToBlog={() => setCurrentScreen('blog')}
            onShowMenu={() => setShowModal('menu')}
          />
        )}
        
        {currentScreen === 'blog' && (
          <BlogScreen 
            onNavigateToPrompt={() => setCurrentScreen('prompter')}
          />
        )}

        {/* Modal Overlay */}
        {showModal && (
          <View style={styles.modalOverlay}>
            {renderModal()}
          </View>
        )}

        {/* Floating Action Buttons */}
        <View style={styles.fabContainer}>
          {/* Menu FAB */}
          <TouchableOpacity 
            style={[styles.fab, styles.menuFab]}
            onPress={() => setShowModal('menu')}
          >
            <IconFallback name="menu" size={24} color="#ffffff" />
          </TouchableOpacity>

          {/* Support FAB */}
          <TouchableOpacity 
            style={[styles.fab, styles.supportFab]}
            onPress={() => setShowModal('support')}
          >
            <IconFallback name="help" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  appContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  navbar: {
    flexDirection: 'row',
    backgroundColor: '#2a2a2a',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#444444',
    alignItems: 'center',
  },
  navButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 6,
    marginHorizontal: 1,
    borderRadius: 8,
    alignItems: 'center',
  },
  navButtonContent: {
    alignItems: 'center',
    gap: 2,
  },
  activeNavButton: {
    backgroundColor: '#4CAF50',
  },
  navButtonText: {
    color: '#cccccc',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  activeNavButtonText: {
    color: '#ffffff',
  },
  logoutButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 5,
    borderRadius: 6,
    backgroundColor: '#f44336',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
  },
  screenContainer: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 30,
  },
  text: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backButton: {
    backgroundColor: '#666666',
    marginTop: 10,
  },
  blogButton: {
    backgroundColor: '#4CAF50',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    zIndex: 1000,
  },
  supportFab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    zIndex: 999,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    gap: 12,
    zIndex: 999,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  menuFab: {
    backgroundColor: '#2196F3',
  },
  supportFab: {
    backgroundColor: '#4CAF50',
  },
});
