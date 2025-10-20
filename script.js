/**
 * World Clock Application
 * Self-explanatory, minimalist time zone dashboard with faceted navigation
 * Optimized for impatient users with strict response-time budgets
 */

class WorldClock {
  constructor() {
    this.timeZones = [];
    this.filteredTimeZones = [];
    this.selectedFilters = {
      region: [],
      hours: [],
      search: ''
    };
    this.updateInterval = null;
    this.performanceStartTime = performance.now();
    
    this.init();
  }

  /**
   * Initialize the application
   * Performance target: Complete initialization within 100ms
   */
  async init() {
    try {
      // Show loading state immediately for user feedback
      this.showLoading();
      
      // Load default time zones
      await this.loadDefaultTimeZones();
      
      // Initialize theme from localStorage or system preference
      this.initializeTheme();
      
      // Set up event listeners
      this.setupEventListeners();
      
      // Populate timezone selector
      this.populateTimezoneSelector();
      
      // Apply initial filters and render
      this.applyFilters();
      
      // Start clock updates
      this.startClockUpdates();
      
      // Hide loading state
      this.hideLoading();
      
      // Log initialization performance
      const initTime = performance.now() - this.performanceStartTime;
      console.log(`World Clock initialized in ${initTime.toFixed(2)}ms`);
      
    } catch (error) {
      console.error('Failed to initialize World Clock:', error);
      this.showError('Failed to load time zones. Please refresh the page.');
    }
  }

