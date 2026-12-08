/* TekLoot privacy-first analytics.
   GA4 is not downloaded, contacted or initialized unless a visitor explicitly opts in.
   The consent preference is stored locally so the choice is remembered on this device.
*/
(() => {
  'use strict';

  const GA_ID = window.TEKLOOT_GA_ID || '';
  const GA_READY = /^G-[A-Z0-9]+$/i.test(GA_ID) && GA_ID !== 'G-XXXXXXXXXX';
  const STORAGE_KEY = 'tekloot_analytics_consent_v1';
  let gaStarted = false;

  const readConsent = () => {
    try { return localStorage.getItem(STORAGE_KEY); }
    catch (_) { return null; }
  };

  const sendEvent = (name, params = {}) => {
    if (!gaStarted || typeof window.gtag !== 'function') return;
    window.gtag('event', name, params);
  };

  const startAnalytics = () => {
    if (!GA_READY || gaStarted) return;
    gaStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    script.onload = () => {
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { anonymize_ip: true });
    };
    script.onerror = () => { gaStarted = false; };
    document.head.appendChild(script);
  };

  const saveConsent = (value) => {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (_) {}
    closeBanner();
    if (value === 'granted') startAnalytics();
  };

  let banner;
  const closeBanner = () => { if (banner) banner.remove(); banner = null; };

  const openBanner = () => {
    if (!GA_READY || banner) return;
    banner = document.createElement('section');
    banner.className = 'cookie-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'false');
    banner.setAttribute('aria-labelledby', 'cookie-title');
    banner.innerHTML = `
      <div class="cookie-copy">
        <strong id="cookie-title">Your privacy matters</strong>
        <p>TekLoot uses optional Google Analytics to understand site visits and improve its guides. Analytics stays off unless you allow it. <a href="privacy.html">Read our privacy notice</a>.</p>
        <div class="cookie-preferences" hidden>
          <label><input type="checkbox" id="analytics-choice" ${readConsent() === 'granted' ? 'checked' : ''}> Allow optional website analytics</label>
          <small>Essential site functions do not require this setting. You can change your choice at any time.</small>
        </div>
      </div>
      <div class="cookie-actions">
        <button type="button" class="cookie-button cookie-manage">Manage</button>
        <button type="button" class="cookie-button cookie-reject">Reject optional</button>
        <button type="button" class="cookie-button cookie-accept">Accept analytics</button>
      </div>`;
    document.body.appendChild(banner);
    banner.querySelector('.cookie-accept').addEventListener('click', () => saveConsent('granted'));
    banner.querySelector('.cookie-reject').addEventListener('click', () => saveConsent('denied'));
    banner.querySelector('.cookie-manage').addEventListener('click', () => {
      const prefs = banner.querySelector('.cookie-preferences');
      const open = prefs.hidden;
      prefs.hidden = !open;
      banner.querySelector('.cookie-manage').textContent = open ? 'Save choice' : 'Manage';
      if (open) {
        banner.querySelector('.cookie-accept').hidden = true;
        banner.querySelector('.cookie-reject').hidden = true;
      } else {
        const allowed = banner.querySelector('#analytics-choice').checked;
        saveConsent(allowed ? 'granted' : 'denied');
      }
    });
  };

  document.querySelectorAll('[data-cookie-settings]').forEach((button) => { button.hidden = !GA_READY; });

  const consent = readConsent();
  if (consent === 'granted') startAnalytics();
  else if (!consent && GA_READY) openBanner();

  document.addEventListener('click', (event) => {
    const settings = event.target.closest('[data-cookie-settings]');
    if (settings) { event.preventDefault(); openBanner(); return; }

    const affiliate = event.target.closest('a[data-affiliate="true"]');
    if (affiliate) {
      sendEvent('affiliate_click', {
        product_id: affiliate.dataset.productId || 'unknown',
        product_name: affiliate.dataset.productName || 'unknown',
        retailer: affiliate.dataset.retailer || 'unknown',
        link_url: affiliate.href
      });
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-track-product]').forEach((card) => {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              sendEvent('product_view', {
                product_id: card.dataset.productId || 'unknown',
                product_name: card.dataset.productName || 'unknown'
              });
              observer.unobserve(card);
            }
          });
        }, { threshold: 0.5 });
        observer.observe(card);
      }
    });

    document.querySelectorAll('[data-track-guide]').forEach((guide) => {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              sendEvent('guide_view', { guide_name: guide.dataset.trackGuide });
              observer.unobserve(guide);
            }
          });
        }, { threshold: 0.35 });
        observer.observe(guide);
      }
    });
  });
})();
