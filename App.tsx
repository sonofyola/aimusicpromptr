import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Platform, Image } from 'react-native';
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
  const [showSupport, setShowSupport] = useState<boolean>(false);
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
        return <PromptFormScreen 
          onNavigateToSubscription={() => setCurrentScreen('subscription')}
          onNavigateToBlog={() => setCurrentScreen('blog')}
          onShowSupport={() => setShowSupport(true)}
        />;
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
        return <PromptFormScreen 
          onNavigateToSubscription={() => setCurrentScreen('subscription')}
          onNavigateToBlog={() => setCurrentScreen('blog')}
          onShowSupport={() => setShowSupport(true)}
        />;
    }
  };

  const isAdmin = user?.email === 'drremotework@gmail.com';

  return (
    <View style={styles.container}>
      <SEOHead 
        title={getPageTitle()}
        description={getPageDescription()}
      />
      
      {/* Navigation Bar */}
      <SafeAreaView style={[styles.navBar, { paddingTop: safeTopPadding }]} edges={['top', 'left', 'right']}>
        <View style={styles.navContent}>
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => setShowModal('menu')}
          >
            <IconFallback name="menu" size={24} color="#4CAF50" />
          </TouchableOpacity>
          
          <View style={styles.navTitle}>
            <IconFallback name="music-note" size={20} color="#4CAF50" />
            <Text style={styles.navTitleText}>AI Music Prompter</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={handleLogout}
          >
            <IconFallback name="logout" size={24} color="#4CAF50" />
          </TouchableOpacity>
        </View>
        
        {/* Tab Navigation */}
        <View style={styles.tabBar}>
          <TouchableOpacity 
            style={[styles.tab, currentScreen === 'prompt' && styles.activeTab]}
            onPress={() => setCurrentScreen('prompt')}
          >
            <IconFallback name="create" size={20} color={currentScreen === 'prompt' ? '#4CAF50' : '#888'} />
            <Text style={[styles.tabText, currentScreen === 'prompt' && styles.activeTabText]}>Prompt</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.tab, currentScreen === 'history' && styles.activeTab]}
            onPress={() => setCurrentScreen('history')}
          >
            <IconFallback name="history" size={20} color={currentScreen === 'history' ? '#4CAF50' : '#888'} />
            <Text style={[styles.tabText, currentScreen === 'history' && styles.activeTabText]}>History</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.tab, currentScreen === 'blog' && styles.activeTab]}
            onPress={() => setCurrentScreen('blog')}
          >
            <IconFallback name="article" size={20} color={currentScreen === 'blog' ? '#4CAF50' : '#888'} />
            <Text style={[styles.tabText, currentScreen === 'blog' && styles.activeTabText]}>Blog</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.tab, currentScreen === 'subscription' && styles.activeTab]}
            onPress={() => setCurrentScreen('subscription')}
          >
            <IconFallback name="star" size={20} color={currentScreen === 'subscription' ? '#4CAF50' : '#888'} />
            <Text style={[styles.tabText, currentScreen === 'subscription' && styles.activeTabText]}>Pro</Text>
          </TouchableOpacity>
          
          {isAdmin && (
            <TouchableOpacity 
              style={[styles.tab, currentScreen === 'admin' && styles.activeTab]}
              onPress={() => setCurrentScreen('admin')}
            >
              <IconFallback name="admin-panel-settings" size={20} color={currentScreen === 'admin' ? '#4CAF50' : '#888'} />
              <Text style={[styles.tabText, currentScreen === 'admin' && styles.activeTabText]}>Admin</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      {/* Main Content */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* Modals */}
      {renderModal()}
      
      {/* Support Modal */}
      {showSupport && (
        <SupportCenter onClose={() => setShowSupport(false)} />
      )}
    </View>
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
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  navBar: {
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  navContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  navButton: {
    padding: 8,
  },
  navTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navTitleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#2a2a2a',
    paddingVertical: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  activeTab: {
    backgroundColor: '#333',
    borderRadius: 8,
    marginHorizontal: 4,
  },
  tabText: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  activeTabText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  text: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: '#cccccc',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: '#666666',
  },
  blogButton: {
    backgroundColor: '#2196F3',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