  /**
   * Load default time zones data
   * Major cities across all continents for global coordination
   */
  async loadDefaultTimeZones() {
    // Simulate API call with immediate resolution for demo
    // In production, this would fetch from a timezone API
    const defaultZones = [
      // Americas
      { id: 'america-new-york', city: 'New York', country: 'United States', timezone: 'America/New_York', region: 'America', coordinates: [40.7128, -74.0060] },
      { id: 'america-los-angeles', city: 'Los Angeles', country: 'United States', timezone: 'America/Los_Angeles', region: 'America', coordinates: [34.0522, -118.2437] },
      { id: 'america-chicago', city: 'Chicago', country: 'United States', timezone: 'America/Chicago', region: 'America', coordinates: [41.8781, -87.6298] },
      { id: 'america-toronto', city: 'Toronto', country: 'Canada', timezone: 'America/Toronto', region: 'America', coordinates: [43.6532, -79.3832] },
      { id: 'america-sao-paulo', city: 'São Paulo', country: 'Brazil', timezone: 'America/Sao_Paulo', region: 'America', coordinates: [-23.5505, -46.6333] },
      { id: 'america-mexico-city', city: 'Mexico City', country: 'Mexico', timezone: 'America/Mexico_City', region: 'America', coordinates: [19.4326, -99.1332] },
      { id: 'america-buenos-aires', city: 'Buenos Aires', country: 'Argentina', timezone: 'America/Argentina/Buenos_Aires', region: 'America', coordinates: [-34.6037, -58.3816] },
      { id: 'america-lima', city: 'Lima', country: 'Peru', timezone: 'America/Lima', region: 'America', coordinates: [-12.0464, -77.0428] },
      { id: 'america-bogota', city: 'Bogotá', country: 'Colombia', timezone: 'America/Bogota', region: 'America', coordinates: [4.7110, -74.0721] },
      { id: 'america-caracas', city: 'Caracas', country: 'Venezuela', timezone: 'America/Caracas', region: 'America', coordinates: [10.4806, -66.9036] },
      { id: 'america-santiago', city: 'Santiago', country: 'Chile', timezone: 'America/Santiago', region: 'America', coordinates: [-33.4489, -70.6693] },
      { id: 'america-vancouver', city: 'Vancouver', country: 'Canada', timezone: 'America/Vancouver', region: 'America', coordinates: [49.2827, -123.1207] },

      // Europe
      { id: 'europe-london', city: 'London', country: 'United Kingdom', timezone: 'Europe/London', region: 'Europe', coordinates: [51.5074, -0.1278] },
      { id: 'europe-paris', city: 'Paris', country: 'France', timezone: 'Europe/Paris', region: 'Europe', coordinates: [48.8566, 2.3522] },
      { id: 'europe-berlin', city: 'Berlin', country: 'Germany', timezone: 'Europe/Berlin', region: 'Europe', coordinates: [52.5200, 13.4050] },
      { id: 'europe-madrid', city: 'Madrid', country: 'Spain', timezone: 'Europe/Madrid', region: 'Europe', coordinates: [40.4168, -3.7038] },
      { id: 'europe-rome', city: 'Rome', country: 'Italy', timezone: 'Europe/Rome', region: 'Europe', coordinates: [41.9028, 12.4964] },
      { id: 'europe-amsterdam', city: 'Amsterdam', country: 'Netherlands', timezone: 'Europe/Amsterdam', region: 'Europe', coordinates: [52.3676, 4.9041] },
      { id: 'europe-stockholm', city: 'Stockholm', country: 'Sweden', timezone: 'Europe/Stockholm', region: 'Europe', coordinates: [59.3293, 18.0686] },
      { id: 'europe-moscow', city: 'Moscow', country: 'Russia', timezone: 'Europe/Moscow', region: 'Europe', coordinates: [55.7558, 37.6176] },

      // Asia
      { id: 'asia-tokyo', city: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', region: 'Asia', coordinates: [35.6762, 139.6503] },
      { id: 'asia-shanghai', city: 'Shanghai', country: 'China', timezone: 'Asia/Shanghai', region: 'Asia', coordinates: [31.2304, 121.4737] },
      { id: 'asia-mumbai', city: 'Mumbai', country: 'India', timezone: 'Asia/Kolkata', region: 'Asia', coordinates: [19.0760, 72.8777] },
      { id: 'asia-singapore', city: 'Singapore', country: 'Singapore', timezone: 'Asia/Singapore', region: 'Asia', coordinates: [1.3521, 103.8198] },
      { id: 'asia-hong-kong', city: 'Hong Kong', country: 'Hong Kong', timezone: 'Asia/Hong_Kong', region: 'Asia', coordinates: [22.3193, 114.1694] },
      { id: 'asia-seoul', city: 'Seoul', country: 'South Korea', timezone: 'Asia/Seoul', region: 'Asia', coordinates: [37.5665, 126.9780] },
      { id: 'asia-bangkok', city: 'Bangkok', country: 'Thailand', timezone: 'Asia/Bangkok', region: 'Asia', coordinates: [13.7563, 100.5018] },
      { id: 'asia-dubai', city: 'Dubai', country: 'UAE', timezone: 'Asia/Dubai', region: 'Asia', coordinates: [25.2048, 55.2708] },
      { id: 'asia-jakarta', city: 'Jakarta', country: 'Indonesia', timezone: 'Asia/Jakarta', region: 'Asia', coordinates: [-6.2088, 106.8456] },
      { id: 'asia-manila', city: 'Manila', country: 'Philippines', timezone: 'Asia/Manila', region: 'Asia', coordinates: [14.5995, 120.9842] },

      // Africa
      { id: 'africa-cairo', city: 'Cairo', country: 'Egypt', timezone: 'Africa/Cairo', region: 'Africa', coordinates: [30.0444, 31.2357] },
      { id: 'africa-lagos', city: 'Lagos', country: 'Nigeria', timezone: 'Africa/Lagos', region: 'Africa', coordinates: [6.5244, 3.3792] },
      { id: 'africa-johannesburg', city: 'Johannesburg', country: 'South Africa', timezone: 'Africa/Johannesburg', region: 'Africa', coordinates: [-26.2041, 28.0473] },
      { id: 'africa-casablanca', city: 'Casablanca', country: 'Morocco', timezone: 'Africa/Casablanca', region: 'Africa', coordinates: [33.5731, -7.5898] },

      // Oceania/Australia
      { id: 'australia-sydney', city: 'Sydney', country: 'Australia', timezone: 'Australia/Sydney', region: 'Australia', coordinates: [-33.8688, 151.2093] },
      { id: 'australia-melbourne', city: 'Melbourne', country: 'Australia', timezone: 'Australia/Melbourne', region: 'Australia', coordinates: [-37.8136, 144.9631] },
      { id: 'pacific-auckland', city: 'Auckland', country: 'New Zealand', timezone: 'Pacific/Auckland', region: 'Australia', coordinates: [-36.8485, 174.7633] }
    ];

    // Load from localStorage or use defaults
    const savedZones = localStorage.getItem('worldclock-timezones');
    this.timeZones = savedZones ? JSON.parse(savedZones) : defaultZones;
    
    // Ensure each timezone has required properties
    this.timeZones = this.timeZones.map(zone => ({
      ...zone,
      isCustom: savedZones ? (zone.isCustom || false) : false,
      addedAt: zone.addedAt || Date.now()
    }));
  }

  /**
   * Initialize theme system
   * Check localStorage preference, then system preference
   */
  initializeTheme() {
    const savedTheme = localStorage.getItem('worldclock-theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let theme = 'light';
    if (savedTheme) {
      theme = savedTheme;
    } else if (systemDark) {
      theme = 'dark';
    }
    
    this.setTheme(theme);
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('worldclock-theme')) {
        this.setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  /**
   * Set theme and update UI
   * Performance target: Complete theme change within 100ms
   */
  setTheme(theme) {
    const startTime = performance.now();
    
    document.body.className = `theme-${theme}`;
    localStorage.setItem('worldclock-theme', theme);
    
    // Update theme toggle button state
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    
    if (theme === 'dark') {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    } else {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    }
    
    const themeTime = performance.now() - startTime;
    console.log(`Theme changed to ${theme} in ${themeTime.toFixed(2)}ms`);
  }

  /**
   * Set up all event listeners
   * Debounced inputs for performance
   */
  setupEventListeners() {
    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const currentTheme = document.body.classList.contains('theme-dark') ? 'dark' : 'light';
      this.setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    // Search filter with debouncing
    const searchInput = document.getElementById('search-filter');
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.selectedFilters.search = e.target.value.toLowerCase().trim();
        this.applyFilters();
      }, 150); // 150ms debounce for responsive search
    });

