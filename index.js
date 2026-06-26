/* ==========================================================================
   AETHERFLOW AI LANDING PAGE INTERACTIVE CONTROLLER
   ========================================================================== */

// 1. Pricing Configuration Matrix
// factors in: base tier rate, 20% annual discount multiplier, regional tariff variables
const baseRates = {
  starter: 29,
  pro: 79,
  enterprise: 149
};

const currencyConfig = {
  USD: { symbol: '$', rate: 1.0, tariff: 1.0 },
  EUR: { symbol: '€', rate: 0.95, tariff: 1.0 }, // slightly adjusted base rate for Europe
  INR: { symbol: '₹', rate: 83.0, tariff: 0.60 } // purchasing power parity adjustment tariff
};

// 2. State variables
let activeFeatureIndex = 0;
let currentCurrency = 'USD';
let currentBillingCycle = 'monthly';

// 3. Document elements caches
let bentoCards = [];
let accordionItems = [];
let priceValNodes = {};
let priceSymbolNodes = {};
let pricePeriodNodes = {};

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  // Initialize caches
  bentoCards = Array.from(document.querySelectorAll('.bento-card'));
  accordionItems = Array.from(document.querySelectorAll('.accordion-item'));
  
  priceValNodes = {
    starter: document.getElementById('price-val-starter'),
    pro: document.getElementById('price-val-pro'),
    enterprise: document.getElementById('price-val-enterprise')
  };
  
  priceSymbolNodes = {
    starter: document.getElementById('currency-sym-starter'),
    pro: document.getElementById('currency-sym-pro'),
    enterprise: document.getElementById('currency-sym-enterprise')
  };
  
  pricePeriodNodes = {
    starter: document.getElementById('price-period-starter'),
    pro: document.getElementById('price-period-pro'),
    enterprise: document.getElementById('price-period-enterprise')
  };

  // Set initial UI states
  updatePricesIsolated();
  syncFeatureState(activeFeatureIndex);

  // Setup Event Listeners
  initFeatureShowcase();
  initPricingControls();
  initLiveTerminal();
});

// ==========================================================================
// FEATURE 1: Matrix-Driven Pricing & Performance-Isolated Switcher
// ==========================================================================
function calculatePrice(tier, currency, billingCycle) {
  const base = baseRates[tier];
  const config = currencyConfig[currency];
  
  // Calculate price with regional tariff variable and rate conversion
  let price = base * config.rate * config.tariff;
  
  // Apply flat 20% annual discount multiplier if selected
  if (billingCycle === 'annual') {
    price = price * 0.8;
  }
  
  // Round nicely
  if (currency === 'INR') {
    return Math.round(price / 10) * 10; // Round to nearest 10 for clean local figures
  }
  return Math.round(price);
}

function updatePricesIsolated() {
  const symbol = currencyConfig[currentCurrency].symbol;
  const periodText = currentBillingCycle === 'annual' ? '/yr' : '/mo';

  // Target EXACT price text nodes to isolate state updates and prevent parent layout reflows
  for (const tier in baseRates) {
    const computedPrice = calculatePrice(tier, currentCurrency, currentBillingCycle);
    
    // Update currency symbol text node
    if (priceSymbolNodes[tier]) {
      priceSymbolNodes[tier].textContent = symbol;
    }
    
    // Update raw price value text node
    if (priceValNodes[tier]) {
      priceValNodes[tier].textContent = computedPrice.toLocaleString();
    }
    
    // Update payment frequency period text node
    if (pricePeriodNodes[tier]) {
      pricePeriodNodes[tier].textContent = periodText;
    }
  }
}

function initPricingControls() {
  // Billing cycle toggle checkbox
  const billingCheckbox = document.getElementById('billing-checkbox');
  const labelMonthly = document.getElementById('label-monthly');
  const labelAnnual = document.getElementById('label-annual');
  
  if (billingCheckbox) {
    billingCheckbox.addEventListener('change', (e) => {
      currentBillingCycle = e.target.checked ? 'annual' : 'monthly';
      
      // Update label classes for gold highlight
      if (currentBillingCycle === 'annual') {
        labelAnnual.classList.add('active');
        labelMonthly.classList.remove('active');
      } else {
        labelMonthly.classList.add('active');
        labelAnnual.classList.remove('active');
      }
      
      updatePricesIsolated();
    });
  }

  // Custom Currency Dropdown Selector
  const trigger = document.getElementById('currency-trigger');
  const triggerText = document.getElementById('currency-trigger-text');
  const dropdown = document.getElementById('currency-dropdown');
  const options = document.querySelectorAll('.currency-option');

  if (trigger && dropdown) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
      dropdown.classList.remove('open');
    });

    options.forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        const value = option.getAttribute('data-value');
        currentCurrency = value;
        
        // Update trigger label
        if (triggerText) {
          triggerText.textContent = value;
        }

        // Update selected option class
        options.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');

        // Close dropdown & update pricing text nodes
        dropdown.classList.remove('open');
        updatePricesIsolated();
      });
    });
  }
}

