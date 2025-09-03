import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useBasic, BasicProvider } from '@basictech/expo';
import { schema } from './basic.config';

// Import all the components and contexts
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UsageProvider } from './contexts/UsageContext';
import { MaintenanceProvider } from './contexts/MaintenanceContext';
import { PromptHistoryProvider } from './contexts/PromptHistoryContext';

// Import components
import SEOHead from './components/SEOHead';
import ModernLandingPage from './components/ModernLandingPage';
import IconFallback from './components/IconFallback';
import AppMenu from './components/AppMenu';
import SupportCenter from './components/SupportCenter';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import AboutContact from './components/AboutContact';
import Disclaimer from './components/Disclaimer';
import CookieConsent from './components/CookieConsent';

// Import screens
import PromptFormScreen from './screens/PromptFormScreen';
import HistoryScreen from './screens/HistoryScreen';
import AdminScreen from './screens/AdminScreen';
import SubscriptionScreen from './screens/SubscriptionScreen';
import BlogScreen from './screens/BlogScreen';
import AuthDebug from './components/AuthDebug';

type Screen = 'prompt' | 'history' | 'admin' | 'subscription' | 'blog' | 'debug';

function AppContent() {
  const { isLoading, isSignedIn, user, login, signout } = useBasic();
  const [currentScreen, setCurrentScreen] = React.useState<Screen>('prompt');
  const [showLandingPage, setShowLandingPage] = React.useState(true);
  const [showModal, setShowModal] = useState<string | null>(null);
  const insets = useSafeAreaInsets();

  // Calculate safe top padding - use the larger of StatusBar height or safe area inset
  const safeTopPadding = Math.max(
    Platform.OS === 'ios' ? 0 : StatusBar.currentHeight || 0,
    insets.top,
    50 // Minimum 50px padding as fallback
  );

  console.log('Safe area debug:', {
    'insets.top': insets.top,
    'StatusBar.currentHeight': StatusBar.currentHeight,
    'safeTopPadding': safeTopPadding,
    'Platform.OS': Platform.OS
  });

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
    <>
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
      <View style={[styles.appContainer, { paddingTop: safeTopPadding }]}>
        {/* App Header */}
        <View style={styles.appHeader}>
          <View style={styles.titleContainer}>
            <IconFallback name="music-note" size={24} color="#4CAF50" />
            <Text style={styles.appTitle}>AI Music Prompter</Text>
          </View>
        </View>

        {/* Navigation Bar */}
        <View style={styles.navbar}>
          <TouchableOpacity 
            style={[styles.navButton, currentScreen === 'prompt' && styles.activeNavButton]}
            onPress={() => setCurrentScreen('prompt')}
          >
            <View style={styles.navButtonContent}>
              <MaterialIcons 
                name="create" 
                size={16} 
                color={currentScreen === 'prompt' ? '#ffffff' : '#cccccc'} 
              />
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
              <MaterialIcons 
                name="history" 
                size={16} 
                color={currentScreen === 'history' ? '#ffffff' : '#cccccc'} 
              />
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
              <MaterialIcons 
                name="article" 
                size={16} 
                color={currentScreen === 'blog' ? '#ffffff' : '#cccccc'} 
              />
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
              <MaterialIcons 
                name="star" 
                size={16} 
                color={currentScreen === 'subscription' ? '#ffffff' : '#cccccc'} 
              />
              <Text style={[styles.navButtonText, currentScreen === 'subscription' && styles.activeNavButtonText]}>
                Pro
              </Text>
            </View>
          </TouchableOpacity>

          {isAdmin && (
            <TouchableOpacity 
              style={[styles.navButton, currentScreen === 'admin' && styles.activeNavButton]}
              onPress={() => setCurrentScreen('admin')}
            >
              <View style={styles.navButtonContent}>
                <MaterialIcons 
                  name="admin-panel-settings" 
                  size={16} 
                  color={currentScreen === 'admin' ? '#ffffff' : '#cccccc'} 
                />
                <Text style={[styles.navButtonText, currentScreen === 'admin' && styles.activeNavButtonText]}>
                  Admin
                </Text>
              </View>
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <MaterialIcons name="exit-to-app" size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Screen Content */}
        <View style={styles.screenContainer}>
          {renderScreen()}
        </View>

        {/* Modal Overlay */}
        {showModal && (
          <View style={styles.modalOverlay}>
            {renderModal()}
          </View>
        )}

        {/* Floating Action Buttons */}
        <View style={[styles.fabContainer, { bottom: 30 + insets.bottom }]}>
          <TouchableOpacity 
            style={styles.supportButton}
            onPress={() => setShowModal('support')}
          >
            <Text style={styles.supportButtonText}>HELP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <BasicProvider project_id={schema.project_id} schema={schema}>
        <ThemeProvider>
          <NotificationProvider>
            <UsageProvider>
              <MaintenanceProvider>
                <PromptHistoryProvider>
                  <AppContent />
                  <CookieConsent />
                </PromptHistoryProvider>
              </MaintenanceProvider>
            </UsageProvider>
          </NotificationProvider>
        </ThemeProvider>
      </BasicProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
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
  appHeader: {
    backgroundColor: '#2a2a2a',
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#444444',
    alignItems: 'center',
    minHeight: 80,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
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
    gap: 8,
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
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    right: 20,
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
  supportButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  supportButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  fabText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  }
});
