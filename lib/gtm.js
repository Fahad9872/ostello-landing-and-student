export const GTM_ID = 'G-RET9TCHZ46'

export const pageview = (url) => {
  window.dataLayer.push({
    event: 'pageview',
    page: url,
  })
}