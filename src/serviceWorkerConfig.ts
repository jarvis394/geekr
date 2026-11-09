import { Config } from './serviceWorker'

const config: Config = {
  onUpdate: (registration: ServiceWorkerRegistration) => {
    console.log(
      '%c[info] %cActivating new service worker',
      'color: #2979ff;',
      'color: #e9e9e9;'
    )
    // Activate the waiting SW so the next page load gets fresh assets
    registration.waiting?.postMessage({ type: 'SKIP_WAITING' })
    window.postMessage('showUpdateNotification', window.location.origin)
  },
  onSuccess: () => {
    window.postMessage('showUpdateSuccessNotification', window.location.origin)
    console.log(
      '%c[success] %cService worker succeed in registration.',
      'color: #00e676;',
      'color: #e9e9e9;'
    )
  },
}

export default config