// ==========================================================================
// FEATURE 2: Bento-to-Accordion Wrapper with State Persistence (Context Lock)
// ==========================================================================
function syncFeatureState(index) {
  activeFeatureIndex = index;

  // 1. Update Desktop Bento nodes
  bentoCards.forEach((card, idx) => {
    if (idx === index) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });

  // 2. Update Mobile Accordion panels (incorporates smooth slide transitions via max-height)
  accordionItems.forEach((item, idx) => {
    const body = item.querySelector('.accordion-body');
    if (idx === index) {
      item.classList.add('active');
      if (body) {
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    } else {
      item.classList.remove('active');
      if (body) {
        body.style.maxHeight = '0px';
      }
    }
  });
}

function initFeatureShowcase() {
  // Desktop Bento cards hover listeners
  bentoCards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      syncFeatureState(idx);
    });
  });

  // Mobile Accordion items click listeners
  accordionItems.forEach((item, idx) => {
    const header = item.querySelector('.accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        // Toggle behavior: if already active, clicking closes it (resets to index 0 or stays, let's keep it open)
        syncFeatureState(idx);
      });
    }
  });

  // Context Lock Resize Guard: Monitor window resizing to dynamically recalculate expanded accordion scrollHeight
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      // Re-trigger the sync to make sure the open accordion's maxHeight matches the new scrollHeight after layout shift
      syncFeatureState(activeFeatureIndex);
    }, 100);
  });
}

// ==========================================================================
// ADDITIONAL: Live Terminal Logger for Hero Visual UI
// ==========================================================================
const logLines = [
  { text: 'Initialising agentic crawlers...', type: 'info' },
  { text: 'Connecting to schema registry...', type: 'info' },
  { text: 'Syncing Salesforce API v32 source [12,490 records]', type: 'muted' },
  { text: 'Agent running data quality audit on PDF catalogs...', type: 'info' },
  { text: 'WARNING: Found 4 null values in product_sku, auto-fixing...', type: 'warning' },
  { text: 'SUCCESS: Cleansed product_catalog table [No schema violations]', type: 'log-success' },
  { text: 'Pushing clean data model to Snowflake warehouse...', type: 'info' },
  { text: 'Latency: 184ms | Records processed: 12,490 | Cost: $0.002', type: 'log-success' },
  { text: 'Idle. Monitoring event queues for updates...', type: 'muted' }
];

function initLiveTerminal() {
  const terminalConsole = document.getElementById('terminal-console');
  if (!terminalConsole) return;

  let currentLine = 0;

  // Function to add a line to the console
  function addLogLine() {
    if (currentLine >= logLines.length) {
      // Loop logs or show monitoring
      currentLine = 0;
      terminalConsole.innerHTML = '<div class="log-muted">// Console history cleared. Resuming real-time monitoring...</div>';
    }

    const log = logLines[currentLine];
    const div = document.createElement('div');
    
    if (log.type === 'log-success') {
      div.className = 'log-success';
      div.innerHTML = `✓ ${log.text}`;
    } else if (log.type === 'warning') {
      div.className = 'log-warning';
      div.innerHTML = `⚠ ${log.text}`;
    } else if (log.type === 'muted') {
      div.className = 'log-muted';
      div.innerHTML = `→ ${log.text}`;
    } else {
      div.className = 'log-info';
      div.innerHTML = `⚙ ${log.text}`;
    }

    terminalConsole.appendChild(div);
    
    // Auto scroll to bottom
    terminalConsole.scrollTop = terminalConsole.scrollHeight;
    
    currentLine++;
  }

  // Initial runs
  setTimeout(addLogLine, 1000);
  setTimeout(addLogLine, 3000);
  
  // Set interval to run logs dynamically
  setInterval(addLogLine, 4500);
}
