import { Toaster as SonnerToaster } from 'sonner'

function Toaster() {
  return (
    <SonnerToaster
      position="top-center"
      dir="rtl"
      closeButton
      toastOptions={{
        style: {
          fontFamily: 'Cairo, sans-serif',
          borderRadius: '0.9rem',
          border: '1px solid #e2e8f0',
          color: '#0f172a',
        },
      }}
    />
  )
}

export { Toaster }
