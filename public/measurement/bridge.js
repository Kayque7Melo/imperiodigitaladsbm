/* Vendor scripts run only after an explicit, same-origin consent message. */
(() => {
  if (parent === window) return
  let ga = ''
  let pixel = ''
  let initialized = false
  const names = new Set(['page_view', 'view_product', 'select_product', 'open_contact_modal', 'whatsapp_click', 'contact_intent', 'language_change'])
  const standardMeta = { page_view: 'PageView', view_product: 'ViewContent' }
  const campaignFields = { utm_source: 'campaign_source', utm_medium: 'campaign_medium', utm_campaign: 'campaign_name', utm_term: 'campaign_term', utm_content: 'campaign_content' }

  function load(url) {
    const tag = document.createElement('script')
    tag.async = true
    tag.src = url
    document.head.appendChild(tag)
  }

  function initialize(data) {
    if (initialized) return
    initialized = true
    if (/^G-[A-Z0-9]+$/.test(data.ga)) {
      ga = data.ga
      window.dataLayer = []
      window.gtag = function () { window.dataLayer.push(arguments) }
      window.gtag('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied', ad_personalization: 'denied', ad_user_data: 'denied'
      })
      window.gtag('js', new Date())
      window.gtag('config', ga, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        page_referrer: '', page_location: location.origin
      })
      load('https://www.googletagmanager.com/gtag/js?id=' + ga)
    }
    if (/^\d{5,25}$/.test(data.pixel)) {
      pixel = data.pixel
      const fbq = function () {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments)
        else fbq.queue.push(arguments)
      }
      fbq.push = fbq
      fbq.loaded = true
      fbq.version = '2.0'
      fbq.queue = []
      window.fbq = window._fbq = fbq
      fbq('consent', 'grant')
      fbq('set', 'autoConfig', false, pixel)
      fbq('init', pixel)
      load('https://connect.facebook.net/en_US/fbevents.js')
    }
  }

  function dispatch(event) {
    if (!event || !names.has(event.name) || !event.params) return
    const params = {}
    const product = event.params.product
    if (['250', '2K', '10K', '100K', 'Ilimitada'].includes(product)) params.product = product
    if (['pt', 'en', 'es'].includes(event.params.language)) params.language = event.params.language
    for (const key of Object.keys(campaignFields)) {
      const value = event.params[key]
      if (typeof value === 'string' && /^[a-z0-9_-]{1,64}$/i.test(value)) params[campaignFields[key]] = value
    }
    const path = /^\/(pt|es|en)(\/privacidade)?$/.test(event.params.page_path) ? event.params.page_path : '/'
    if (ga && event.analytics) {
      const googleName = { view_product: 'view_item', select_product: 'select_item' }[event.name] || event.name
      const fields = { ...params, page_location: location.origin + path, page_referrer: '', send_to: ga }
      if ((googleName === 'select_item' || googleName === 'view_item') && product) {
        fields.items = [{ item_id: product, item_name: 'BM ' + product }]
      }
      window.gtag('event', googleName, fields)
    }
    if (pixel && event.marketing) {
      if (product) params.content_ids = [product]
      const metaName = standardMeta[event.name]
      window.fbq(metaName ? 'track' : 'trackCustom', metaName || event.name, params)
    }
  }

  window.addEventListener('message', message => {
    if (message.origin !== location.origin || message.source !== parent || !message.data) return
    const data = message.data
    if (data.type === 'imperio:init') initialize(data)
    if (data.type === 'imperio:event' && initialized) dispatch(data.event)
  })
  parent.postMessage({ type: 'imperio:ready' }, location.origin)
})()
