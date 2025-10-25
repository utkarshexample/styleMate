// Analytics utility for tracking user interactions
// This can be easily extended to integrate with Google Analytics, Hotjar, etc.

class Analytics {
  constructor() {
    this.events = [];
    this.isEnabled = true;
  }

  // Track custom events
  trackEvent(eventName, properties = {}) {
    if (!this.isEnabled) return;

    const event = {
      name: eventName,
      properties: {
        ...properties,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      },
    };

    this.events.push(event);
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', event);
    }

    // Send to external analytics services
    this.sendToExternalServices(event);
  }

  // Send events to external analytics services
  sendToExternalServices(event) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', event.name, event.properties);
    }

    // Google Analytics Universal
    if (typeof ga !== 'undefined') {
      ga('send', 'event', 'StyleMate', event.name, JSON.stringify(event.properties));
    }

    // Hotjar
    if (typeof hj !== 'undefined') {
      hj('event', event.name);
    }

    // Custom analytics endpoint (replace with your actual endpoint)
    this.sendToCustomEndpoint(event);
  }

  // Send to custom analytics endpoint
  async sendToCustomEndpoint(event) {
    try {
      // Replace with your actual analytics endpoint
      const endpoint = process.env.REACT_APP_ANALYTICS_ENDPOINT || '/api/analytics';
      
      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      });
    } catch (error) {
      console.warn('Failed to send analytics event:', error);
    }
  }

  // Track page views
  trackPageView(pageName, properties = {}) {
    this.trackEvent('page_view', {
      page: pageName,
      ...properties,
    });
  }

  // Track user interactions
  trackInteraction(interactionType, element, properties = {}) {
    this.trackEvent('user_interaction', {
      interaction_type: interactionType,
      element: element,
      ...properties,
    });
  }

  // Track errors
  trackError(error, context = {}) {
    this.trackEvent('error', {
      error_message: error.message,
      error_stack: error.stack,
      ...context,
    });
  }

  // Get all tracked events
  getEvents() {
    return this.events;
  }

  // Clear events
  clearEvents() {
    this.events = [];
  }

  // Enable/disable analytics
  setEnabled(enabled) {
    this.isEnabled = enabled;
  }
}

// Create singleton instance
const analytics = new Analytics();

// Export functions for easy use
export const trackEvent = (eventName, properties) => {
  analytics.trackEvent(eventName, properties);
};

export const trackPageView = (pageName, properties) => {
  analytics.trackPageView(pageName, properties);
};

export const trackInteraction = (interactionType, element, properties) => {
  analytics.trackInteraction(interactionType, element, properties);
};

export const trackError = (error, context) => {
  analytics.trackError(error, context);
};

export default analytics;
