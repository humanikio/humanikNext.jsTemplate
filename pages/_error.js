// Next.js 15.x bug workaround - App Router still requires this fallback
// This file exists solely to prevent build errors, not for actual functionality
export default function Error() {
  return null
}

Error.getInitialProps = () => ({ statusCode: 404 })