    // Region facets
    document.getElementById('region-facets').addEventListener('change', (e) => {
      if (e.target.type === 'checkbox' && e.target.dataset.facet === 'region') {
        const region = e.target.value;
        if (e.target.checked) {
          this.selectedFilters.region.push(region);
        } else {
          this.selectedFilters.region = this.selectedFilters.region.filter(r => r !== region);
        }
        this.applyFilters();
      }
    });

    // Business hours facets
    document.querySelectorAll('input[data-facet="hours"]').forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const value = e.target.value;
        if (e.target.checked) {
          this.selectedFilters.hours.push(value);
        } else {
          this.selectedFilters.hours = this.selectedFilters.hours.filter(h => h !== value);
        }
        this.applyFilters();
      });
    });

    // Clear filters
    document.getElementById('clear-filters').addEventListener('click', () => {
      this.clearAllFilters();
    });

    // Add timezone modal
    document.getElementById('add-timezone').addEventListener('click', () => {
      this.openAddTimezoneModal();
    });

    // Add timezone form
    document.getElementById('add-timezone-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.addCustomTimezone();
    });

    // Modal close events
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
      }
    });

    // Handle window visibility change to update clocks when tab becomes active
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.updateAllClocks();
      }
    });
  }

  /**
   * Apply current filters to timezone list
   * Performance target: Complete filtering within 100ms
   */
  applyFilters() {
    const startTime = performance.now();
    
    let filtered = [...this.timeZones];

    // Apply region filter
    if (this.selectedFilters.region.length > 0) {
      filtered = filtered.filter(zone => 
        this.selectedFilters.region.includes(zone.region)
      );
    }

    // Apply search filter
    if (this.selectedFilters.search) {
      const searchTerm = this.selectedFilters.search;
      filtered = filtered.filter(zone =>
        zone.city.toLowerCase().includes(searchTerm) ||
        zone.country.toLowerCase().includes(searchTerm) ||
        zone.timezone.toLowerCase().includes(searchTerm)
      );
    }

    // Apply business hours filter
    if (this.selectedFilters.hours.length > 0) {
      const now = new Date();
      filtered = filtered.filter(zone => {
        const zoneTime = new Date(now.toLocaleString("en-US", {timeZone: zone.timezone}));
        const hour = zoneTime.getHours();
        const day = zoneTime.getDay();
        
        return this.selectedFilters.hours.some(filter => {
          if (filter === 'business') {
            return hour >= 9 && hour < 17 && day >= 1 && day <= 5;
          }
          if (filter === 'weekend') {
            return day === 0 || day === 6;
          }
          return false;
        });
      });
    }

    this.filteredTimeZones = filtered;
    this.updateFacetCounts();
    this.renderClocks();
    this.updateResultsCount();

    const filterTime = performance.now() - startTime;
    console.log(`Filters applied in ${filterTime.toFixed(2)}ms`);
  }

  /**
   * Update facet counts based on current filters
   */
  updateFacetCounts() {
    // Count regions
    const regionCounts = {};
    this.filteredTimeZones.forEach(zone => {
      regionCounts[zone.region] = (regionCounts[zone.region] || 0) + 1;
    });

    // Update region count displays
    Object.keys(regionCounts).forEach(region => {
      const countElement = document.getElementById(`count-${region}`);
      if (countElement) {
        countElement.textContent = `(${regionCounts[region]})`;
      }
    });

    // Count business hours
    const now = new Date();
    let businessCount = 0;
    let weekendCount = 0;

    this.filteredTimeZones.forEach(zone => {
      const zoneTime = new Date(now.toLocaleString("en-US", {timeZone: zone.timezone}));
      const hour = zoneTime.getHours();
      const day = zoneTime.getDay();
      
      if (hour >= 9 && hour < 17 && day >= 1 && day <= 5) {
        businessCount++;
      }
      if (day === 0 || day === 6) {
        weekendCount++;
      }
    });

    document.getElementById('count-business').textContent = `(${businessCount})`;
    document.getElementById('count-weekend').textContent = `(${weekendCount})`;
  }

  /**
   * Clear all active filters
   */
  clearAllFilters() {
    // Clear filter state
    this.selectedFilters = {
      region: [],
      hours: [],
      search: ''
    };

    // Clear UI
    document.getElementById('search-filter').value = '';
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.checked = false;
    });

    // Reapply filters (which will show all zones)
    this.applyFilters();
  }

  /**
   * Render clock cards in grid
   * Performance target: Complete rendering within 250ms
   */
  renderClocks() {
    const startTime = performance.now();
    const grid = document.getElementById('cards-grid');
    const emptyState = document.getElementById('empty-state');

    if (this.filteredTimeZones.length === 0) {
      grid.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';

    // Use DocumentFragment for efficient DOM manipulation
    const fragment = document.createDocumentFragment();
    
    this.filteredTimeZones.forEach(zone => {
      const card = this.createClockCard(zone);
      fragment.appendChild(card);
    });

    // Replace all content at once
    grid.innerHTML = '';
    grid.appendChild(fragment);

    const renderTime = performance.now() - startTime;
    console.log(`${this.filteredTimeZones.length} clocks rendered in ${renderTime.toFixed(2)}ms`);
  }

  /**
   * Create a clock card element
   */
  createClockCard(zone) {
    const card = document.createElement('div');
    card.className = 'clock-card';
    card.dataset.timezoneId = zone.id;

    const now = new Date();
    const zoneTime = new Date(now.toLocaleString("en-US", {timeZone: zone.timezone}));
    const timeString = zoneTime.toLocaleTimeString('en-US', {
      hour12: true,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    });
    const dateString = zoneTime.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    // Calculate timezone offset
    const offset = -zoneTime.getTimezoneOffset() / 60;
    const offsetString = `UTC${offset >= 0 ? '+' : ''}${offset}`;

    // Determine status
    const hour = zoneTime.getHours();
    const day = zoneTime.getDay();
    let status = 'night';
    let statusText = 'Night Time';

    if (day === 0 || day === 6) {
      status = 'weekend';
      statusText = 'Weekend';
    } else if (hour >= 9 && hour < 17) {
      status = 'business';
      statusText = 'Business Hours';
    } else if (hour >= 17 && hour < 22) {
      status = 'evening';
      statusText = 'Evening';
    }

    card.innerHTML = `
      <div class="clock-card__header">
        <div class="clock-card__location">
          <h3 class="clock-card__city">${zone.city}</h3>
          <p class="clock-card__country">${zone.country}</p>
        </div>
        ${zone.isCustom ? `
          <button class="clock-card__remove" onclick="worldClock.removeTimezone('${zone.id}')" aria-label="Remove ${zone.city}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        ` : ''}
      </div>
      <div class="clock-card__time">
        <div class="clock-card__current-time" data-timezone="${zone.timezone}">${timeString}</div>
        <div class="clock-card__date">${dateString}</div>
        <div class="clock-card__timezone">${zone.timezone}</div>
      </div>
      <div class="clock-card__footer">
        <div class="clock-card__offset">
          <svg class="icon__feathericons" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
          ${offsetString}
        </div>
        <div class="clock-card__status status--${status}">
          ${statusText}
        </div>
      </div>
    `;

    return card;
  }

  /**
   * Update all visible clocks
   * Called every second via interval
   */
  updateAllClocks() {
    const timeElements = document.querySelectorAll('.clock-card__current-time');
    const now = new Date();

    timeElements.forEach(element => {
      const timezone = element.dataset.timezone;
      if (timezone) {
        try {
          const zoneTime = new Date(now.toLocaleString("en-US", {timeZone: timezone}));
          const timeString = zoneTime.toLocaleTimeString('en-US', {
            hour12: true,
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit'
          });
          element.textContent = timeString;
        } catch (error) {
          console.warn(`Failed to update time for timezone: ${timezone}`, error);
        }
      }
    });

    // Update business hours counts periodically
    if (Math.floor(now.getTime() / 1000) % 60 === 0) {
      this.updateFacetCounts();
    }
  }

  /**
   * Start clock update interval
   */
  startClockUpdates() {
    // Update immediately
    this.updateAllClocks();
    
    // Then update every second
    this.updateInterval = setInterval(() => {
      this.updateAllClocks();
    }, 1000);
  }

  /**
   * Update results count display
   */
  updateResultsCount() {
    const countElement = document.getElementById('results-count');
    const count = this.filteredTimeZones.length;
    const total = this.timeZones.length;
    
    if (count === total) {
      countElement.textContent = `${count} time zones`;
    } else {
      countElement.textContent = `${count} of ${total} time zones`;
    }
  }

  /**
   * Show loading state
   */
  showLoading() {
    document.getElementById('loading-state').style.display = 'flex';
    document.getElementById('cards-grid').style.display = 'none';
  }

  /**
   * Hide loading state
   */
  hideLoading() {
    document.getElementById('loading-state').style.display = 'none';
    document.getElementById('cards-grid').style.display = 'grid';
  }

  /**
   * Show error message
   */
  showError(message) {
    // Create or update error banner
    let errorBanner = document.getElementById('error-banner');
    if (!errorBanner) {
      errorBanner = document.createElement('div');
      errorBanner.id = 'error-banner';
      errorBanner.className = 'error-banner';
      errorBanner.innerHTML = `
        <div class="error-banner__content">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
          <span class="error-banner__message">${message}</span>
          <button class="error-banner__close" onclick="this.parentElement.parentElement.remove()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      `;
      document.body.insertBefore(errorBanner, document.body.firstChild);
    } else {
      errorBanner.querySelector('.error-banner__message').textContent = message;
    }
  }

  /**
   * Populate timezone selector for add modal
   */
  populateTimezoneSelector() {
    const select = document.getElementById('timezone-select');
    
    // Common timezones not in default list
    const additionalTimezones = [
      { value: 'America/Denver', text: 'Denver, USA (Mountain Time)' },
      { value: 'America/Phoenix', text: 'Phoenix, USA (Arizona Time)' },
      { value: 'Europe/Zurich', text: 'Zurich, Switzerland' },
      { value: 'Europe/Vienna', text: 'Vienna, Austria' },
      { value: 'Asia/Karachi', text: 'Karachi, Pakistan' },
      { value: 'Asia/Dhaka', text: 'Dhaka, Bangladesh' },
      { value: 'Asia/Tehran', text: 'Tehran, Iran' },
      { value: 'Australia/Perth', text: 'Perth, Australia' },
      { value: 'Pacific/Honolulu', text: 'Honolulu, USA' },
      { value: 'Pacific/Fiji', text: 'Suva, Fiji' }
    ];

    additionalTimezones.forEach(tz => {
      const option = document.createElement('option');
      option.value = tz.value;
      option.textContent = tz.text;
      select.appendChild(option);
    });
  }

  /**
   * Open add timezone modal
   */
  openAddTimezoneModal() {
    const modal = document.getElementById('add-timezone-modal');
    modal.style.display = 'flex';
    
    // Focus first input for accessibility
    setTimeout(() => {
      document.getElementById('timezone-select').focus();
    }, 100);
    
    // Trap focus in modal
    this.trapFocus(modal);
  }

  /**
   * Close modal
   */
  closeModal() {
    const modal = document.getElementById('add-timezone-modal');
    modal.style.display = 'none';
    
    // Reset form
    document.getElementById('add-timezone-form').reset();
  }

  /**
   * Add custom timezone
   */
  addCustomTimezone() {
    const timezone = document.getElementById('timezone-select').value;
    const customLabel = document.getElementById('custom-label').value.trim();
    
    if (!timezone) {
      alert('Please select a time zone.');
      return;
    }

    // Check if timezone already exists
    if (this.timeZones.some(zone => zone.timezone === timezone)) {
      alert('This time zone is already added.');
      return;
    }

    // Extract city and region from timezone string
    const parts = timezone.split('/');
    const region = parts[0];
    const city = customLabel || parts[parts.length - 1].replace(/_/g, ' ');

    // Create new timezone object
    const newZone = {
      id: `custom-${Date.now()}`,
      city: city,
      country: 'Custom',
      timezone: timezone,
      region: region,
      isCustom: true,
      addedAt: Date.now(),
      coordinates: [0, 0] // Default coordinates
    };

    // Add to timezones
    this.timeZones.push(newZone);
    
    // Save to localStorage
    localStorage.setItem('worldclock-timezones', JSON.stringify(this.timeZones));
    
    // Reapply filters and render
    this.applyFilters();
    
    // Close modal
    this.closeModal();
    
    // Show success feedback
    this.showSuccessMessage(`Added ${city} to your world clock.`);
  }

  /**
   * Remove timezone
   */
  removeTimezone(timezoneId) {
    if (confirm('Remove this time zone from your world clock?')) {
      this.timeZones = this.timeZones.filter(zone => zone.id !== timezoneId);
      localStorage.setItem('worldclock-timezones', JSON.stringify(this.timeZones));
      this.applyFilters();
    }
  }

  /**
   * Show success message
   */
  showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-toast';
    successDiv.innerHTML = `
      <div class="success-toast__content">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <polyline points="20,6 9,17 4,12"/>
        </svg>
        <span>${message}</span>
      </div>
    `;
    
    // Add styles for toast
    successDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--color-success);
      color: white;
      padding: 12px 16px;
      border-radius: 8px;
      box-shadow: var(--shadow-lg);
      z-index: 1001;
      animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
      successDiv.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(successDiv);
      }, 300);
    }, 3000);
  }

  /**
   * Trap focus within modal for accessibility
   */
  trapFocus(modal) {
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    modal.addEventListener('keydown', handleTabKey);
  }

  /**
   * Cleanup when page unloads
   */
  destroy() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
  }
}

// Global functions for event handlers
window.clearAllFilters = function() {
  if (window.worldClock) {
    window.worldClock.clearAllFilters();
  }
};

window.closeModal = function() {
  if (window.worldClock) {
    window.worldClock.closeModal();
  }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.worldClock = new WorldClock();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (window.worldClock) {
    window.worldClock.destroy();
  }
});

// Add CSS for toast animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .error-banner {
    background: var(--color-error);
    color: white;
    padding: 12px 16px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1002;
    box-shadow: var(--shadow-md);
  }
  
  .error-banner__content {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .error-banner__message {
    flex: 1;
  }
  
  .error-banner__close {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    transition: background-color 0.15s ease;
  }
  
  .error-banner__close:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;
document.head.appendChild(style);
