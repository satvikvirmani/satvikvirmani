import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Satvik Virmani',
    short_name: 'Satvik',
    description: 'Portfolio | Satvik Virmani',
    start_url: '/',
    display: 'standalone',
    background_color: '#F2EDE4',
    theme_color: '#0A0A0A',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}